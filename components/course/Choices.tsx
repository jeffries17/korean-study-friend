import { ActionBar } from "@/components/course/ActionBar"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface Props {
  choices: string[]
  answer: string
  picked: string | null
  saving?: boolean
  /** English meanings are longer, so they stack */
  english?: boolean
  /** A miss isn't asked again */
  final?: boolean
  onPick: (choice: string) => void
  onAnswer: (correct: boolean) => void
}

/** Answer buttons that show right and wrong once one is picked. */
export function Choices({ choices, answer, picked, saving, english, final, onPick, onAnswer }: Props) {
  return (
    <>
      <div className={cn("grid gap-3", !english && "grid-cols-2")}>
        {choices.map((choice) => (
          <Button
            key={choice}
            lang={english ? "en" : "ko"}
            variant="outline"
            disabled={picked !== null}
            onClick={() => onPick(choice)}
            className={cn(
              "h-auto whitespace-normal py-4 text-base disabled:opacity-100",
              picked && choice === answer && "border-green-500/60 text-green-400",
              picked === choice && choice !== answer && "border-red-500/60 text-red-400"
            )}
          >
            {choice}
          </Button>
        ))}
      </div>
      <ActionBar className={cn(!picked && "invisible")}>
        <Button disabled={saving || !picked} onClick={() => onAnswer(picked === answer)}>
          {final || picked === null || picked === answer ? "Continue" : "Continue, and see it again later"}
        </Button>
      </ActionBar>
    </>
  )
}
