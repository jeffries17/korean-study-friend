"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { ArrowLeft, Check, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { getCourse } from "@/lib/course/client"
import { unitProgress } from "@/lib/course/practice"
import type { Unit } from "@/lib/course/types"
import { cn } from "@/lib/utils"

/** The unit as a path of daily sessions, with only the next one open. */
export function UnitPath({ unit }: { unit: Unit }) {
  const [finished, setFinished] = useState<number | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    getCourse()
      .then(({ studyLog }) => setFinished(unitProgress(unit.number, studyLog, "").finished))
      .catch(() => setError("Your progress couldn't be loaded. Refresh the page to try again."))
  }, [unit.number])

  const sessions = unit.content?.sessions ?? []

  return (
    <main className="container mx-auto max-w-2xl flex-1 space-y-8 px-4 py-8">
      <header className="space-y-4">
        <Button variant="ghost" size="sm" nativeButton={false} render={<Link href="/course" />} className="-ml-2">
          <ArrowLeft className="h-4 w-4" />
          Course
        </Button>
        <div className="space-y-2">
          <p className="text-sm text-muted-foreground">Unit {unit.number}</p>
          <h1 className="text-2xl font-bold tracking-tight">{unit.title}</h1>
          <p className="text-muted-foreground">
            {unit.content?.goal ?? "This unit is planned, but its sessions aren't written yet."}
          </p>
        </div>
        {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
      </header>

      {finished !== null && sessions.length > 0 && (
        <ol className="space-y-2">
          {sessions.map((session, i) => {
            const number = i + 1
            const href = `/course/${unit.number}/session/${number}`
            const isNext = i === finished
            const isDone = i < finished
            return (
              <li
                key={session.title}
                className={cn("flex items-start gap-4 rounded-xl px-4 py-3", isNext && "border border-primary/40 py-5")}
              >
                <span
                  className={cn(
                    "flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-sm tabular-nums",
                    isNext || isDone ? "border-primary text-primary" : "border-border text-muted-foreground"
                  )}
                >
                  {isDone ? <Check className="h-4 w-4" aria-label="Done" /> : number}
                </span>
                <div className="min-w-0 flex-1 space-y-3 pt-0.5">
                  <p className={cn("font-medium", !isNext && "text-muted-foreground")}>{session.title}</p>
                  {isNext && (
                    <>
                      <p className="text-sm text-muted-foreground">{session.canDo}</p>
                      <Button nativeButton={false} render={<Link href={href} />}>
                        Start, about 15 minutes
                      </Button>
                    </>
                  )}
                </div>
                {isDone && (
                  <Button variant="ghost" size="sm" nativeButton={false} render={<Link href={href} />}>
                    Repeat
                  </Button>
                )}
              </li>
            )
          })}
        </ol>
      )}

      <Button
        variant="ghost"
        className="w-full"
        nativeButton={false}
        render={<Link href={`/course/${unit.number}/reference`} />}
      >
        {unit.content ? "Look up this unit's words and grammar" : "See what's planned"}
        <ChevronRight className="h-4 w-4" />
      </Button>
    </main>
  )
}
