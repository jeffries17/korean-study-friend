import { NextResponse } from "next/server"
import { auth } from "@/auth"
import { dbGetPractice, dbGetStudyLog } from "@/lib/course/db"

export async function GET() {
  const session = await auth()
  if (!session?.user?.email) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  const [practice, studyLog] = await Promise.all([
    dbGetPractice(session.user.email),
    dbGetStudyLog(session.user.email),
  ])
  return NextResponse.json({ practice, studyLog })
}
