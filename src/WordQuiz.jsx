import { useEffect, useRef, useState } from 'react'
import LightBulbButton from './LightBulbButton.jsx'
import { GENDER_LABEL, cleanTyped, plain, shuffle } from './wordList.js'

// Quizlet-style learning queue for every word in a list (see wordList.js), in list order.
// Maratha (nouns), Vijayanagara (verbs) and Chola (avyayas) each use it with their own list.
// Each word is first asked as multiple choice, then written. Getting both right masters it.
// A miss sends the word back to multiple choice; an answer that is right except for diacritics
// keeps it at the written step. Either way it comes back a few cards later.

const IN_PLAY = 7 // words being learned at once; a new word joins when one is mastered
const COMES_BACK_AFTER = 3 // cards before a missed word is asked again
// After a right multiple choice, the written step comes a few cards later. The gap varies so the
// two kinds of card mix instead of coming in blocks.
const WRITE_AFTER_MIN = 3
const WRITE_AFTER_MAX = 6
const AUTO_NEXT_MS = 1400 // pause on a right answer before the next card

// Saved under `jtte-<level>` as { next, active: [{ w: sanskrit, step }], last }, by word rather
// than row number so edits to the list don't scramble progress.
function storeKey(levelId) {
  return `jtte-${levelId}`
}

function loadQueue(words, levelId) {
  const index = new Map(words.map((word, i) => [word.sanskrit, i]))
  try {
    const saved = JSON.parse(localStorage.getItem(storeKey(levelId)))
    if (saved && Number.isInteger(saved.next) && Array.isArray(saved.active)) {
      const active = saved.active
        .filter((a) => index.has(a.w) && (a.step === 'choice' || a.step === 'written'))
        .map((a) => ({ i: index.get(a.w), step: a.step }))
      const last = index.has(saved.last) ? index.get(saved.last) : null
      return fill({ next: Math.min(Math.max(saved.next, 0), words.length), active, last }, words.length)
    }
  } catch {
    // Nothing saved yet, or unreadable: start from the top.
  }
  return fill({ next: 0, active: [], last: null }, words.length)
}

function saveQueue(queue, words, levelId) {
  try {
    localStorage.setItem(
      storeKey(levelId),
      JSON.stringify({
        next: queue.next,
        active: queue.active.map(({ i, step }) => ({ w: words[i].sanskrit, step })),
        last: queue.last == null ? null : words[queue.last].sanskrit,
      }),
    )
  } catch {
    // Storage unavailable: progress lasts until the page is closed.
  }
}

function clearSavedQueue(levelId) {
  try {
    localStorage.removeItem(storeKey(levelId))
  } catch {
    // Nothing to clear.
  }
}

// Top the queue up with new words until IN_PLAY are being learned.
function fill(queue, total) {
  const active = [...queue.active]
  let next = queue.next
  while (active.length < IN_PLAY && next < total) active.push({ i: next++, step: 'choice' })
  return { ...queue, next, active }
}

// The next card: the front of the queue, unless that's the word just asked.
function pickCard(queue) {
  const { active, last } = queue
  if (active.length === 0) return null
  return active[0].i === last && active.length > 1 ? active[1] : active[0]
}

// The queue after answering `card` ('right' | 'almost' | 'wrong').
function afterAnswer(queue, card, result, total) {
  const active = queue.active.filter((a) => a.i !== card.i)
  const at = Math.min(COMES_BACK_AFTER, active.length)
  if (result === 'right' && card.step === 'choice') {
    const gap = WRITE_AFTER_MIN + Math.floor(Math.random() * (WRITE_AFTER_MAX - WRITE_AFTER_MIN + 1))
    active.splice(Math.min(gap, active.length), 0, { i: card.i, step: 'written' })
  }
  if (result === 'almost') active.splice(at, 0, { i: card.i, step: 'written' })
  if (result === 'wrong') active.splice(at, 0, { i: card.i, step: 'choice' })
  return fill({ next: queue.next, active, last: card.i }, total)
}

