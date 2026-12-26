import { useEffect, useRef, useState } from 'react'
import { DeclensionTable, cases, cellText, numbers } from './DeclensionLesson.jsx'
import LightBulbButton from './LightBulbButton.jsx'
import { shuffle } from './wordList.js'

// Rebuild one group's declension tables from a shuffled pile of forms (like Republic's chart game).
// Practice: if the group has more than one table, the first is filled in as an example, and a
// wrong form bounces back right away. Game: every table is empty, forms go anywhere, and one
// "Check" at the end must be perfect to pass.
// The same form can belong in more than one cell (rāmau is prathamā, dvitīyā and sambodhana
// dual), so a tile is right in any cell whose form matches its text.

function cellsOf(words) {
  return words.flatMap((word) =>
    word.rows.flatMap((row, r) =>
      row.map((form, c) => ({ id: `${word.id}:${r}:${c}`, text: cellText(form, r) })),
    ),
  )
}

export default function DeclensionGame({ mode, group, onPass, onOpenLesson, onQuit }) {
  const isGame = mode === 'game'
  const example = !isGame && group.words.length > 1 ? group.words[0] : null
  const tables = example ? group.words.slice(1) : group.words

  // Each cell's id doubles as the id of the tile that starts out belonging to it.
  const [cells] = useState(() => cellsOf(tables))
  const textOf = Object.fromEntries(cells.map((cell) => [cell.id, cell.text]))
  const [order, setOrder] = useState(() => shuffle(cells.map((cell) => cell.id)))
  const [placed, setPlaced] = useState({}) // cell -> tile in it
  const [selected, setSelected] = useState(null)
  const [flash, setFlash] = useState(null) // cell that just rejected a tile (practice)
  const [result, setResult] = useState(null) // game: null | 'passed' | Set of wrong cells
  const flashTimer = useRef(null)

  useEffect(() => () => clearTimeout(flashTimer.current), [])

  const cellOf = Object.fromEntries(Object.entries(placed).map(([cell, tile]) => [tile, cell]))
  const pile = order.filter((tile) => !cellOf[tile])
  const filled = Object.keys(placed).length
  const complete = filled === cells.length
  const locked = result !== null || (!isGame && complete)

  function place(tile, cell) {
    if (locked || placed[cell] === tile) return
    if (!isGame) {
      if (placed[cell]) return
      if (textOf[tile] !== textOf[cell]) {
        clearTimeout(flashTimer.current)
        setFlash(cell)
        flashTimer.current = setTimeout(() => setFlash(null), 600)
        return
      }
      setPlaced({ ...placed, [cell]: tile })
      setSelected(null)
      return
    }
    // Game: the tile leaves its old cell (if any), and whatever was in the target cell goes back to the pile.
    const next = { ...placed }
    if (cellOf[tile]) delete next[cellOf[tile]]
    next[cell] = tile
    setPlaced(next)
    setSelected(null)
  }

  function returnToPile(tile) {
    if (locked || !cellOf[tile]) return
    const next = { ...placed }
    delete next[cellOf[tile]]
    setPlaced(next)
    setSelected(null)
  }

  function clickCell(cell) {
    if (locked) return
    if (selected) place(selected, cell)
    else if (isGame && placed[cell]) returnToPile(placed[cell]) // tap a placed form to take it back
  }

  function check() {
    const wrong = new Set(cells.filter((cell) => textOf[placed[cell.id]] !== cell.text).map((cell) => cell.id))
    if (wrong.size === 0) {
      setResult('passed')
      onPass()
    } else {
      setResult(wrong)
    }
  }

  function restart() {
    setOrder(shuffle(cells.map((cell) => cell.id)))
    setPlaced({})
    setSelected(null)
    setResult(null)
  }

  const dragProps = (tile) => ({
    draggable: !locked,
    onDragStart: (e) => {
      e.dataTransfer.setData('text/plain', tile)
      e.dataTransfer.effectAllowed = 'move'
      setSelected(tile)
    },
    onDragEnd: () => setSelected(null),
  })

  const dropProps = (onTile) => ({
    onDragOver: (e) => {
      if (!locked) e.preventDefault()
    },
    onDrop: (e) => {
      e.preventDefault()
      const tile = e.dataTransfer.getData('text/plain')
      if (textOf[tile]) onTile(tile)
    },
  })

  let status
  if (result === 'passed') status = `Perfect! ${group.title} is rebuilt.`
  else if (result) status = `${result.size} of ${cells.length} forms are in the wrong place. The tables have to be perfect to pass.`
  else if (!isGame && complete) status = 'Tables complete!'
  else if (isGame && complete) status = 'Every cell is filled. Check when you’re ready: one mistake means starting over.'
  else status = `${filled} of ${cells.length} placed`

  const done = result === 'passed' || (!isGame && complete)

  return (
    <div className={`chart-game declension-game${isGame ? ' is-game' : ''}`}>
      <div className="chart-game-bar">
        <h2 className="chart-game-title">
          {isGame ? 'Game' : 'Practice'} <span className="declension-game-group">· {group.title}</span>
        </h2>
        <div className="chart-game-actions">
          {!isGame && <LightBulbButton onClick={onOpenLesson} />}
          <button
            type="button"
            className="icon-button"
            aria-label={done ? 'Back' : 'Quit'}
            title={done ? 'Back' : 'Quit'}
            onClick={onQuit}
          >
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>

      <div className="chart-board">
        {example && (
          <section className="declension-example">
            <p className="declension-example-label">Example</p>
            <DeclensionTable word={example} />
          </section>
        )}
        {tables.map((word) => (
          <section key={word.id}>
            <div className="declension-scroll">
              <table className="declension-table">
                <caption>{word.title}</caption>
                <thead>
                  <tr>
                    <td />
                    {numbers.map(([sanskrit, english]) => (
                      <th key={sanskrit} scope="col">
                        <span className="row-sanskrit">{sanskrit}</span>
                        <span className="row-english">{english}</span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {word.rows.map((row, r) => {
                    const [name, use] = cases[r]
                    return (
                      <tr key={name}>
                        <th scope="row">
                          <span className="row-sanskrit">{name}</span>
                          <span className="row-english">{use}</span>
                        </th>
                        {row.map((_, c) => {
                          const cell = `${word.id}:${r}:${c}`
                          const tile = placed[cell]
                          let state = ''
                          if (flash === cell) state = ' is-rejected'
                          else if (result instanceof Set) state = result.has(cell) ? ' is-wrong' : ' is-right'
                          return (
                            <td
                              key={c}
                              data-number={numbers[c][1]}
                              className={`chart-cell${tile ? ' is-filled' : ''}${state}`}
                              {...dropProps((t) => place(t, cell))}
                            >
                              <button
                                type="button"
                                className="chart-cell-button"
                                lang="sa-Latn"
                                aria-label={`${word.title}, ${name} ${numbers[c][0]}: ${tile ? textOf[tile] : 'empty'}`}
                                disabled={locked || (!isGame && Boolean(tile))}
                                onClick={() => clickCell(cell)}
                                {...(isGame && tile ? dragProps(tile) : {})}
                              >
                                {tile ? textOf[tile] : ''}
                              </button>
                            </td>
                          )
                        })}
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </section>
        ))}
      </div>

      <div className="chart-tray" {...dropProps(returnToPile)}>
        <p className="chart-status" aria-live="polite">{status}</p>

        {result === null && !(!isGame && complete) && (
          <div className="letter-pile" role="group" aria-label="Forms to place">
            {pile.map((tile) => (
              <button
                key={tile}
                type="button"
                className={`letter-tile form-tile${selected === tile ? ' is-selected' : ''}`}
                lang="sa-Latn"
                aria-pressed={selected === tile}
                onClick={() => setSelected(selected === tile ? null : tile)}
                {...dragProps(tile)}
              >
                {textOf[tile]}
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
