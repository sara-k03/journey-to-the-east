import { Link } from 'react-router-dom'
import { levelPercent } from './progress.js'
import { quizLevels } from './quizLevels.jsx'
import background from '../images/india-cary-1806.jpg'

// Levels with a `path` are open; the rest say "Coming soon".
const levels = [
  { name: 'Republic', path: '/republic', description: 'Varṇamālā · The Alphabet' },
  ...quizLevels.map(({ id, name, description }) => ({ name, path: `/${id}`, description })),
  { name: 'Rashtrakuta', path: '/rashtrakuta', description: 'Śabdarūpāṇi · Declensions' },
  { name: 'Chalukya' },
  { name: 'Kamarupa' },
  { name: 'Gupta' },
  { name: 'Kushan' },
  { name: 'Maurya' },
  { name: 'Kuru' },
  { name: 'Sarasvati' },
]

export default function Home() {
  return (
    <div className="language-page parchment" style={{ '--background': `url(${background})` }}>

      <header className="title-banner">
        <h1 className="title">Journey to the East</h1>
      </header>

      <ol className="levels">
        {levels.map(({ name, path, description }, i) => {
          const percent = levelPercent(name.toLowerCase())
          return (
            <li key={name} className="level">
              <LevelCard path={path}>
                <span className="level-number">{i + 1}</span>
                <span className="level-text">
                  <span className="level-name">{name}</span>
                  <span className="level-status">{path ? description : 'Coming soon'}</span>
                </span>
              </LevelCard>
              <div
                className="progress"
                role="progressbar"
                aria-label={`${name} progress`}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={percent}
              >
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${percent}%` }} />
                </div>
                <span className="progress-value">{percent}%</span>
              </div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}

function LevelCard({ path, children }) {
  return path ? (
    <Link to={path} className="level-card">
      {children}
    </Link>
  ) : (
    <div className="level-card is-locked" aria-disabled="true">
      {children}
    </div>
  )
}
