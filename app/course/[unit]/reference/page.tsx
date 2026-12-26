import { notFound } from "next/navigation"
import { UnitReference } from "@/components/course/UnitReference"
import { getUnit } from "@/lib/course/units"

export default async function UnitReferencePage({ params }: { params: Promise<{ unit: string }> }) {
  const unit = getUnit(Number((await params).unit))
  if (!unit) notFound()
  return <UnitReference unit={unit} />
}
