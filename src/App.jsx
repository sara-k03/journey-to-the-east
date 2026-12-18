import { HashRouter, Route, Routes } from 'react-router-dom'
import Home from './Home.jsx'
import Sanskrit from './Sanskrit.jsx'
import Republic from './Republic.jsx'

// HashRouter keeps deep links working on GitHub Pages, which has no SPA fallback.
export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sanskrit" element={<Sanskrit />} />
        <Route path="/sanskrit/republic" element={<Republic />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </HashRouter>
  )
}