function masteredCount(queue) {
  return queue.next - queue.active.length
}

// list: from makeWordList. levelId / levelName: e.g. 'maratha' / 'Maratha'. label: e.g. 'nouns'.
// onOpenLesson: shows a light bulb button when the level has a lesson.
export default function WordQuiz({ list, levelId, levelName, label, onProgress, onReset, onOpenLesson }) {
  const { words } = list
  const [queue, setQueue] = useState(() => loadQueue(words, levelId))
  const [card, setCard] = useState(() => pickCard(queue))
  const [turn, setTurn] = useState(0) // new key per card, so each card starts fresh
  const mastered = masteredCount(queue)

  useEffect(() => {
    onProgress(mastered)
  }, [mastered, onProgress])

  function answer(result) {
    const updated = afterAnswer(queue, card, result, words.length)
    saveQueue(updated, words, levelId)
    setQueue(updated)
  }

  function next() {
    setCard(pickCard(queue))
    setTurn((t) => t + 1)
  }

  function reset() {
    if (!window.confirm(`Start ${levelName} over? This forgets every word you have mastered.`)) return
    clearSavedQueue(levelId)
    onReset()
    const fresh = loadQueue(words, levelId)
    setQueue(fresh)
    setCard(pickCard(fresh))
    setTurn((t) => t + 1)
  }

  return (
    <section className="quiz" aria-label={`${levelName} quiz`}>
      <div className="quiz-bar">
        <p className="quiz-count">
          <strong>{mastered}</strong> of {words.length} mastered
        </p>
        <div className="quiz-bar-actions">
          {onOpenLesson && <LightBulbButton onClick={onOpenLesson} />}
          <button type="button" className="icon-button" aria-label="Reset progress" title="Reset progress" onClick={reset}>
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path
              d="M4 12a8 8 0 1 0 2.6-5.9M4 4v5h5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          </button>
        </div>
      </div>
      <div className="quiz-progress" aria-hidden="true">
        <div className="quiz-progress-fill" style={{ width: `${(mastered / words.length) * 100}%` }} />
      </div>

      {card == null ? (
        <div className="quiz-card quiz-done">
          <p className="quiz-done-title">
            All {words.length} {label} mastered.
          </p>
          <p className="level-passed">✓ Level passed</p>
        </div>
      ) : card.step === 'choice' ? (
        <ChoiceCard key={turn} list={list} i={card.i} onAnswer={answer} onNext={next} />
      ) : (
        <WrittenCard key={turn} list={list} i={card.i} onAnswer={answer} onNext={next} />
      )}
    </section>
  )
}

