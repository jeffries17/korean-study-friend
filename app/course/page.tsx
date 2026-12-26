"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { BookOpen, ChevronRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { WeeklyScore } from "@/components/course/WeeklyScore"
import { getCourse, setStudyLog, type CourseState } from "@/lib/course/client"
import { buildPracticeQueue, isDone } from "@/lib/course/practice"
import { levelProgress, weeklyEffort } from "@/lib/course/score"
import type { LogKind, Unit } from "@/lib/course/types"
import { STAGES, UNITS, unitForDate } from "@/lib/course/units"
import { buildQueue, isDue } from "@/lib/srs"
import {
  getAllCards,
  getAllConcepts,
  getNewCardsSeenToday,
  getReviewLog,
  type ReviewLog,
} from "@/lib/storage"
import type { Concept, VocabCard } from "@/lib/types"

interface Data {
  course: CourseState
  cards: VocabCard[]
  concepts: Concept[]
  log: ReviewLog
  newCardsSeen: number
}

export default function CoursePage() {
  const [data, setData] = useState<Data | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    Promise.all([getCourse(), getAllCards(), getAllConcepts(), getReviewLog(), getNewCardsSeenToday()])
      .then(([course, cards, concepts, log, newCardsSeen]) =>
        setData({ course, cards, concepts, log, newCardsSeen })
      )
      .catch(() => setError("Your course couldn't be loaded. Refresh the page to try again."))
  }, [])

  if (!data) {
    return (
      <main className="container mx-auto max-w-2xl flex-1 px-4 py-16 text-center text-sm text-muted-foreground">
        {error ?? "Loading…"}
      </main>
    )
  }

  const { course, cards, concepts, log, newCardsSeen } = data
  // The review log is kept in UTC days, so the week is too.
  const date = new Date().toISOString().slice(0, 10)
  const current = unitForDate(date)
  const sentences = buildPracticeQueue(course.practice).length
  const cardsDue = buildQueue(cards, newCardsSeen).queue.length
  const grammarDue = concepts.filter(isDue).length

  const countToday = (kind: LogKind) =>
    course.studyLog.find((r) => r.date === date && r.kind === kind)?.count ?? 0

  const handleLog = async (kind: LogKind, count: number) => {
    const previous = data
    const others = course.studyLog.filter((r) => !(r.date === date && r.kind === kind))
    setData({ ...data, course: { ...course, studyLog: [...others, { date, kind, count }] } })
    setError(null)
    try {
      await setStudyLog(date, kind, count)
    } catch {
      setData(previous)
      setError("That wasn't saved. Try again.")
    }
  }

  return (
    <main className="container mx-auto max-w-2xl flex-1 space-y-8 px-4 py-10">
      <div className="flex items-center justify-between">
        <h1 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
          <BookOpen className="h-6 w-6 text-primary" />
          Your course
        </h1>
        <Button nativeButton={false} render={<Link href="/dashboard" />} variant="outline" size="sm">
          My deck
        </Button>
      </div>

      <CurrentUnit unit={current} date={date} course={course} />

      <section className="space-y-3">
        <h2 className="font-semibold">Today&apos;s review</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          <ReviewLink href="/course/practice" label="Sentences" count={sentences} />
          <ReviewLink href="/review" label="Flashcards" count={cardsDue} />
          <ReviewLink href="/concepts/review" label="Grammar" count={grammarDue} />
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="font-semibold">This week</h2>
        <WeeklyScore
          effort={weeklyEffort(date, log, course.studyLog)}
          progress={levelProgress(cards, concepts)}
          today={{ class: countToday("class"), writing: countToday("writing"), song: countToday("song") }}
          onLog={handleLog}
        />
        {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
      </section>

      {([1, 2, 3] as const).map((stage) => (
        <section key={stage} className="space-y-3">
          <h2 className="font-semibold">
            Stage {stage}: {STAGES[stage]}
          </h2>
          <ul className="divide-y divide-border/60 rounded-xl border border-border">
            {UNITS.filter((u) => u.stage === stage).map((unit) => (
              <li key={unit.number}>
                <Link
                  href={`/course/${unit.number}`}
                  className="flex items-center gap-4 px-4 py-3 transition-colors hover:bg-muted/50"
                >
                  <span className="w-6 text-right text-sm tabular-nums text-muted-foreground">{unit.number}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-medium">{unit.title}</span>
                    <span className="block truncate text-xs text-muted-foreground">{unit.grammar.join(", ")}</span>
                  </span>
                  <span className="shrink-0 text-xs text-muted-foreground">{formatDate(unit.start)}</span>
                  <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  )
}

function CurrentUnit({ unit, date, course }: { unit: Unit; date: string; course: CourseState }) {
  const ids = new Set(unit.content?.words.map((w) => w.id))
  const rows = course.practice.filter((r) => ids.has(r.wordId))
  const done = rows.filter(isDone).length
  const upcoming = date < unit.start

  return (
    <Card className="border-primary/40">
      <CardContent className="space-y-4 py-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span>Unit {unit.number}</span>
            <Badge variant="secondary">{upcoming ? `Starts ${formatDate(unit.start)}` : "Now"}</Badge>
          </div>
          <h2 className="text-xl font-bold">{unit.title}</h2>
          {unit.content && <p className="text-sm text-muted-foreground">{unit.content.goal}</p>}
        </div>
        {rows.length > 0 && (
          <p className="text-sm text-muted-foreground">
            {done} of {rows.length} words used in all four sentences
          </p>
        )}
        <Button nativeButton={false} render={<Link href={`/course/${unit.number}`} />}>
          {rows.length > 0 ? "Continue unit" : "Open unit"}
        </Button>
      </CardContent>
    </Card>
  )
}

function ReviewLink({ href, label, count }: { href: string; label: string; count: number }) {
  return (
    <Link href={href} className="rounded-xl border border-border p-4 transition-colors hover:bg-muted/50">
      <span className="block text-2xl font-bold tabular-nums">{count}</span>
      <span className="block text-sm text-muted-foreground">{label}</span>
    </Link>
  )
}

function formatDate(date: string): string {
  return new Date(date).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" })
}
