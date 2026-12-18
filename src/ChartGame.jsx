import { useEffect, useRef, useState } from 'react'
import { sections } from './AlphabetLesson.jsx'
import LightBulbButton from './LightBulbButton.jsx'

// Every letter is unique, so each letter is also the id of the one cell it belongs in.
const allLetters = sections.flatMap(({ rows }) => rows.flatMap(([, , letters]) => letters))

function shuffle(list) {
  const copy = [...list]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

// Rebuild the alphabet chart from a shuffled pile of letters.
// Practice: a wrong letter bounces back right away. Game: letters go anywhere, and one
// "Check" at the end must be perfect to pass.
export default function ChartGame({ mode, onPass, onOpenLesson, onQuit }) {
  const isGame = mode === 'game'
  const [order, setOrder] = useState(() => shuffle(allLetters))
  const [placed, setPlaced] = useState({}) // cell -> letter in it
  const [selected, setSelected] = useState(null)
  const [flash, setFlash] = useState(null) // cell that just rejected a letter (practice)
  const [result, setResult] = useState(null) // game: null | 'passed' | Set of wrong cells
  const flashTimer = useRef(null)

  useEffect(() => () => clearTimeout(flashTimer.current), [])

  const cellOf = Object.fromEntries(Object.entries(placed).map(([cell, letter]) => [letter, cell]))
  const pile = order.filter((letter) => !cellOf[letter])
  const filled = Object.keys(placed).length
  const complete = filled === allLetters.length
  const locked = result !== null || (!isGame && complete)

  function place(letter, cell) {
    if (locked || placed[cell] === letter) return
    if (!isGame) {
      if (letter !== cell) {
        clearTimeout(flashTimer.current)
        setFlash(cell)
        flashTimer.current = setTimeout(() => setFlash(null), 600)
        return
      }
      setPlaced({ ...placed, [cell]: letter })
      setSelected(null)
      return
    }
    // Game: the letter leaves its old cell (if any), and whatever was in the target cell goes back to the pile.
    const next = { ...placed }
    if (cellOf[letter]) delete next[cellOf[letter]]
    next[cell] = letter
    setPlaced(next)
    setSelected(null)
  }

  function returnToPile(letter) {
    if (locked || !cellOf[letter]) return
    const next = { ...placed }
    delete next[cellOf[letter]]
    setPlaced(next)
    setSelected(null)
  }

  function clickCell(cell) {
    if (locked) return
    if (selected) place(selected, cell)
    else if (isGame && placed[cell]) returnToPile(placed[cell]) // tap a placed letter to take it back
  }

  function check() {
    const wrong = new Set(allLetters.filter((cell) => placed[cell] !== cell))
    if (wrong.size === 0) {
      setResult('passed')
      onPass()
    } else {
      setResult(wrong)
    }
  }

  function restart() {
    setOrder(shuffle(allLetters))
    setPlaced({})
    setSelected(null)
    setResult(null)
  }

  const dragProps = (letter) => ({
    draggable: !locked,
    onDragStart: (e) => {
      e.dataTransfer.setData('text/plain', letter)
      e.dataTransfer.effectAllowed = 'move'
      setSelected(letter)
    },
    onDragEnd: () => setSelected(null),
  })

  const dropProps = (onLetter) => ({
    onDragOver: (e) => {
      if (!locked) e.preventDefault()
    },
    onDrop: (e) => {
      e.preventDefault()
      const letter = e.dataTransfer.getData('text/plain')
      if (allLetters.includes(letter)) onLetter(letter)
    },
  })

  let status
  if (result === 'passed') status = 'Perfect! You passed the level.'
  else if (result) status = `${result.size} of ${allLetters.length} letters are in the wrong place. The chart has to be perfect to pass.`
  else if (!isGame && complete) status = 'Chart complete!'
  else if (isGame && complete) status = 'Every cell is filled. Check when you’re ready: one mistake means starting over.'
  else status = `${filled} of ${allLetters.length} placed`

  return (
    <div className={`chart-game${isGame ? ' is-game' : ''}`}>
      <div className="chart-game-bar">
        <h2 className="chart-game-title">{isGame ? 'Game' : 'Practice'}</h2>
        <div className="chart-game-actions">
          {!isGame && <LightBulbButton onClick={onOpenLesson} />}
          <button
            type="button"
            className="icon-button"
            aria-label={result === 'passed' || (!isGame && complete) ? 'Back' : 'Quit'}
            title={result === 'passed' || (!isGame && complete) ? 'Back' : 'Quit'}
            onClick={onQuit}
          >
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>

      <div className="chart-board">
        {sections.map(({ title, rows }) => (
          <section key={title}>
            <h3>{title}</h3>
            <div className="letter-table-scroll">
              <table className="letter-table">
                <tbody>
                  {rows.map(([sanskrit, english, letters]) => (
                    <tr key={sanskrit}>
                      <th scope="row">
                        <span className="row-sanskrit">{sanskrit}</span>
                        <span className="row-english">{english}</span>
                      </th>
                      {letters.map((cell, i) => {
                        const letter = placed[cell]
                        let state = ''
                        if (flash === cell) state = ' is-rejected'
                        else if (result instanceof Set) state = result.has(cell) ? ' is-wrong' : ' is-right'
                        return (
                          <td key={cell} className={`chart-cell${letter ? ' is-filled' : ''}${state}`} {...dropProps((l) => place(l, cell))}>
                            <button
                              type="button"
                              className="chart-cell-button"
                              aria-label={`${sanskrit}, position ${i + 1}: ${letter ?? 'empty'}`}
                              disabled={locked || (!isGame && Boolean(letter))}
                              onClick={() => clickCell(cell)}
                              {...(isGame && letter ? dragProps(letter) : {})}
                            >
                              {letter ?? ''}
                            </button>
                          </td>
                        )
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ))}
      </div>

      <div className="chart-tray" {...dropProps(returnToPile)}>
        <p className="chart-status" aria-live="polite">{status}</p>

        {result === null && !(!isGame && complete) && (
          <div className="letter-pile" role="group" aria-label="Letters to place">
            {pile.map((letter) => (
              <button
                key={letter}
                type="button"
                className={`letter-tile${selected === letter ? ' is-selected' : ''}`}
                aria-pressed={selected === letter}
                onClick={() => setSelected(selected === letter ? null : letter)}
                {...dragProps(letter)}
              >
                {letter}
              </button>
            ))}
            {isGame && complete && (
              <button type="button" className="ink-button" onClick={check}>
                Check
              </button>
            )}
          </div>
        )}

        {(result instanceof Set || (!isGame && complete)) && (
          <div className="chart-tray-actions">
            <button type="button" className="ink-button" onClick={restart}>
              {isGame ? 'Start over' : 'Practice again'}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