// Show the English meaning, pick the Sanskrit word from four look-alikes.
function ChoiceCard({ list, i, onAnswer, onNext }) {
  const { words } = list
  const [options] = useState(() => shuffle([i, ...list.lookAlikes(i)]))
  const [picked, setPicked] = useState(null)
  const right = picked === i

  function pick(j) {
    if (picked != null) return
    setPicked(j)
    onAnswer(j === i ? 'right' : 'wrong')
  }

  // Number keys 1-4 pick an option.
  useEffect(() => {
    if (picked != null) return
    function onKey(e) {
      if (document.querySelector('dialog[open]')) return // the lesson is open on top
      const n = Number(e.key)
      if (n >= 1 && n <= options.length && !e.metaKey && !e.ctrlKey && !e.altKey) pick(options[n - 1])
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  useAutoNext(picked != null && right, onNext)

  return (
    <div className="quiz-card">
      <p className="quiz-step">Choose the Sanskrit</p>
      <p className="quiz-prompt">{words[i].prompt}</p>

      <div className="quiz-options">
        {options.map((j, n) => {
          const state = picked == null ? '' : j === i ? ' is-right' : j === picked ? ' is-wrong' : ' is-faded'
          return (
            <button
              key={j}
              type="button"
              className={`quiz-option${state}`}
              lang="sa-Latn"
              disabled={picked != null}
              onClick={() => pick(j)}
            >
              <span className="quiz-option-key" aria-hidden="true">{n + 1}</span>
              {words[j].sanskrit}
            </button>
          )
        })}
      </div>

      {picked != null && (
        <Feedback
          tone={right ? 'right' : 'wrong'}
          heading={right ? 'Correct' : 'Not quite'}
          word={words[i]}
          onNext={onNext}
        />
      )}
    </div>
  )
}

// Show the English meaning, type the Sanskrit word in IAST.
function WrittenCard({ list, i, onAnswer, onNext }) {
  const { words } = list
  const [text, setText] = useState('')
  const [result, setResult] = useState(null) // { kind, typed, match }
  const input = useRef(null)

  function check(e) {
    e.preventDefault()
    if (result) return
    const typed = cleanTyped(text)
    if (!typed) return
    const accepted = [i, ...list.synonymsOf(i)]
    const exact = accepted.find((j) => words[j].sanskrit === typed)
    const close = accepted.find((j) => plain(words[j].sanskrit) === plain(typed))
    const kind = exact != null ? 'right' : close != null ? 'almost' : 'wrong'
    setResult({ kind, typed, match: exact ?? close })
    onAnswer(kind)
  }

  function giveUp() {
    if (result) return
    setResult({ kind: 'wrong', typed: '', match: null })
    onAnswer('wrong')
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

  const synonym = result && result.match != null && result.match !== i ? words[result.match] : null
  useAutoNext(result?.kind === 'right' && synonym == null, onNext)

  let heading = null
  let note = null
  if (result?.kind === 'right') {
    heading = 'Correct'
    if (synonym) note = <>You wrote <Word word={synonym} />, which also fits. This card's word:</>
  } else if (result?.kind === 'almost') {
    heading = 'Almost: check the diacritics'
    note = (
      <>
        You wrote <span lang="sa-Latn">{result.typed}</span>. You'll write this one again.
        {synonym && (
          <>
            {' '}It's close to <Word word={synonym} />, which also fits. This card's word:
          </>
        )}
      </>
    )
  } else if (result?.kind === 'wrong') {
    heading = 'Not quite'
    if (result.typed) note = <>You wrote <span lang="sa-Latn">{result.typed}</span>.</>
  }

  return (
    <div className="quiz-card">
      <p className="quiz-step">Write the Sanskrit</p>
      <p className="quiz-prompt">{words[i].prompt}</p>

      <form className="quiz-write" onSubmit={check}>
        <input
          ref={input}
          className={`quiz-input${result ? ` is-${result.kind}` : ''}`}
          lang="sa-Latn"
          aria-label="Sanskrit in IAST"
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
          {list.letters.map((letter) => (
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
            <button type="submit" className="ink-button" disabled={!cleanTyped(text)}>
              Check
            </button>
            <button type="button" className="quiz-skip" onClick={giveUp}>
              I don't know
            </button>
          </div>
        )}
      </form>

      {result && <Feedback tone={result.kind} heading={heading} note={note} word={words[i]} onNext={onNext} />}
    </div>
  )
}

// After an answer: the verdict, the word (with gender, for nouns), its full meaning, and Continue.
function Feedback({ tone, heading, note, word, onNext }) {
  return (
    <div className={`quiz-feedback is-${tone}`} role="status">
      <p className="quiz-verdict">{heading}</p>
      {note && <p className="quiz-note">{note}</p>}
      <p className="quiz-answer">
        <Word word={word} /> <span className="quiz-meaning">{word.english}</span>
      </p>
      {/* Focused so Enter moves on. */}
      <button type="button" className="ink-button" autoFocus onClick={onNext}>
        Continue
      </button>
    </div>
  )
}

function Word({ word }) {
  return (
    <span className="quiz-word">
      <span lang="sa-Latn">{word.sanskrit}</span>
      {word.gender && (
        <>
          {' '}
          <span className="quiz-gender">({GENDER_LABEL[word.gender]})</span>
        </>
      )}
    </span>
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
