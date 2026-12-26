import { HashRouter, Route, Routes } from 'react-router-dom'
import Home from './Home.jsx'
import QuizLevel from './QuizLevel.jsx'
import Rashtrakuta from './Rashtrakuta.jsx'
import Republic from './Republic.jsx'
import { quizLevels } from './quizLevels.jsx'

// HashRouter keeps deep links working on GitHub Pages, which has no SPA fallback.
export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/republic" element={<Republic />} />
        <Route path="/rashtrakuta" element={<Rashtrakuta />} />
        {quizLevels.map((level) => (
          // key on the route element too, so moving between levels starts a fresh quiz
          <Route key={level.id} path={`/${level.id}`} element={<QuizLevel key={level.id} level={level} />} />
        ))}
        <Route path="*" element={<Home />} />
      </Routes>
    </HashRouter>
  )
}
