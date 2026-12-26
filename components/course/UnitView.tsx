"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { ArrowLeft, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PronounceButton } from "@/components/PronounceButton"
import { getCourse, startUnit } from "@/lib/course/client"
import { buildPracticeQueue, FRAMES_PER_WORD, plainText, splitFrame } from "@/lib/course/practice"
import type { CourseWord, PracticeRow, Unit } from "@/lib/course/types"
import { getAllCards } from "@/lib/storage"
import type { VocabCard } from "@/lib/types"

export function UnitView({ unit }: { unit: Unit }) {
  const [practice, setPractice] = useState<PracticeRow[] | null>(null)
  const [cards, setCards] = useState<VocabCard[]>([])
  const [starting, setStarting] = useState(false)
  const [message, setMessage] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    Promise.all([getCourse(), getAllCards()])
      .then(([course, allCards]) => {
        setPractice(course.practice)
        setCards(allCards)
      })
      .catch(() => setError("Your progress couldn't be loaded. Refresh the page to try again."))
  }, [])

  const content = unit.content
  const ids = new Set(content?.words.map((w) => w.id))
  const rows = (practice ?? []).filter((r) => ids.has(r.wordId))
  const started = rows.length > 0
  const ready = buildPracticeQueue(practice ?? []).length
  const deck = [...new Map(cards.filter((c) => unit.deck?.includes(c.korean)).map((c) => [c.korean, c])).values()]

  const handleStart = async () => {
    setStarting(true)
    setError(null)
    try {
      const { added, kept } = await startUnit(unit.number)
      setPractice((await getCourse()).practice)
      setMessage(
        `Added ${added} new ${added === 1 ? "word" : "words"} to your deck.` +
          (kept > 0 ? ` ${kept} you already had ${kept === 1 ? "keeps its" : "keep their"} review history.` : "")
      )
    } catch {
      setError("The unit couldn't be started. Try again.")
    } finally {
      setStarting(false)
    }
  }

  return (
    <main className="container mx-auto max-w-2xl flex-1 space-y-10 px-4 py-8">
      <header className="space-y-4">
        <Button variant="ghost" size="sm" nativeButton={false} render={<Link href="/course" />} className="-ml-2">
          <ArrowLeft className="h-4 w-4" />
          Course
        </Button>
        <div className="space-y-2">
          <p className="text-sm text-muted-foreground">Unit {unit.number}</p>
          <h1 className="text-2xl font-bold tracking-tight">{unit.title}</h1>
          <p className="text-muted-foreground">
            {content?.goal ?? "This unit is planned but its lessons aren't written yet."}
          </p>
        </div>
        {content && practice && (
          <div className="flex flex-wrap items-center gap-3">
            {!started ? (
              <Button onClick={handleStart} disabled={starting}>
                {starting ? "Starting…" : "Start this unit"}
              </Button>
            ) : (
              <Button nativeButton={false} render={<Link href="/course/practice" />}>
                {ready > 0 ? `Practice ${ready} sentences` : "Practice"}
              </Button>
            )}
          </div>
        )}
        {message && <p role="status" className="text-sm text-muted-foreground">{message}</p>}
        {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
      </header>

      {content ? (
        <>
          <Section title="Dialogue" note={content.dialogue.scene}>
            <ol className="space-y-4">
              {content.dialogue.lines.map((line, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="w-14 shrink-0 pt-1.5 text-sm text-muted-foreground">{line.speaker}</span>
                  <div className="min-w-0 flex-1">
                    <p lang="ko" className="text-lg leading-relaxed">{line.ko}</p>
                    <p className="text-sm text-muted-foreground">{line.en}</p>
                  </div>
                  <PronounceButton text={line.ko} />
                </li>
              ))}
            </ol>
          </Section>

          <Section title="Grammar">
            <div className="space-y-6">
              {content.grammar.map((g) => (
                <div key={g.id} className="space-y-1.5">
                  <h3 className="font-medium">{g.title}</h3>
                  <p className="text-sm text-muted-foreground">{g.pattern}</p>
                  <p className="text-sm leading-relaxed">{g.explanation}</p>
                  <p lang="ko" className="text-sm">
                    {g.drills[0].gloss}
                  </p>
                </div>
              ))}
            </div>
          </Section>

          <Section title="Words" note="Open a word to see it in four different grammar setups.">
            <ul className="divide-y divide-border/60 rounded-xl border border-border">
              {content.words.map((w) => (
                <WordRow key={w.id} word={w} row={rows.find((r) => r.wordId === w.id)} />
              ))}
            </ul>
          </Section>

          <Section title="Speaking check" note="Do this without notes at the end of the unit, and record yourself.">
            <ol className="list-decimal space-y-2 pl-5 leading-relaxed">
              {content.speaking.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
          </Section>
        </>
      ) : (
        <Section title="Grammar planned">
          <ul className="list-disc space-y-1 pl-5">
            {unit.grammar.map((g) => (
              <li key={g}>{g}</li>
            ))}
          </ul>
        </Section>
      )}

      {unit.song && (
        <Section title="Song idea" note="Swap in any song you like. Play it daily and take five words from it.">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p lang="ko" className="text-lg font-medium">{unit.song.title}</p>
              <p className="text-sm text-muted-foreground">
                {unit.song.artist} · {unit.song.pattern}
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              nativeButton={false}
              render={
                <a
                  href={`https://www.youtube.com/results?search_query=${encodeURIComponent(`${unit.song.artist} ${unit.song.title}`)}`}
                  target="_blank"
                  rel="noreferrer"
                />
              }
            >
              Find on YouTube
              <ExternalLink className="h-3.5 w-3.5" />
            </Button>
          </div>
        </Section>
      )}

      {deck.length > 0 && (
        <Section title="From your deck" note={`${deck.length} of your own cards fit this theme.`}>
          <ul className="flex flex-wrap gap-2">
            {deck.map((c) => (
              <li key={c.id} className="rounded-lg border border-border px-3 py-1.5 text-sm">
                <span lang="ko" className="font-medium">{c.korean}</span>{" "}
                <span className="text-muted-foreground">{c.english}</span>
              </li>
            ))}
          </ul>
        </Section>
      )}
    </main>
  )
}

function Section({ title, note, children }: { title: string; note?: string; children: React.ReactNode }) {
  return (
    <section className="space-y-4">
      <div className="space-y-1">
        <h2 className="text-lg font-semibold">{title}</h2>
        {note && <p className="text-sm text-muted-foreground">{note}</p>}
      </div>
      {children}
    </section>
  )
}

function WordRow({ word, row }: { word: CourseWord; row?: PracticeRow }) {
  return (
    <li>
      <details className="group">
        <summary className="flex cursor-pointer items-center gap-3 px-4 py-2.5 hover:bg-muted/50">
          <span lang="ko" className="w-28 shrink-0 font-medium">{word.korean}</span>
          <span className="min-w-0 flex-1 text-sm text-muted-foreground">{word.english}</span>
          {row && (
            <span className="shrink-0 text-xs tabular-nums text-muted-foreground">
              {row.stage}/{FRAMES_PER_WORD}
            </span>
          )}
        </summary>
        <ul className="space-y-3 px-4 pb-4 pt-1">
          {word.frames.map((frame) => {
            const { before, target, after } = splitFrame(frame)
            return (
              <li key={frame.ko} className="flex items-center gap-2">
                <div className="min-w-0 flex-1">
                  <p lang="ko">
                    {before}
                    <strong className="font-semibold text-primary underline underline-offset-4">{target}</strong>
                    {after}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {frame.en} · {frame.grammar}
                  </p>
                </div>
                <PronounceButton text={plainText(frame)} />
              </li>
            )
          })}
        </ul>
      </details>
    </li>
  )
}
