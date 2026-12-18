import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import mapImage from '../images/asia-cary-1806.jpg'

// Pin positions as fractions of the map image's width (x) and height (y).
// A pin with a `path` opens that page; the others show a "Coming soon" card.
const pins = [
  { id: 'sanskrit', name: 'Sanskrit', x: 0.267, y: 0.616, path: '/sanskrit' }, // India
  { id: 'mandarin', name: 'Mandarin', x: 0.451, y: 0.56 }, // China
]

export default function Home() {
  // The pin whose card is open from a tap or click. Hovering a pin also shows its card.
  const [openPin, setOpenPin] = useState(null)

  useEffect(() => {
    if (!openPin) return
    const close = (e) => {
      if (e.type === 'keydown' ? e.key === 'Escape' : !e.target.closest('.pin')) setOpenPin(null)
    }
    document.addEventListener('pointerdown', close)
    document.addEventListener('keydown', close)
    return () => {
      document.removeEventListener('pointerdown', close)
      document.removeEventListener('keydown', close)
    }
  }, [openPin])

  return (
    <div className="home">
      <div className="map">
        <img className="map-image" src={mapImage} alt="John Cary's 1806 map of Asia" />
        {pins.map((pin) => {
          const isOpen = openPin === pin.id
          return (
            <div
              key={pin.id}
              className={`pin${isOpen ? ' is-open' : ''}`}
              style={{ left: `${pin.x * 100}%`, top: `${pin.y * 100}%` }}
            >
              {pin.path ? (
                <Link to={pin.path} className="pin-button" aria-label={pin.name} />
              ) : (
                <button
                  type="button"
                  className="pin-button"
                  aria-label={pin.name}
                  aria-expanded={isOpen}
                  aria-describedby={`${pin.id}-card`}
                  onClick={() => setOpenPin(isOpen ? null : pin.id)}
                />
              )}
              <div id={`${pin.id}-card`} className="pin-card" role="tooltip">
                <span className="pin-name">{pin.name}</span>
                {!pin.path && <span className="pin-status">Coming soon</span>}
              </div>
            </div>
          )
        })}
      </div>

      <header className="title-banner">
        <h1 className="title">Journey to the East</h1>
      </header>
    </div>
  )
}
