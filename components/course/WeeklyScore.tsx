"use client"

import { Minus, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import type { Effort, LevelProgress } from "@/lib/course/score"
import type { LogKind } from "@/lib/course/types"

interface WeeklyScoreProps {
  effort: Effort
  progress: LevelProgress
  today: Record<LogKind, number>
  onLog: (kind: LogKind, count: number) => void
}

export function WeeklyScore({ effort, progress, today, onLog }: WeeklyScoreProps) {
  return (
    <Card>
      <CardContent className="space-y-5 py-5">
        <div className="grid grid-cols-2 gap-6">
          <Meter label="Effort this week" value={`${effort.total}/10`} percent={effort.total * 10}>
            {effort.classes} {effort.classes === 1 ? "class" : "classes"} · {effort.reviewDays} review{" "}
            {effort.reviewDays === 1 ? "day" : "days"}
            {effort.extras && " · writing or song"}
          </Meter>
          <Meter label="Progress to A2" value={`${progress.percent}%`} percent={progress.percent}>
            Still remembered: {progress.words} of 1,500 words, {progress.grammar} of {progress.grammarTarget} grammar points
          </Meter>
        </div>

        <div className="space-y-2 border-t border-border/60 pt-4">
          <p className="text-sm font-medium">Log today</p>
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 rounded-lg border border-border px-1">
              <Button
                variant="ghost"
                size="icon"
                aria-label="Remove a class"
                disabled={today.class === 0}
                onClick={() => onLog("class", today.class - 1)}
              >
                <Minus className="h-3.5 w-3.5" />
              </Button>
              <span className="min-w-20 text-center text-sm tabular-nums">
                {today.class} {today.class === 1 ? "class" : "classes"}
              </span>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Add a class"
                disabled={today.class >= 3}
                onClick={() => onLog("class", today.class + 1)}
              >
                <Plus className="h-3.5 w-3.5" />
              </Button>
            </div>
            <Toggle label="Writing" on={today.writing > 0} onChange={(on) => onLog("writing", on ? 1 : 0)} />
            <Toggle label="Song" on={today.song > 0} onChange={(on) => onLog("song", on ? 1 : 0)} />
          </div>
          <p className="text-xs text-muted-foreground">Card reviews and sentence practice count themselves.</p>
        </div>
      </CardContent>
    </Card>
  )
}

function Meter({
  label,
  value,
  percent,
  children,
}: {
  label: string
  value: string
  percent: number
  children: React.ReactNode
}) {
  return (
    <div className="space-y-2">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="text-2xl font-bold tabular-nums">{value}</p>
      <div className="h-1.5 overflow-hidden rounded-full bg-muted">
        <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${percent}%` }} />
      </div>
      <p className="text-xs text-muted-foreground">{children}</p>
    </div>
  )
}

function Toggle({ label, on, onChange }: { label: string; on: boolean; onChange: (on: boolean) => void }) {
  return (
    <Button variant={on ? "default" : "outline"} aria-pressed={on} onClick={() => onChange(!on)}>
      {label}
    </Button>
  )
}
