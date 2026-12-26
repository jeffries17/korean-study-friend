import { notFound } from "next/navigation"
import { UnitPath } from "@/components/course/UnitPath"
import { getUnit } from "@/lib/course/units"

export default async function UnitPage({ params }: { params: Promise<{ unit: string }> }) {
  const unit = getUnit(Number((await params).unit))
  if (!unit) notFound()
  return <UnitPath unit={unit} />
}
