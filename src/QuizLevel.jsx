import { useCallback, useState } from 'react'
import { Link } from 'react-router-dom'
import Dialog from './Dialog.jsx'
import WordQuiz from './WordQuiz.jsx'
import { markPassed, resetLevel, setLevelPercent } from './progress.js'

// A vocabulary level page (see quizLevels.js). Mastering every word in its list passes the level.
export default function QuizLevel({ level }) {
  const { id, name, number, description, label, list, background, lesson } = level
  const total = list.words.length
  const [lessonOpen, setLessonOpen] = useState(Boolean(lesson))

  const saveProgress = useCallback(
    (mastered) => {
      setLevelPercent(id, (mastered / total) * 100)
      if (mastered === total) markPassed(id)
    },
    [id, total],
  )

  return (
    <div className={`language-page ${id}`} style={{ '--background': `url(${background})` }}>
      <Link to="/" className="back-link">← All levels</Link>

      <header className="title-banner">
        <h1 className="title">{name}</h1>
        <p className="subtitle">
          Level {number} · {description}
        </p>
      </header>

      <WordQuiz
        list={list}
        levelId={id}
        levelName={name}
        label={label}
        onProgress={saveProgress}
        onReset={() => resetLevel(id)}
        onOpenLesson={lesson ? () => setLessonOpen(true) : null}
      />

      {lesson && (
        <Dialog open={lessonOpen} onClose={() => setLessonOpen(false)} title={lesson.title}>
          <div className="lesson-text">{lesson.content}</div>
        </Dialog>
      )}
    </div>
  )
}
