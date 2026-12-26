import { useState } from 'react'
import { Link } from 'react-router-dom'
import AlphabetLesson from './AlphabetLesson.jsx'
import ChartGame from './ChartGame.jsx'
import Dialog from './Dialog.jsx'
import LightBulbButton from './LightBulbButton.jsx'
import { hasPassed, markPassed } from './progress.js'
import background from '../images/marine-drive-night.jpg'

// Level 1: the alphabet lesson (opens on arrival), then rebuilding the chart in practice or game mode.
export default function Republic() {
  const [lessonOpen, setLessonOpen] = useState(true)
  const [view, setView] = useState('menu') // 'menu' | 'practice' | 'game'
  const [passed, setPassed] = useState(() => hasPassed('republic'))

  function pass() {
    markPassed('republic')
    setPassed(true)
  }

  return (
    <div className="language-page republic" style={{ '--background': `url(${background})` }}>
      <Link to="/" className="back-link">← All levels</Link>

      <header className="title-banner">
        <h1 className="title">Republic</h1>
        <p className="subtitle">Level 1 · Varṇamālā · The Alphabet</p>
      </header>

      {view === 'menu' ? (
        <div className="level-panel">
          {passed && <p className="level-passed">✓ Passed</p>}
          <div className="level-panel-buttons">
            <button type="button" className="ink-button" onClick={() => setView('practice')}>
              Practice
            </button>
            <button type="button" className="ink-button" onClick={() => setView('game')}>
              Game
            </button>
          </div>
          <p className="level-panel-note">Sort the letters into their respective categories. Use practice mode to learn and use game mode to finish the level.</p>
          <LightBulbButton onClick={() => setLessonOpen(true)} />
        </div>
      ) : (
        <ChartGame
          key={view}
          mode={view}
          onPass={pass}
          onOpenLesson={() => setLessonOpen(true)}
          onQuit={() => setView('menu')}
        />
      )}

      <Dialog open={lessonOpen && view !== 'game'} onClose={() => setLessonOpen(false)} title="Varṇamālā · The Alphabet">
        <AlphabetLesson />
      </Dialog>
    </div>
  )
}
