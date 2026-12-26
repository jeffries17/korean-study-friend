import { NextResponse } from "next/server"
import { auth } from "@/auth"
import { dbFinishSession, dbGetPractice, dbStartSession } from "@/lib/course/db"
import { getUnit } from "@/lib/course/units"

export async function POST(req: Request) {
  const login = await auth()
  const userId = login?.user?.email
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const { unit: unitNumber, session: number, action, date } = await req.json()
  const unit = getUnit(unitNumber)
  const session = unit?.content?.sessions[number - 1]
  if (!unit || !session) return NextResponse.json({ error: "This session isn't ready yet" }, { status: 404 })

  if (action === "start") {
    await dbStartSession(unit, session, userId)
    return NextResponse.json({ practice: await dbGetPractice(userId) })
  }
  if (action === "finish" && /^\d{4}-\d{2}-\d{2}$/.test(date)) {
    await dbFinishSession(unit.number, number, date, userId)
    return NextResponse.json({ ok: true })
  }
  return NextResponse.json({ error: "Invalid request" }, { status: 400 })
}
