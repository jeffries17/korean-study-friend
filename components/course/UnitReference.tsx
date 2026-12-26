"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { ArrowLeft, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PronounceButton } from "@/components/PronounceButton"
import { getCourse } from "@/lib/course/client"
import { FRAMES_PER_WORD, plainText, splitFrame } from "@/lib/course/practice"
import type { CourseWord, PracticeRow, Unit } from "@/lib/course/types"
import { getAllCards } from "@/lib/storage"
import type { VocabCard } from "@/lib/types"

/** Everything in a unit on one page, for looking things up between sessions. */
export function UnitReference({ unit }: { unit: Unit }) {
  const [practice, setPractice] = useState<PracticeRow[]>([])
  const [cards, setCards] = useState<VocabCard[]>([])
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
  const deck = [...new Map(cards.filter((c) => unit.deck?.includes(c.korean)).map((c) => [c.korean, c])).values()]

  return (
    <main className="container mx-auto max-w-2xl flex-1 space-y-10 px-4 py-8">
      <header className="space-y-4">
        <Button
          variant="ghost"
          size="sm"
          nativeButton={false}
          render={<Link href={`/course/${unit.number}`} />}
          className="-ml-2"
        >
          <ArrowLeft className="h-4 w-4" />
          Unit {unit.number}
        </Button>
        <div className="space-y-2">
          <h1 className="text-2xl font-bold tracking-tight">Words and grammar</h1>
          <p className="text-muted-foreground">Look things up here. Your daily sessions cover all of it.</p>
        </div>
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
                <WordRow key={w.id} word={w} row={practice.find((r) => r.wordId === w.id)} />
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
