"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { WordQuestion } from "@/components/course/WordQuestion"
import { answerPractice, getCourse } from "@/lib/course/client"
import { answerWord, buildPracticeQueue } from "@/lib/course/practice"
import type { CourseWord, PracticeRow } from "@/lib/course/types"
import { getWord } from "@/lib/course/units"
import { logReviews } from "@/lib/storage"

interface Item {
  row: PracticeRow
  word: CourseWord
  attempt: number // re-asked after a miss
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
    <main className="container mx-auto flex max-w-xl flex-1 flex-col gap-8 px-4 pt-6">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" aria-label="Back to course" nativeButton={false} render={<Link href="/course" />}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
          <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${(answered / total) * 100}%` }} />
        </div>
        <span className="text-xs tabular-nums text-muted-foreground">{queue.length} left</span>
      </div>
      <WordQuestion
        key={`${item.word.id}-${item.attempt}`}
        word={item.word}
        stage={item.row.stage}
        saving={saving}
        onAnswer={handleAnswer}
      />
      {error && <p role="alert" className="text-center text-sm text-destructive">{error}</p>}
    </main>
  )
}

function Message({ children }: { children: React.ReactNode }) {
  return (
    <main className="container mx-auto max-w-xl flex-1 space-y-4 px-4 py-16 text-center text-sm text-muted-foreground">
      {children}
    </main>
  )
}
