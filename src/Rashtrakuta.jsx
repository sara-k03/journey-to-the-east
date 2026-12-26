import { useCallback, useState } from 'react'
import { Link } from 'react-router-dom'
import DeclensionGame from './DeclensionGame.jsx'
import DeclensionLesson, { allGroupIds, tableGroups } from './DeclensionLesson.jsx'
import Dialog from './Dialog.jsx'
import LightBulbButton from './LightBulbButton.jsx'
import SentenceQuiz, { ROUND } from './SentenceQuiz.jsx'
import { hasPassed, markPassed, setLevelPercent } from './progress.js'
// The Kailasa temple at Ellora (Cave 16), carved under the Rashtrakuta king Krishna I.
import background from '../images/kailasa-overlook.jpg'

// Level 5: the declensions lesson (opens on arrival), then rebuilding the tables one group at a
// time in Practice or Game, then Sentences. Passing needs every group rebuilt in Game and a
// perfect round of Sentences.

// Saved under `jtte-rashtrakuta` as { groups: [ids passed in Game], sentences: true once perfect,
// best: the best Sentences score so far }.
const STORE = 'jtte-rashtrakuta'
const GROUPS_SHARE = 80 // percent of the progress bar for the Game groups; Sentences is the rest

function loadSaved() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORE))
    return {
      groups: Array.isArray(saved?.groups) ? saved.groups.filter((id) => allGroupIds.includes(id)) : [],
      sentences: saved?.sentences === true,
      best: Number.isInteger(saved?.best) ? Math.min(Math.max(saved.best, 0), ROUND) : saved?.sentences === true ? ROUND : 0,
    }
  } catch {
    return { groups: [], sentences: false, best: 0 }
  }
}

function save(saved) {
  try {
    localStorage.setItem(STORE, JSON.stringify(saved))
  } catch {
    // Storage unavailable: progress lasts until the page is closed.
  }
  const percent = (saved.groups.length / allGroupIds.length) * GROUPS_SHARE + (saved.sentences ? 100 - GROUPS_SHARE : 0)
  setLevelPercent('rashtrakuta', percent)
  if (saved.groups.length === allGroupIds.length && saved.sentences) markPassed('rashtrakuta')
}

const findGroup = (id) => tableGroups.flatMap((gender) => gender.groups).find((group) => group.id === id)

export default function Rashtrakuta() {
  const [lessonOpen, setLessonOpen] = useState(true)
  // 'menu' | 'practice' | 'game' (choosing a group) | 'playing' (rebuilding one) | 'sentences'
  const [view, setView] = useState('menu')
  const [mode, setMode] = useState('practice')
  const [groupId, setGroupId] = useState(null)
  const [saved, setSaved] = useState(loadSaved)
  const passed = hasPassed('rashtrakuta') || (saved.groups.length === allGroupIds.length && saved.sentences)

  function update(change) {
    setSaved((current) => {
      const next = change(current)
      save(next)
      return next
    })
  }

  function passGroup() {
    update((s) => (s.groups.includes(groupId) ? s : { ...s, groups: [...s.groups, groupId] }))
  }

  const finishSentences = useCallback(
    (score) =>
      update((s) => ({ ...s, best: Math.max(s.best, score), sentences: s.sentences || score === ROUND })),
    [],
  )

  function choose(chosenMode) {
    setMode(chosenMode)
    setView(chosenMode)
  }

  function play(id) {
    setGroupId(id)
    setView('playing')
  }

  // No lesson during Game or Sentences: those are the parts that count towards passing.
  const lessonAllowed = view === 'menu' || ((view === 'practice' || view === 'playing') && mode === 'practice')

  return (
    <div className="language-page rashtrakuta" style={{ '--background': `url(${background})` }}>
      <Link to="/" className="back-link">← All levels</Link>

      <header className="title-banner">
        <h1 className="title">Rashtrakuta</h1>
        <p className="subtitle">Level 5 · Śabdarūpāṇi · Declensions</p>
      </header>

      {view === 'menu' && (
        <div className="level-panel">
          {passed && <p className="level-passed">✓ Passed</p>}
          <div className="level-panel-buttons">
            <button type="button" className="ink-button" onClick={() => choose('practice')}>
              Practice
            </button>
            <button type="button" className="ink-button" onClick={() => choose('game')}>
              Game
            </button>
            <button type="button" className="ink-button" onClick={() => setView('sentences')}>
              Sentences
            </button>
          </div>
          <p className="level-panel-note">
            Rebuild the tables in Game mode (you can practice in Practice mode). After you're able to rebuild the
            tables, try Sentences (you need 25/25 to complete the level).
          </p>
          <p className="level-panel-note rashtrakuta-tally">
            {saved.groups.length}/{allGroupIds.length} (Game) · {saved.best}/{ROUND} (Sentences)
          </p>
          <LightBulbButton onClick={() => setLessonOpen(true)} />
        </div>
      )}

      {(view === 'practice' || view === 'game') && (
        <GroupPicker
          mode={view}
          passedGroups={saved.groups}
          onPick={play}
          onOpenLesson={view === 'practice' ? () => setLessonOpen(true) : null}
          onBack={() => setView('menu')}
        />
      )}

      {view === 'playing' && (
        <DeclensionGame
          key={`${mode}-${groupId}`}
          mode={mode}
          group={findGroup(groupId)}
          onPass={passGroup}
          onOpenLesson={() => setLessonOpen(true)}
          onQuit={() => setView(mode)}
        />
      )}

      {view === 'sentences' && <SentenceQuiz onFinish={finishSentences} onQuit={() => setView('menu')} />}

      <Dialog open={lessonOpen && lessonAllowed} onClose={() => setLessonOpen(false)} title="Śabdarūpāṇi · Declensions">
        <DeclensionLesson />
      </Dialog>
    </div>
  )
}

// Choose which group of tables to rebuild. In Game, groups already rebuilt are ticked.
function GroupPicker({ mode, passedGroups, onPick, onOpenLesson, onBack }) {
  const isGame = mode === 'game'
  return (
    <div className="chart-game group-picker">
      <div className="chart-game-bar">
        <h2 className="chart-game-title">{isGame ? 'Game' : 'Practice'} · Choose a group</h2>
        <div className="chart-game-actions">
          {onOpenLesson && <LightBulbButton onClick={onOpenLesson} />}
          <button type="button" className="icon-button" aria-label="Back" title="Back" onClick={onBack}>
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>
      <div className="group-picker-body">
        <p className="group-picker-note">
          {isGame
            ? 'Every table starts empty. Rebuild each group perfectly to pass it.'
            : 'Where a group has more than one table, the first is filled in as an example.'}
        </p>
        {tableGroups.map((gender) => (
          <div key={gender.id} className="group-picker-row">
            <p className="group-picker-gender">
              <span className="row-sanskrit">{gender.sanskrit}</span>
              <span className="row-english">{gender.english}</span>
            </p>
            <div className="word-chips">
              {gender.groups.map((group) => {
                const done = isGame && passedGroups.includes(group.id)
                return (
                  <button
                    key={group.id}
                    type="button"
                    className={`word-chip${done ? ' is-done' : ''}`}
                    lang="sa-Latn"
                    title={group.title}
                    onClick={() => onPick(group.id)}
                  >
                    {done && <span aria-label="passed">✓ </span>}
                    {group.label}
                  </button>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
