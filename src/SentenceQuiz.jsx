import { useEffect, useRef, useState } from 'react'
import { cleanAnswer, sentenceLetters, sentences } from './sentences.js'
import { plain, shuffle } from './wordList.js'

// Rashtrakuta's Sentences: 25 sentences drawn at random from the bank, each with one blank.
// The player types the right form of the given word. All 25 right finishes this part of the level.

export const ROUND = 25
const AUTO_NEXT_MS = 1400

function deal() {
  return shuffle(sentences).slice(0, ROUND)
}

// onFinish(score) is called once at the end of each round with how many were right.
export default function SentenceQuiz({ onFinish, onQuit }) {
  const [round, setRound] = useState(deal)
  const [at, setAt] = useState(0)
  const [right, setRight] = useState(0)
  const [answered, setAnswered] = useState(false)
  const finished = at >= round.length
  const perfect = finished && right === round.length

  useEffect(() => {
    if (finished) onFinish(right)
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once per round, when it finishes
  }, [finished])

  function answer(isRight) {
    setAnswered(true)
    if (isRight) setRight((n) => n + 1)
  }

  function next() {
    setAnswered(false)
    setAt((n) => n + 1)
  }

  function again() {
    setRound(deal())
    setAt(0)
    setRight(0)
    setAnswered(false)
  }

  const missed = at + (answered ? 1 : 0) - right

  return (
    <section className="quiz sentence-quiz" aria-label="Sentences">
      <div className="quiz-bar">
        <p className="quiz-count">
          {finished ? (
            <>
              <strong>{right}</strong> of {round.length} right
            </>
          ) : (
            <>
              Sentence <strong>{at + 1}</strong> of {round.length} · {right} right
              {missed > 0 && `, ${missed} missed`}
            </>
          )}
        </p>
        <div className="quiz-bar-actions">
          <button
            type="button"
            className="icon-button"
            aria-label={finished ? 'Back' : 'Quit'}
            title={finished ? 'Back' : 'Quit'}
            onClick={onQuit}
          >
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>
      <div className="quiz-progress" aria-hidden="true">
        <div className="quiz-progress-fill" style={{ width: `${(Math.min(at, round.length) / round.length) * 100}%` }} />
      </div>

      {finished ? (
        <div className="quiz-card quiz-done">
          <p className="quiz-done-title">
            {right} of {round.length} sentences right.
          </p>
          {perfect ? (
            <p className="level-passed">✓ Sentences passed</p>
          ) : (
            <p className="quiz-note">All {round.length} have to be right to pass. Each round draws new sentences.</p>
          )}
          <div className="quiz-write-actions">
            <button type="button" className="ink-button" onClick={again}>
              {perfect ? 'Another round' : 'Try again'}
            </button>
          </div>
        </div>
      ) : (
        <SentenceCard key={`${round[at].sentence}-${at}`} item={round[at]} onAnswer={answer} onNext={next} />
      )}
    </section>
  )
}

function SentenceCard({ item, onAnswer, onNext }) {
  const [text, setText] = useState('')
  const [result, setResult] = useState(null) // { kind: 'right' | 'almost' | 'wrong', typed }
  const input = useRef(null)
  const [before, after] = item.sentence.split('___')

  function check(e) {
    e.preventDefault()
    if (result) return
    const typed = cleanAnswer(text)
    if (!typed) return
    const kind = item.accepted.includes(typed)
      ? 'right'
      : item.accepted.some((a) => plain(a) === plain(typed))
        ? 'almost'
        : 'wrong'
    setResult({ kind, typed })
    onAnswer(kind === 'right')
  }

  function giveUp() {
    if (result) return
    setResult({ kind: 'wrong', typed: '' })
    onAnswer(false)
  }

  // Letter buttons type at the cursor and hand focus back to the box.
  function insert(letter) {
    const box = input.current
    const start = box.selectionStart ?? text.length
    const end = box.selectionEnd ?? text.length
    setText(text.slice(0, start) + letter + text.slice(end))
    requestAnimationFrame(() => {
      box.focus()
      box.setSelectionRange(start + letter.length, start + letter.length)
    })
  }

  useAutoNext(result?.kind === 'right', onNext)

  const heading = { right: 'Correct', almost: 'Almost: check the diacritics', wrong: 'Not quite' }[result?.kind]

  return (
    <div className="quiz-card">
      <p className="quiz-step">Fill in the blank</p>
      <p className="sentence-prompt" lang="sa-Latn">
        {before}
        <span className={`sentence-blank${result ? ` is-${result.kind}` : ''}`}>
          {result ? item.answer : '\u00a0'}
        </span>
        {after}
      </p>
      <p className="sentence-english">{item.english}</p>
      <p className="sentence-word">
        Decline: <span lang="sa-Latn">{item.word}</span>
      </p>

      <form className="quiz-write" onSubmit={check}>
        <input
          ref={input}
          className={`quiz-input${result ? ` is-${result.kind}` : ''}`}
          lang="sa-Latn"
          aria-label="The missing form, in IAST"
          placeholder="Type in IAST"
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
          autoFocus
          readOnly={result != null}
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <div className="iast-keys" aria-label="Special letters">
          {sentenceLetters.map((letter) => (
            <button
              key={letter}
              type="button"
              className="iast-key"
              disabled={result != null}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => insert(letter)}
            >
              {letter}
            </button>
          ))}
        </div>
        {result == null && (
          <div className="quiz-write-actions">
            <button type="submit" className="ink-button" disabled={!cleanAnswer(text)}>
              Check
            </button>
            <button type="button" className="quiz-skip" onClick={giveUp}>
              I don't know
            </button>
          </div>
        )}
      </form>

      {result && (
        <div className={`quiz-feedback is-${result.kind}`} role="status">
          <p className="quiz-verdict">{heading}</p>
          {result.kind !== 'right' && result.typed && (
            <p className="quiz-note">
              You wrote <span lang="sa-Latn">{result.typed}</span>.
            </p>
          )}
          <p className="quiz-answer">
            <span className="quiz-word" lang="sa-Latn">
              {item.answer}
            </span>{' '}
            <span className="quiz-meaning">
              {item.case} {item.number} of <span lang="sa-Latn">{item.word}</span>
            </span>
          </p>
          {/* Focused so Enter moves on. */}
          <button type="button" className="ink-button" autoFocus onClick={onNext}>
            Continue
          </button>
        </div>
      )}
    </div>
  )
}

// Moves on by itself after a right answer; Continue (or Enter) skips the wait.
function useAutoNext(active, onNext) {
  const latest = useRef(onNext)
  latest.current = onNext
  useEffect(() => {
    if (!active) return
    const timer = setTimeout(() => latest.current(), AUTO_NEXT_MS)
    return () => clearTimeout(timer)
  }, [active])
}
