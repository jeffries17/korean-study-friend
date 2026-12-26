"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Check, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { WeeklyScore } from "@/components/course/WeeklyScore"
import { getCourse, setStudyLog, type CourseState } from "@/lib/course/client"
import { buildPracticeQueue, unitProgress } from "@/lib/course/practice"
import { levelProgress, weekDates, weeklyEffort } from "@/lib/course/score"
import type { LogKind, Unit } from "@/lib/course/types"
import { unitForDate } from "@/lib/course/units"
import { buildQueue, isDue } from "@/lib/srs"
import {
  getAllCards,
  getAllConcepts,
  getNewCardsSeenToday,
  getReviewLog,
  type ReviewLog,
} from "@/lib/storage"
import type { Concept, VocabCard } from "@/lib/types"
import { cn } from "@/lib/utils"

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
    <main className="container mx-auto max-w-2xl flex-1 space-y-8 px-4 py-6 sm:py-10">
      <h1 className="sr-only">Today</h1>
      <Today unit={current} date={date} course={course} sentences={sentences} log={log} />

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

      <section className="space-y-3">
        <h2 className="font-semibold">If you have more time</h2>
        <div className="grid grid-cols-2 gap-3">
          <ReviewLink href="/review" label="Flashcards" count={cardsDue} />
          <ReviewLink href="/concepts/review" label="Grammar" count={grammarDue} />
        </div>
      </section>
    </main>
  )
}

function Today({
  unit,
  date,
  course,
  sentences,
  log,
}: {
  unit: Unit
  date: string
  course: CourseState
  sentences: number
  log: ReviewLog
}) {
  const sessions = unit.content?.sessions ?? []
  const { finished, today } = unitProgress(unit.number, course.studyLog, date)
  const next = sessions[finished]

  return (
    <Card className="border-primary/40">
      <CardContent className="space-y-6 py-6">
        <Link
          href={`/course/${unit.number}`}
          className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
        >
          Unit {unit.number}: {unit.title}
          <ChevronRight className="h-3.5 w-3.5" />
        </Link>

        {next ? (
          <>
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">
                {today ? "Today's session is done. Next time:" : `Today, session ${finished + 1} of ${sessions.length}`}
              </p>
              <h2 className="text-2xl font-bold">{next.title}</h2>
              <p className="text-muted-foreground">{next.canDo}</p>
            </div>
            <Button
              size="lg"
              className="h-12 w-full text-base"
              variant={today ? "outline" : "default"}
              nativeButton={false}
              render={<Link href={`/course/${unit.number}/session/${finished + 1}`} />}
            >
              {today ? "Do it now anyway" : next.song ? "Start" : "Start, about 15 minutes"}
            </Button>
          </>
        ) : sessions.length > 0 ? (
          <>
            <div className="space-y-2">
              <h2 className="text-2xl font-bold">You finished this unit</h2>
              <p className="text-muted-foreground">Its words keep coming back in new sentences for two weeks.</p>
            </div>
            {sentences > 0 && (
              <Button size="lg" className="h-12 w-full text-base" nativeButton={false} render={<Link href="/course/practice" />}>
                Practice {sentences} {sentences === 1 ? "sentence" : "sentences"}
              </Button>
            )}
          </>
        ) : (
          <p className="text-muted-foreground">This unit&apos;s sessions aren&apos;t written yet.</p>
        )}

        <Week date={date} log={log} />
      </CardContent>
    </Card>
  )
}

/** The days studied this week, so a missed one is easy to see. */
function Week({ date, log }: { date: string; log: ReviewLog }) {
  return (
    <ol className="flex justify-between border-t border-border/60 pt-5" aria-label="Days studied this week">
      {weekDates(date).map((day) => {
        const studied = (log[day] ?? 0) > 0
        return (
          <li key={day} className="flex flex-col items-center gap-2 text-xs text-muted-foreground">
            <span
              className={cn(
                "flex h-7 w-7 items-center justify-center rounded-full border",
                studied ? "border-primary bg-primary text-primary-foreground" : "border-border",
                day === date && !studied && "border-primary"
              )}
            >
              {studied && <Check className="h-4 w-4" aria-label="Studied" />}
            </span>
            <span className={cn(day === date && "font-medium text-foreground")}>
              {new Date(day).toLocaleDateString("en-US", { weekday: "short", timeZone: "UTC" })}
            </span>
          </li>
        )
      })}
    </ol>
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
