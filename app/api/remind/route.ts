import nodemailer from "nodemailer"
import { auth } from "@/auth"
import { buildDailyEmail } from "@/lib/daily-email"
import { dbGetAllCards, dbGetAllConcepts, dbGetReviewLog } from "@/lib/db"

/** Daily cron. Vercel sends CRON_SECRET as a bearer token when it is set. */
export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET
  if (secret && req.headers.get("authorization") !== `Bearer ${secret}`) {
    return Response.json({ error: "Unauthorized" }, { status: 401 })
  }
  return send()
}

/** "Test reminder email" button on the dashboard. */
export async function POST() {
  const session = await auth()
  if (!session?.user?.email || session.user.email !== process.env.REMINDER_TO) {
    return Response.json({ error: "Unauthorized" }, { status: 401 })
  }
  return send()
}

async function send() {
  const { GMAIL_USER, GMAIL_APP_PASSWORD, REMINDER_TO } = process.env
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"

  if (!GMAIL_USER || !GMAIL_APP_PASSWORD || !REMINDER_TO) {
    return Response.json({ error: "Email env vars not configured" }, { status: 500 })
  }

  const [cards, concepts, log] = await Promise.all([
    dbGetAllCards(REMINDER_TO),
    dbGetAllConcepts(REMINDER_TO),
    dbGetReviewLog(REMINDER_TO),
  ])

  const { subject, html } = buildDailyEmail({
    date: new Date().toISOString().slice(0, 10),
    cards,
    concepts,
    log,
    appUrl,
  })

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user: GMAIL_USER, pass: GMAIL_APP_PASSWORD },
  })

  await transporter.sendMail({
    from: `"Gongbu Buddy 🍜" <${GMAIL_USER}>`,
    to: REMINDER_TO,
    subject,
    html,
  })

  return Response.json({ ok: true, sentTo: REMINDER_TO })
}
