"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import Link from "next/link"
import { ExternalLink, Volume2, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { PronounceButton } from "@/components/PronounceButton"
import { ActionBar, StudyScreen } from "@/components/course/ActionBar"
import { Choices } from "@/components/course/Choices"
import { Recorder } from "@/components/course/Recorder"
import { SentenceBuilder } from "@/components/course/SentenceBuilder"
import { WordQuestion } from "@/components/course/WordQuestion"
import { answerPractice, finishSession, setStudyLog, startSession } from "@/lib/course/client"
import { plainText, shuffle, splitFrame, warmUp } from "@/lib/course/practice"
import type { CourseWord, Line, PracticeRow, Session, Song, Turn, Unit } from "@/lib/course/types"
import { getWord } from "@/lib/course/units"
import { initialSRS, isDue, scheduleCard } from "@/lib/srs"
import { getAllCards, logReviews, saveCards, upsertCard, upsertSession } from "@/lib/storage"
import type { ConceptDrill, VocabCard } from "@/lib/types"
import { speak } from "@/lib/tts"
import { cn } from "@/lib/utils"

/** One screen of a session. */
type Screen =
  | { kind: "own-card"; card: VocabCard }
  | { kind: "question"; word: CourseWord; stage: number; save: boolean }
  | { kind: "listen"; line: Line; scene: string; choices: string[] }
  | { kind: "word"; word: CourseWord }
  | { kind: "idea"; grammar: NonNullable<Session["grammar"]> }
  | { kind: "drill"; drill: ConceptDrill }
  | { kind: "build"; line: Line; extras: string[] }
  | { kind: "turn"; turn: Turn; scene?: string; byEar: boolean }
  | { kind: "speaking"; prompt: string }
  | { kind: "song"; song: Song; task: string; last: boolean }
  | { kind: "song-words"; song: Song }
  | { kind: "write"; write: NonNullable<Session["write"]> }

interface Step {
  label: string
  screens: Screen[]
}

const OWN_CARDS = 5
const LISTENING_QUESTIONS = 2
const MAX_TRIES = 3

/** The learner's own cards that are due, this unit's theme first. */
function ownCards(unit: Unit, cards: VocabCard[]): VocabCard[] {
  const onTheme = (c: VocabCard) => (unit.deck?.includes(c.korean) ? 0 : 1)
  return cards
    .filter((c) => c.srs.repetitions > 0 && isDue(c))
    .sort((a, b) => onTheme(a) - onTheme(b) || a.srs.dueDate - b.srs.dueDate)
    .slice(0, OWN_CARDS)
}

/** Ask about each new word soon after meeting it, once another word has come in between. */
function interleave(words: CourseWord[], ask: (word: CourseWord) => Screen): Screen[] {
  return words.flatMap((word, i) => [
    { kind: "word" as const, word },
    ...(i > 0 ? [ask(words[i - 1])] : []),
    ...(i === words.length - 1 ? [ask(word)] : []),
  ])
}

/** The session as steps of single screens. Steps with nothing in them are left out. */
function buildSteps(unit: Unit, session: Session, practice: PracticeRow[], cards: VocabCard[]): Step[] {
  const words = session.words.flatMap((id) => getWord(id) ?? [])
  const isNew = (id: string) => practice.find((r) => r.wordId === id)?.stage === 0
  const { grammar, exchange, song, write } = session
  const meanings = (unit.content?.sessions ?? []).flatMap((s) => s.exchange?.turns.map((t) => t.partner.en) ?? [])

  const steps: Step[] = [
    {
      label: "Remember",
      screens: [
        ...ownCards(unit, cards).map((card) => ({ kind: "own-card" as const, card })),
        ...warmUp(practice, session).flatMap((r) => {
          const word = getWord(r.wordId)
          return word ? [{ kind: "question" as const, word, stage: r.stage, save: true }] : []
        }),
      ],
    },
    {
      label: "Listen",
      screens: (exchange?.turns ?? []).slice(0, LISTENING_QUESTIONS).map(({ partner }) => ({
        kind: "listen",
        line: partner,
        scene: exchange!.scene,
        choices: shuffle([
          partner.en,
          ...shuffle([...new Set(meanings)].filter((m) => m !== partner.en)).slice(0, 2),
        ]),
      })),
    },
    {
      label: "Song",
      screens:
        song && unit.song
          ? [
              { kind: "song", song: unit.song, task: song.first, last: false },
              { kind: "song", song: unit.song, task: song.again, last: true },
              { kind: "song-words", song: unit.song },
            ]
          : [],
    },
    {
      label: "New words",
      // Only a word's first pass counts, so repeating a session doesn't skip ahead.
      screens: interleave(words, (word) => ({ kind: "question", word, stage: 0, save: isNew(word.id) })),
    },
    {
      label: "One idea",
      screens: grammar
        ? [
            { kind: "idea", grammar },
            ...grammar.drills.map((drill) => ({ kind: "drill" as const, drill })),
            ...grammar.examples.map((line, i) => ({
              kind: "build" as const,
              line: { ...line, en: line.en.replace(/ \(.*\)$/, "") }, // without the hint
              extras: grammar.examples[1 - i]?.ko.split(" ") ?? [],
            })),
          ]
        : [],
    },
    {
      label: "Conversation",
      screens: (exchange?.turns ?? []).map((turn, i) => ({
        kind: "turn",
        turn,
        scene: i === 0 ? exchange!.scene : undefined,
        byEar: session.speaking ?? false,
      })),
    },
    {
      label: "Speak",
      screens: session.speaking
        ? (unit.content?.speaking ?? []).map((prompt) => ({ kind: "speaking" as const, prompt }))
        : [],
    },
    { label: "Write", screens: write ? [{ kind: "write", write }] : [] },
  ]
  return steps.filter((s) => s.screens.length > 0)
}

export function SessionView({ unit, number }: { unit: Unit; number: number }) {
  const sessions = unit.content!.sessions
  const session = sessions[number - 1]
  const [steps, setSteps] = useState<Step[] | null>(null)
  const [position, setPosition] = useState({ step: 0, screen: 0 })
  const [saving, setSaving] = useState(false)
  const [finished, setFinished] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const loading = useRef(false)

  useEffect(() => {
    if (loading.current) return
    loading.current = true
    Promise.all([startSession(unit.number, number), getAllCards()])
      .then(([{ practice }, cards]) => setSteps(buildSteps(unit, session, practice, cards)))
      .catch(() => setError("This session couldn't be loaded. Refresh the page to try again."))
  }, [unit, session, number])

  if (!steps) {
    return (
      <main className="container mx-auto max-w-xl flex-1 px-4 py-16 text-center text-sm text-muted-foreground">
        {error ?? "Loading…"}
      </main>
    )
  }

  if (finished) return <Finished unit={unit} number={number} />

  const step = steps[position.step]
  const screen = step.screens[position.screen]

  /**
   * Run the save, then move on. A missed question goes to the end of its step,
   * up to MAX_TRIES. After that it waits for another day.
   */
  const next = async (save?: () => Promise<unknown>, wrong = false) => {
    if (saving) return
    setSaving(true)
    setError(null)
    try {
      await save?.()
      const missed = wrong && step.screens.filter((s) => s === screen).length < MAX_TRIES
      const isLastScreen = position.screen === step.screens.length - 1 && !missed
      if (missed) {
        setSteps(steps.map((s) => (s === step ? { ...s, screens: [...s.screens, screen] } : s)))
      }
      if (!isLastScreen) {
        setPosition({ ...position, screen: position.screen + 1 })
      } else if (position.step < steps.length - 1) {
        setPosition({ step: position.step + 1, screen: 0 })
      } else {
        await finishSession(unit.number, number, today())
        setFinished(true)
      }
    } catch {
      setError("That wasn't saved. Try again.")
    } finally {
      setSaving(false)
    }
  }

  const answer = (save: (() => Promise<unknown>) | null) => (correct: boolean) =>
    next(async () => {
      if (save) await save()
      await logReviews(1)
    }, !correct)

  return (
    <main className="container mx-auto flex max-w-xl flex-1 flex-col gap-8 px-4 pt-4">
      <header className="space-y-3">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium">{step.label}</p>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Leave this session"
            nativeButton={false}
            render={<Link href="/course" />}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
        <div className="flex gap-1.5" role="img" aria-label={`Step ${position.step + 1} of ${steps.length}`}>
          {steps.map((s, i) => {
            const part = i < position.step ? 1 : i > position.step ? 0 : position.screen / s.screens.length
            return (
              <div key={s.label} className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${part * 100}%` }} />
              </div>
            )
          })}
        </div>
      </header>

      <div key={`${position.step}-${position.screen}`} className="flex flex-1 flex-col">
        {screen.kind === "question" && (
          <WordQuestion
            word={screen.word}
            stage={screen.stage}
            saving={saving}
            onAnswer={(correct) =>
              answer(screen.save ? () => answerPractice(screen.word.id, correct) : null)(correct)
            }
          />
        )}
        {screen.kind === "own-card" && (
          <OwnCard
            card={screen.card}
            saving={saving}
            onAnswer={(known) => answer(() => upsertCard(scheduleCard(screen.card, known ? 4 : 3)))(true)}
          />
        )}
        {screen.kind === "listen" && (
          <Listen
            line={screen.line}
            scene={screen.scene}
            choices={screen.choices}
            saving={saving}
            onAnswer={() => next(() => logReviews(1))}
          />
        )}
        {screen.kind === "build" && (
          <SentenceBuilder line={screen.line} extras={screen.extras} saving={saving} onAnswer={answer(null)} />
        )}
        {screen.kind === "song" && (
          <SongTask song={screen.song} task={screen.task} last={screen.last} onNext={() => next()} />
        )}
        {screen.kind === "song-words" && (
          <SongWords
            song={screen.song}
            saving={saving}
            onNext={(words) =>
              next(async () => {
                await saveSongWords(screen.song, words)
                await setStudyLog(today(), "song", 1)
                await logReviews(1)
              })
            }
          />
        )}
        {screen.kind === "word" && <NewWord word={screen.word} onNext={() => next()} />}
        {screen.kind === "idea" && <Idea grammar={screen.grammar} onNext={() => next()} />}
        {screen.kind === "drill" && <Drill drill={screen.drill} saving={saving} onAnswer={answer(null)} />}
        {screen.kind === "turn" && (
          <ConversationTurn turn={screen.turn} scene={screen.scene} byEar={screen.byEar} saving={saving} onAnswer={answer(null)} />
        )}
        {screen.kind === "speaking" && <Speaking prompt={screen.prompt} onNext={() => next()} />}
        {screen.kind === "write" && (
          <Write
            write={screen.write}
            saving={saving}
            onNext={() => next(() => setStudyLog(today(), "writing", 1))}
          />
        )}
      </div>
      {error && <p role="alert" className="text-center text-sm text-destructive">{error}</p>}
    </main>
  )
}

function OwnCard({
  card,
  saving,
  onAnswer,
}: {
  card: VocabCard
  saving: boolean
  onAnswer: (known: boolean) => void
}) {
  const [revealed, setRevealed] = useState(false)
  return (
    <StudyScreen className="text-center">
      <p className="text-sm text-muted-foreground">From your own cards. What does it mean?</p>
      <div className="space-y-3">
        <p lang="ko" className="text-4xl font-bold leading-snug">{card.korean}</p>
        <PronounceButton text={card.korean} />
        {revealed && <p className="text-lg text-muted-foreground">{card.english}</p>}
      </div>
      <ActionBar>
        {!revealed ? (
          <Button
            onClick={() => {
              setRevealed(true)
              speak(card.korean)
            }}
          >
            Show answer
          </Button>
        ) : (
          <>
            <Button variant="outline" disabled={saving} onClick={() => onAnswer(false)}>
              Forgot
            </Button>
            <Button disabled={saving} onClick={() => onAnswer(true)}>
              Knew it
            </Button>
          </>
        )}
      </ActionBar>
    </StudyScreen>
  )
}

function Listen({
  line,
  scene,
  choices,
  saving,
  onAnswer,
}: {
  line: Line
  scene: string
  choices: string[]
  saving: boolean
  onAnswer: () => void
}) {
  const [picked, setPicked] = useState<string | null>(null)
  useEffect(() => {
    speak(line.ko)
  }, [line])
  return (
    <StudyScreen>
      <div className="space-y-6 text-center">
        <p className="text-sm text-muted-foreground">{scene} What does she say?</p>
        <Button
          variant="outline"
          onClick={() => speak(line.ko)}
          className="h-20 w-20 rounded-full"
          aria-label="Play it again"
        >
          <Volume2 className="size-7" />
        </Button>
        <p lang="ko" className={cn("min-h-14 text-lg leading-relaxed", !picked && "text-sm text-muted-foreground")}>
          {picked ? line.ko : <span lang="en">Catch what you can. You don&apos;t need every word.</span>}
        </p>
      </div>
      <Choices
        english
        final
        choices={choices}
        answer={line.en}
        picked={picked}
        saving={saving}
        onPick={(choice) => {
          setPicked(choice)
          speak(line.ko)
        }}
        onAnswer={onAnswer}
      />
    </StudyScreen>
  )
}

function SongTask({ song, task, last, onNext }: { song: Song; task: string; last: boolean; onNext: () => void }) {
  return (
    <StudyScreen>
      <div className="space-y-2">
        <h1 lang="ko" className="text-3xl font-bold">{song.title}</h1>
        <p className="text-muted-foreground">{song.artist}</p>
      </div>
      <p className="text-lg leading-relaxed">{task}</p>
      <Button
        variant="outline"
        className="h-12 text-base"
        nativeButton={false}
        render={
          <a
            href={`https://www.youtube.com/results?search_query=${encodeURIComponent(`${song.artist} ${song.title}`)}`}
            target="_blank"
            rel="noreferrer"
          />
        }
      >
        Find it on YouTube
        <ExternalLink className="h-4 w-4" />
      </Button>
      <ActionBar>
        <Button onClick={onNext}>{last ? "I listened for it" : "I listened"}</Button>
      </ActionBar>
    </StudyScreen>
  )
}

interface SongWord {
  korean: string
  english: string
}

function SongWords({
  song,
  saving,
  onNext,
}: {
  song: Song
  saving: boolean
  onNext: (words: SongWord[]) => void
}) {
  const [words, setWords] = useState<SongWord[]>(Array.from({ length: 3 }, () => ({ korean: "", english: "" })))
  const complete = words.filter((w) => w.korean.trim() && w.english.trim())
  const edit = (i: number, change: Partial<SongWord>) =>
    setWords(words.map((w, j) => (i === j ? { ...w, ...change } : w)))

  return (
    <StudyScreen>
      <div className="space-y-2">
        <h1 className="text-2xl font-bold">Keep a few words</h1>
        <p className="leading-relaxed text-muted-foreground">
          Add up to three words you caught in <span lang="ko">{song.title}</span>. They join your deck and come back in
          your reviews.
        </p>
      </div>
      <div className="space-y-3">
        {words.map((w, i) => (
          <div key={i} className="grid grid-cols-2 gap-2">
            <Input
              lang="ko"
              aria-label={`Word ${i + 1} in Korean`}
              placeholder="Korean"
              value={w.korean}
              onChange={(e) => edit(i, { korean: e.target.value })}
              className="h-12 text-base md:text-base"
            />
            <Input
              aria-label={`Word ${i + 1} in English`}
              placeholder="English"
              value={w.english}
              onChange={(e) => edit(i, { english: e.target.value })}
              className="h-12 text-base md:text-base"
            />
          </div>
        ))}
      </div>
      <ActionBar>
        <Button disabled={saving} onClick={() => onNext(complete)}>
          {complete.length > 0 ? `Keep ${complete.length} and finish` : "Finish without adding words"}
        </Button>
      </ActionBar>
    </StudyScreen>
  )
}

async function saveSongWords(song: Song, words: SongWord[]): Promise<void> {
  if (words.length === 0) return
  const sessionId = crypto.randomUUID()
  const cards: VocabCard[] = words.map((w) => ({
    id: crypto.randomUUID(),
    korean: w.korean.trim(),
    english: w.english.trim(),
    example: "",
    sessionId,
    createdAt: Date.now(),
    srs: initialSRS(),
  }))
  await upsertSession({
    id: sessionId,
    name: `Song: ${song.title}`,
    createdAt: Date.now(),
    cardIds: cards.map((c) => c.id),
  })
  await saveCards(cards)
}

function NewWord({ word, onNext }: { word: CourseWord; onNext: () => void }) {
  const frame = word.frames[0]
  const { before, target, after } = splitFrame(frame)
  useEffect(() => {
    speak(word.korean)
  }, [word])
  return (
    <StudyScreen className="text-center">
      <div className="space-y-2 pt-6">
        <p lang="ko" className="text-4xl font-bold">{word.korean}</p>
        <p className="text-lg text-muted-foreground">{word.english}</p>
        <PronounceButton text={word.korean} />
      </div>
      <div className="space-y-1 rounded-xl border border-border px-4 py-5">
        <p lang="ko" className="text-lg">
          {before}
          <span className="font-semibold text-primary">{target}</span>
          {after}
        </p>
        <p className="text-sm text-muted-foreground">{frame.en}</p>
        <PronounceButton text={plainText(frame)} />
      </div>
      <ActionBar>
        <Button onClick={onNext}>Next</Button>
      </ActionBar>
    </StudyScreen>
  )
}

function Idea({ grammar, onNext }: { grammar: NonNullable<Session["grammar"]>; onNext: () => void }) {
  return (
    <StudyScreen>
      <div className="space-y-3">
        <h1 className="text-2xl font-bold">{grammar.title}</h1>
        <p className="leading-relaxed">{grammar.idea}</p>
      </div>
      <div className="space-y-4">
        {grammar.examples.map((line) => (
          <SpokenLine key={line.ko} line={line} />
        ))}
      </div>
      <ActionBar>
        <Button onClick={onNext}>Try it</Button>
      </ActionBar>
    </StudyScreen>
  )
}

function Drill({
  drill,
  saving,
  onAnswer,
}: {
  drill: ConceptDrill
  saving: boolean
  onAnswer: (correct: boolean) => void
}) {
  const [picked, setPicked] = useState<string | null>(null)
  const choices = useMemo(() => shuffle([drill.answer, ...drill.distractors]), [drill])
  const [before, after] = drill.prompt.split("__")
  return (
    <StudyScreen>
      <div className="space-y-3 pt-6 text-center">
        <p lang="ko" className="text-2xl font-semibold leading-relaxed">
          {before}
          <span className="text-primary underline underline-offset-8">
            {picked ? drill.answer : "\u00a0\u00a0\u00a0\u00a0\u00a0\u00a0"}
          </span>
          {after}
        </p>
        <p className="text-muted-foreground">{drill.gloss}</p>
      </div>
      <Choices
        choices={choices}
        answer={drill.answer}
        picked={picked}
        saving={saving}
        onPick={(choice) => {
          setPicked(choice)
          speak(before + drill.answer + after)
        }}
        onAnswer={onAnswer}
      />
    </StudyScreen>
  )
}

function ConversationTurn({
  turn,
  scene,
  byEar,
  saving,
  onAnswer,
}: {
  turn: Turn
  scene?: string
  byEar: boolean // hide her words until asked for
  saving: boolean
  onAnswer: (correct: boolean) => void
}) {
  // How much of her line is shown: nothing, the Korean, or the Korean and English
  const [shown, setShown] = useState<"none" | "ko" | "en">(byEar ? "none" : "ko")
  const [revealed, setRevealed] = useState(false)
  useEffect(() => {
    speak(turn.partner.ko)
  }, [turn])

  return (
    <StudyScreen>
      <div className="space-y-4">
        {scene && <p className="text-sm text-muted-foreground">{scene}</p>}
        <div className="mr-8 rounded-2xl rounded-tl-sm bg-muted px-4 py-3">
          <p className="text-xs text-muted-foreground">Minji</p>
          <div className="flex items-start gap-2">
            {shown === "none" && !revealed ? (
              <p className="min-w-0 flex-1 pt-1 text-muted-foreground">Listen to what she says</p>
            ) : (
              <p lang="ko" className="min-w-0 flex-1 pt-1 text-lg leading-relaxed">{turn.partner.ko}</p>
            )}
            <PronounceButton text={turn.partner.ko} />
          </div>
          {shown === "en" || revealed ? (
            <p className="text-sm text-muted-foreground">{turn.partner.en}</p>
          ) : (
            <button
              type="button"
              onClick={() => setShown(shown === "none" ? "ko" : "en")}
              className="py-2 text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
            >
              {shown === "none" ? "Show the Korean" : "Show English"}
            </button>
          )}
        </div>
        <div
          className={cn(
            "ml-8 rounded-2xl rounded-tr-sm border px-4 py-3",
            revealed ? "border-primary/50" : "border-dashed border-border"
          )}
        >
          <p className="text-xs text-muted-foreground">You</p>
          {revealed ? <SpokenLine line={turn.reply} /> : <p className="py-1">{turn.prompt}</p>}
        </div>
      </div>
      <Recorder />
      <ActionBar>
        {revealed ? (
          <>
            <Button variant="outline" disabled={saving} onClick={() => onAnswer(false)}>
              Not yet
            </Button>
            <Button disabled={saving} onClick={() => onAnswer(true)}>
              I said that
            </Button>
          </>
        ) : (
          <Button
            onClick={() => {
              setRevealed(true)
              speak(turn.reply.ko)
            }}
          >
            Say it aloud, then check
          </Button>
        )}
      </ActionBar>
    </StudyScreen>
  )
}

function Speaking({ prompt, onNext }: { prompt: string; onNext: () => void }) {
  return (
    <StudyScreen className="text-center">
      <p className="text-sm text-muted-foreground">Say this in Korean, without notes</p>
      <p className="text-xl font-medium leading-relaxed">{prompt}</p>
      <Recorder />
      <ActionBar>
        <Button onClick={onNext}>I said it</Button>
      </ActionBar>
    </StudyScreen>
  )
}

function Write({
  write,
  saving,
  onNext,
}: {
  write: NonNullable<Session["write"]>
  saving: boolean
  onNext: () => void
}) {
  const [text, setText] = useState("")
  const [checked, setChecked] = useState(false)
  return (
    <StudyScreen>
      <div className="space-y-4">
        <label htmlFor="writing" className="block text-lg leading-relaxed">
          {write.prompt}
        </label>
        <Textarea
          id="writing"
          lang="ko"
          rows={4}
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="text-lg md:text-lg"
        />
        {checked && (
          <div className="space-y-2 rounded-xl border border-border px-4 py-3">
            <p className="text-xs text-muted-foreground">One way to write it. Compare the endings with yours.</p>
            <SpokenLine line={write.example} />
          </div>
        )}
      </div>
      <ActionBar className={cn(!checked && "grid-flow-row")}>
        {checked ? (
          <Button disabled={saving} onClick={onNext}>
            Finish
          </Button>
        ) : (
          <>
            <Button disabled={!text.trim()} onClick={() => setChecked(true)}>
              Compare with an example
            </Button>
            <Button variant="ghost" onClick={() => setChecked(true)}>
              I wrote it on paper
            </Button>
          </>
        )}
      </ActionBar>
    </StudyScreen>
  )
}

function Finished({ unit, number }: { unit: Unit; number: number }) {
  const session = unit.content!.sessions[number - 1]
  const upcoming = unit.content!.sessions[number]
  return (
    <main className="container mx-auto max-w-xl flex-1 space-y-8 px-4 py-16 text-center">
      <div className="space-y-3">
        <h1 className="text-2xl font-bold">{session.title}: done</h1>
        <p className="text-muted-foreground">You can now: {lowerFirst(session.canDo)}</p>
      </div>
      {upcoming && (
        <p className="text-sm text-muted-foreground">
          Next time: {upcoming.title}.{session.words.length > 0 && " Today's words come back first, in new sentences."}
        </p>
      )}
      <Button size="lg" nativeButton={false} render={<Link href="/course" />}>
        Back to course
      </Button>
    </main>
  )
}

function SpokenLine({ line }: { line: Line }) {
  return (
    <div className="flex items-start gap-2">
      <div className="min-w-0 flex-1">
        <p lang="ko" className="text-lg leading-relaxed">{line.ko}</p>
        <p className="text-sm text-muted-foreground">{line.en}</p>
      </div>
      <PronounceButton text={line.ko} />
    </div>
  )
}

function lowerFirst(text: string): string {
  return text[0].toLowerCase() + text.slice(1)
}

/** The study log is kept in UTC days, like the review log. */
function today(): string {
  return new Date().toISOString().slice(0, 10)
}
