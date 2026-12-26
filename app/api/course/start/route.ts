import { NextResponse } from "next/server"
import { auth } from "@/auth"
import { dbStartUnit } from "@/lib/course/db"
import { getUnit } from "@/lib/course/units"

export async function POST(req: Request) {
  const session = await auth()
  if (!session?.user?.email) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  const { unit: number } = await req.json()
  const unit = getUnit(number)
  if (!unit?.content) return NextResponse.json({ error: "This unit isn't ready yet" }, { status: 404 })
  return NextResponse.json(await dbStartUnit(unit, session.user.email))
}
