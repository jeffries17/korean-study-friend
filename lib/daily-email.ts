import type { Concept, ConceptDrill, VocabCard } from "./types"
import type { ReviewLog } from "./storage"
import { getPlanDay } from "./daily-plan"
import { DAY_MS, dueCount, getDueCards } from "./srs"
import { getReviewsThisWeek, getStreak } from "./stats"

const DRILLS_PER_EMAIL = 5
const CARDS_PER_EMAIL = 8

interface DailyEmailInput {
  date: string // YYYY-MM-DD
  cards: VocabCard[]
  concepts: Concept[]
  log: ReviewLog
  appUrl: string
}

function esc(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
}

/** Take `count` items starting at an offset that moves on each day. */
function rotate<T>(items: T[], count: number, dayNumber: number): T[] {
  if (items.length <= count) return items
  const start = (dayNumber * count) % items.length
  return Array.from({ length: count }, (_, i) => items[(start + i) % items.length])
}

/** Alternate between concepts so one with many drills doesn't fill the email. */
function pickDrills(concepts: Concept[], dayNumber: number): ConceptDrill[] {
  const pools = concepts.map((c) => rotate(c.drills, DRILLS_PER_EMAIL, dayNumber))
  const picked: ConceptDrill[] = []
  for (let round = 0; round < DRILLS_PER_EMAIL; round++) {
    for (const pool of pools) {
      if (pool[round] && picked.length < DRILLS_PER_EMAIL) picked.push(pool[round])
    }
  }
  return picked
}

const section = (title: string, body: string) =>
  `<h2 style="font-size:15px;font-weight:700;color:#111;margin:28px 0 8px">${title}</h2>${body}`

const list = (items: string[]) =>
  `<ol style="font-size:15px;line-height:1.7;color:#222;margin:0;padding-left:22px">${items
    .map((i) => `<li>${i}</li>`)
    .join("")}</ol>`

export function buildDailyEmail({ date, cards, concepts, log, appUrl }: DailyEmailInput) {
  const dayNumber = Math.floor(Date.parse(date) / DAY_MS)
  const { today, previous } = getPlanDay(date)

  const recall = previous?.words ?? []
  const dueConcepts = concepts
    .filter((c) => c.srs.dueDate <= Date.parse(date) + DAY_MS)
    .sort((a, b) => a.srs.dueDate - b.srs.dueDate)
  const todaysConcepts = today
    ? concepts.filter((c) => today.concepts?.some((t) => c.title.startsWith(t)))
    : rotate(dueConcepts.length > 0 ? dueConcepts : concepts, 3, dayNumber)
  const drills = pickDrills(todaysConcepts, dayNumber)

  // Outside the dated plan, the words come from the due cards instead.
  const seen = new Set<string>()
  const cardWords = today
    ? []
    : getDueCards(cards)
        .filter((c) => !seen.has(c.korean) && seen.add(c.korean))
        .slice(0, CARDS_PER_EMAIL)

  const due = dueCount(cards)
  const streak = getStreak(log)
  const week = getReviewsThisWeek(log)

  const parts: string[] = []
  const answers: string[] = []
  const addAnswers = (title: string, items: string[]) =>
    answers.push(`<p style="margin:0 0 10px"><strong>${title}:</strong> ${items.join(" · ")}</p>`)

  if (recall.length > 0) {
    parts.push(section("Recall yesterday's words", list(recall.map(([, en]) => esc(en)))))
    addAnswers("Recall", recall.map(([ko]) => esc(ko)))
  }
  if (today && today.words.length > 0) {
    const rows = today.words
      .map(
        ([ko, en]) =>
          `<tr><td style="padding:6px 16px 6px 0;font-size:17px;font-weight:600;color:#111">${esc(ko)}</td><td style="padding:6px 0;font-size:14px;color:#555">${esc(en)}</td></tr>`
      )
      .join("")
    parts.push(section("Today's words", `<table style="border-collapse:collapse">${rows}</table>`))
  }
  if (cardWords.length > 0) {
    parts.push(section("Say these in Korean", list(cardWords.map((c) => esc(c.english)))))
    addAnswers("Words", cardWords.map((c) => esc(c.korean)))
  }
  if (drills.length > 0) {
    parts.push(section("Fill the gap", list(drills.map((d) => esc(d.prompt)))))
    addAnswers("Gaps", drills.map((d) => esc(d.answer)))
  }
  if (today) {
    parts.push(section("Write or say", list(today.write.map(([en]) => esc(en)))))
    addAnswers("Sentences", today.write.map(([, ko]) => esc(ko)))
    if (today.tip) {
      parts.push(`<p style="font-size:14px;color:#555;margin:20px 0 0"><strong>Tip:</strong> ${esc(today.tip)}</p>`)
    }
  }

  const topic = today?.topic ?? "Daily review"
  const minutes = today?.minutes ?? 30
  const progress = [
    streak > 0 ? `${streak}-day streak` : "Start a new streak today",
    `${week} card review${week === 1 ? "" : "s"} in the last 7 days`,
    `${due} card${due === 1 ? "" : "s"} waiting`,
  ].join(" · ")

  const html = `<!DOCTYPE html>
<html>
<body style="background:#ffffff;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;padding:32px 24px;max-width:520px;margin:0 auto">
  <p style="font-size:13px;color:#777;margin:0 0 4px">${minutes} minutes</p>
  <h1 style="font-size:22px;font-weight:700;color:#111;margin:0">${esc(topic)}</h1>
  ${parts.join("\n  ")}
  <p style="margin:28px 0 8px"><a href="${appUrl}/review" style="display:inline-block;background:#111;color:#fff;padding:12px 24px;border-radius:8px;font-weight:600;font-size:14px;text-decoration:none">Review flashcards</a></p>
  <p style="font-size:13px;color:#777;margin:0">${progress}</p>
  <div style="border-top:1px solid #ddd;margin-top:32px;padding-top:16px;font-size:14px;line-height:1.6;color:#555">
    <p style="font-weight:700;color:#111;margin:0 0 8px">Answers</p>
    ${answers.join("\n    ")}
  </div>
  <p style="font-size:11px;color:#999;margin:24px 0 0">Gongbu Buddy · <a href="${appUrl}" style="color:#999">Open app</a></p>
</body>
</html>`

  return { subject: `${topic} · ${minutes} min of Korean`, html }
}
