import type { Concept, VocabCard } from "../types"
import type { ReviewLog } from "../storage"
import type { StudyLogRow } from "./types"
import { DAY_MS, LEARNED_INTERVAL } from "../srs"
import { UNITS } from "./units"

/** Words needed for a solid A2 (planning estimate) */
export const A2_WORDS = 1500

const MAX_CLASSES = 3

export interface Effort {
  total: number // out of 10
  classes: number
  reviewDays: number
  extras: boolean // any writing or song work
  days: string[]
}

/** The seven dates (Monday to Sunday) of the week containing `date`. */
export function weekDates(date: string): string[] {
  const ms = Date.parse(date)
  const daysSinceMonday = (new Date(ms).getUTCDay() + 6) % 7
  return Array.from({ length: 7 }, (_, i) =>
    new Date(ms + (i - daysSinceMonday) * DAY_MS).toISOString().slice(0, 10)
  )
}

export function weeklyEffort(date: string, log: ReviewLog, studyLog: StudyLogRow[]): Effort {
  const days = weekDates(date)
  const sum = (kind: string) =>
    studyLog.filter((r) => r.kind === kind && days.includes(r.date)).reduce((n, r) => n + r.count, 0)

  const classes = sum("class")
  const reviewDays = days.filter((d) => (log[d] ?? 0) > 0).length
  const extras = sum("writing") + sum("song") > 0

  const reviewPoints = reviewDays >= 7 ? 3 : reviewDays >= 5 ? 2 : reviewDays >= 3 ? 1 : 0
  const total = Math.min(MAX_CLASSES, classes) * 2 + reviewPoints + (extras ? 1 : 0)
  return { total, classes, reviewDays, extras, days }
}

/** Reached a three-week gap, and not left overdue for more than a month. */
function isHolding(srs: { interval: number; dueDate: number }, now: number): boolean {
  return srs.interval >= LEARNED_INTERVAL && srs.dueDate > now - 30 * DAY_MS
}

export interface LevelProgress {
  percent: number // towards A2
  words: number
  grammar: number
  grammarTarget: number
}

export function levelProgress(cards: VocabCard[], concepts: Concept[], now = Date.now()): LevelProgress {
  const words = new Set(cards.filter((c) => isHolding(c.srs, now)).map((c) => c.korean)).size
  const grammar = concepts.filter((c) => isHolding(c.srs, now)).length
  const grammarTarget = UNITS.filter((u) => u.stage < 3).reduce((n, u) => n + u.grammar.length, 0)
  const percent = Math.round(
    50 * Math.min(1, words / A2_WORDS) + 50 * Math.min(1, grammar / grammarTarget)
  )
  return { percent, words, grammar, grammarTarget }
}
