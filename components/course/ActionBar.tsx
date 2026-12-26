import { cn } from "@/lib/utils"

/** The main buttons of a study screen: within thumb reach on a phone, inline on a computer. */
export function ActionBar({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "sticky bottom-0 mt-auto grid auto-cols-fr grid-flow-col gap-3 bg-background pb-6 pt-4 sm:static sm:mt-0",
        "[&_[data-slot=button]]:h-12 [&_[data-slot=button]]:text-base",
        className
      )}
    >
      {children}
    </div>
  )
}

/** Fills the study area so the action bar can sit at the bottom. */
export function StudyScreen({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("flex flex-1 flex-col gap-8", className)}>{children}</div>
}
