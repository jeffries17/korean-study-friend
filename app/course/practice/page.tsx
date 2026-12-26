"use client"

import { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import { ArrowLeft, Volume2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { answerPractice, getCourse } from "@/lib/course/client"
import {
  answerWord,
  buildPracticeQueue,
  gapChoices,
  MODES,
  plainText,
  shuffle,
  splitFrame,
} from "@/lib/course/practice"
import type { CourseWord, PracticeRow } from "@/lib/course/types"
import { getWord, wordsLike } from "@/lib/course/units"
import { logReviews } from "@/lib/storage"
import { speak } from "@/lib/tts"
import { cn } from "@/lib/utils"

interface Item {
  row: PracticeRow
  word: CourseWord
  attempt: number // re-asked after a miss
}

const INSTRUCTIONS = {
  gap: "Choose the missing word",
  listen: "Listen and work out the meaning",
  speak: "Say this in Korean",
}

export default function PracticePage() {
  const [queue, setQueue] = useState<Item[] | null>(null)
  const [answered, setAnswered] = useState(0)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    getCourse()
      .then(({ practice }) =>
        setQueue(
          buildPracticeQueue(practice).flatMap((row) => {
            const word = getWord(row.wordId)
            return word ? [{ row, word, attempt: 0 }] : []
          })
        )
      )
      .catch(() => setError("Practice couldn't be loaded. Refresh the page to try again."))
  }, [])

  if (!queue) {
    return <Message>{error ?? "Loading…"}</Message>
  }

  const item = queue[0]
  if (!item) {
    return (
      <Message>
        <h1 className="text-xl font-bold text-foreground">
          {answered > 0 ? "That's today's sentences" : "Nothing to practice right now"}
        </h1>
        <p>
          {answered > 0
            ? "These words come back in a new sentence over the next two weeks."
            : "Start a unit, or come back tomorrow for the next sentences."}
        </p>
        <Button nativeButton={false} render={<Link href="/course" />}>
          Back to course
        </Button>
      </Message>
    )
  }

  const handleAnswer = async (correct: boolean) => {
    if (saving) return
    setSaving(true)
    setError(null)
    try {
      await answerPractice(item.word.id, correct)
      await logReviews(1)
      setAnswered((n) => n + 1)
      setQueue((q) => {
        const rest = (q ?? []).slice(1)
        return correct
          ? rest
          : [...rest, { ...item, row: answerWord(item.row, false), attempt: item.attempt + 1 }]
      })
    } catch {
      setError("That answer wasn't saved. Try again.")
    } finally {
      setSaving(false)
    }
  }

  const total = answered + queue.length

  return (
    <main className="container mx-auto max-w-xl flex-1 space-y-8 px-4 py-8">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" aria-label="Back to course" nativeButton={false} render={<Link href="/course" />}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
          <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${(answered / total) * 100}%` }} />
        </div>
        <span className="text-xs tabular-nums text-muted-foreground">{queue.length} left</span>
      </div>
      <Question key={`${item.word.id}-${item.attempt}`} item={item} saving={saving} onAnswer={handleAnswer} />
      {error && <p role="alert" className="text-center text-sm text-destructive">{error}</p>}
    </main>
  )
}

function Question({ item, saving, onAnswer }: { item: Item; saving: boolean; onAnswer: (correct: boolean) => void }) {
  const { word, row } = item
  const frame = word.frames[row.stage]
  const mode = MODES[row.stage]
  const { before, target, after } = splitFrame(frame)
  const [picked, setPicked] = useState<string | null>(null)
  const [revealed, setRevealed] = useState(false)

  const choices = useMemo(
    () => (mode === "gap" ? shuffle([target, ...gapChoices(word, row.stage, wordsLike(word))]) : []),
    [mode, target, word, row.stage]
  )

  const play = () => speak(plainText(frame))
  const pick = (choice: string) => {
    if (picked) return
    setPicked(choice)
    setRevealed(true)
    play()
  }

  return (
    <div className="space-y-8">
      <div className="space-y-6 text-center">
        <p className="text-sm text-muted-foreground">{INSTRUCTIONS[mode]}</p>

        {mode === "listen" && !revealed ? (
          <Button variant="outline" onClick={play} className="h-20 w-20 rounded-full" aria-label="Play the sentence">
            <Volume2 className="size-7" />
          </Button>
        ) : (
          <div className="space-y-3">
            {(mode === "gap" || revealed) && (
              <p lang="ko" className="text-2xl font-semibold leading-relaxed">
                {before}
                <span className="text-primary underline underline-offset-8">
                  {revealed ? target : "\u00a0\u00a0\u00a0\u00a0\u00a0\u00a0"}
                </span>
                {after}
              </p>
            )}
            <p className={mode === "speak" && !revealed ? "text-xl font-medium" : "text-muted-foreground"}>{frame.en}</p>
          </div>
        )}

        {revealed && (
          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <span>
              <span lang="ko">{word.korean}</span>: {word.english} · {frame.grammar}
            </span>
            <Button variant="ghost" size="icon" onClick={play} aria-label="Play the sentence">
              <Volume2 className="h-4 w-4" />
            </Button>
          </div>
        )}
      </div>

      {mode === "gap" && (
        <div className="grid grid-cols-2 gap-3">
          {choices.map((choice) => (
            <Button
              key={choice}
              lang="ko"
              variant="outline"
              disabled={picked !== null}
              onClick={() => pick(choice)}
              className={cn(
                "h-auto py-4 text-base disabled:opacity-100",
                picked && choice === target && "border-green-500/60 text-green-400",
                picked === choice && choice !== target && "border-red-500/60 text-red-400"
              )}
            >
              {choice}
            </Button>
          ))}
        </div>
      )}

      {mode === "gap" && picked && (
        <Button className="w-full" size="lg" disabled={saving} onClick={() => onAnswer(picked === target)}>
          {picked === target ? "Continue" : "Continue, and see it again later"}
        </Button>
      )}

      {mode !== "gap" && !revealed && (
        <Button
          className="w-full"
          size="lg"
          onClick={() => {
            setRevealed(true)
            if (mode === "speak") play()
          }}
        >
          Show answer
        </Button>
      )}

      {mode !== "gap" && revealed && (
        <div className="grid grid-cols-2 gap-3">
          <Button variant="outline" size="lg" disabled={saving} onClick={() => onAnswer(false)}>
            Not yet
          </Button>
          <Button size="lg" disabled={saving} onClick={() => onAnswer(true)}>
            Got it
          </Button>
        </div>
      )}
    </div>
  )
}

function Message({ children }: { children: React.ReactNode }) {
  return (
    <main className="container mx-auto max-w-xl flex-1 space-y-4 px-4 py-16 text-center text-sm text-muted-foreground">
      {children}
    </main>
  )
}
