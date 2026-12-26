import { useState } from 'react'
import RepresentativeCard from './RepresentativeCard.jsx'
import RepresentativeSprite from './RepresentativeSprite.jsx'
import './CourtroomScene.css'

const representatives = [
  { id: 'justin', number: '01', name: 'Justin Bieber', role: 'EARTH DELEGATE', strength: 82, weakness: 34 },
  { id: 'ronaldo', number: '02', name: 'Cristiano Ronaldo', role: 'EARTH DELEGATE', strength: 91, weakness: 28 },
  { id: 'messi', number: '03', name: 'Lionel Messi', role: 'EARTH DELEGATE', strength: 88, weakness: 32 },
  { id: 'rihanna', number: '04', name: 'Rihanna', role: 'EARTH DELEGATE', strength: 86, weakness: 31 },
  { id: 'trump', number: '05', name: 'Donald Trump', role: 'EARTH DELEGATE', strength: 78, weakness: 42 },
]

const courtroomStars = Array.from({ length: 64 }, (_, index) => ({
  id: index,
  left: `${(index * 43 + 13) % 100}%`,
  top: `${(index * 29 + 9) % 88}%`,
  delay: `${(index % 11) * -0.37}s`,
  size: index % 9 === 0 ? 'court-star-bright' : index % 4 === 0 ? 'court-star-medium' : '',
}))

function AlertIcon() {
  return (
    <svg aria-hidden="true" className="alert-pixel-icon" shapeRendering="crispEdges" viewBox="0 0 32 32">
      <path d="M13 3h6v4h4v5h4v6h-4v5h-4v6h-6v-6H9v-5H5v-6h4V7h4z" fill="#ff666c" />
      <rect x="14" y="9" width="4" height="10" fill="#fff0cb" />
      <rect x="14" y="22" width="4" height="4" fill="#fff0cb" />
    </svg>
  )
}

function CourtroomBackdrop() {
  return (
    <div aria-hidden="true" className="courtroom-backdrop">
      <div className="court-nebula" />
      <div className="court-starfield">
        {courtroomStars.map((star) => (
          <span
            className={`court-star ${star.size}`}
            key={star.id}
            style={{
              '--court-star-left': star.left,
              '--court-star-top': star.top,
              '--court-twinkle-delay': star.delay,
            }}
          />
        ))}
      </div>
      <div className="court-planet court-planet-left">
        <span />
      </div>
      <div className="court-planet court-planet-right">
        <span />
      </div>
      <div className="court-orbit court-orbit-one" />
      <div className="court-orbit court-orbit-two" />
      <div className="courtroom-architecture">
        <span className="architecture-pillar pillar-left" />
        <span className="architecture-pillar pillar-right" />
        <span className="architecture-arch" />
        <span className="architecture-floor" />
      </div>
    </div>
  )
}

function MainMenu({ onMainMenu }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="main-menu">
      <button
        aria-expanded={isOpen}
        aria-haspopup="true"
        className="menu-trigger"
        onClick={() => setIsOpen((open) => !open)}
        type="button"
      >
        <span aria-hidden="true" className="menu-pixel-icon">
          <span />
          <span />
          <span />
        </span>
        MAIN MENU
        <span aria-hidden="true" className={`menu-chevron${isOpen ? ' is-open' : ''}`}>
          ▾
        </span>
      </button>
      {isOpen && (
        <div className="menu-dropdown" role="menu">
          <button
            className="menu-option"
            onClick={onMainMenu}
            role="menuitem"
            type="button"
          >
            <span aria-hidden="true">◂</span> TITLE SCREEN
          </button>
          <span className="menu-dropdown-divider" />
          <button
            aria-disabled="true"
            className="menu-option is-unavailable"
            onClick={() => setIsOpen(false)}
            role="menuitem"
            type="button"
          >
            <span aria-hidden="true">◇</span> OPTIONS <small>SOON</small>
          </button>
        </div>
      )}
    </div>
  )
}

function CourtroomHeader({ onMainMenu }) {
  return (
    <header className="court-header">
      <MainMenu onMainMenu={onMainMenu} />
      <div className="court-game-mark">
        <p className="court-title">
          UNIVERSE <span>VS</span> EARTH
        </p>
        <p className="court-subtitle">THE COSMIC TRIBUNAL</p>
      </div>
      <div className="account-controls" aria-label="Account controls">
        <button className="account-button login-button" type="button">
          LOG IN
        </button>
        <button className="account-button signup-button" type="button">
          SIGN UP
        </button>
      </div>
    </header>
  )
}

function SelectionHeading({ selectedCount }) {
  return (
    <div className="selection-heading">
      <div className="selection-kicker">
        <span />
        EARTH'S DEFENSE
        <span />
      </div>
      <h1>SELECT TWO REPRESENTATIVES TO DEFEND EARTH</h1>
      <p>Choose your pair for the tribunal.</p>
      <div className="selection-progress" aria-label={`${selectedCount} of 2 representatives selected`}>
        <span className={selectedCount >= 1 ? 'is-filled' : ''} />
        <span className={selectedCount >= 2 ? 'is-filled' : ''} />
        <strong>{String(selectedCount).padStart(2, '0')}</strong>
        <span className="progress-separator">/</span>
        <span className="progress-total">02</span>
        <span className="progress-caption">SELECTED</span>
      </div>
    </div>
  )
}

function EmergencyAlert() {
  return (
    <aside aria-label="Urgent cosmic notice" className="emergency-alert">
      <div className="alert-topline">
        <span className="alert-live-dot" />
        <span className="alert-live-label">LIVE BROADCAST</span>
        <span className="alert-frequency">FREQ. 88.8</span>
      </div>
      <div className="alert-message">
        <AlertIcon />
        <div>
          <p className="alert-title">URGENT COSMIC NOTICE</p>
          <p className="alert-copy">EARTH HAS BEEN SUED BY THE UNIVERSE.</p>
        </div>
      </div>
      <div className="alert-signal" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
      </div>
    </aside>
  )
}

function AvaGuide({ selectedCount }) {
  return (
    <aside aria-label="Ava, your guide" className="ava-guide">
      <div className="ava-dialogue">
        <div className="dialogue-heading">
          <span className="dialogue-speaker">AVA</span>
          <span className="dialogue-transmission">GUIDANCE CHANNEL</span>
        </div>
        <p className="dialogue-copy">
          Dialogue placeholder — select two representatives to defend Earth.
        </p>
        <div className="dialogue-progress">
          <span className={selectedCount > 0 ? 'is-lit' : ''} />
          <span className={selectedCount > 1 ? 'is-lit' : ''} />
          <span>{selectedCount}/2 CHOSEN</span>
        </div>
      </div>
      <div className="ava-sprite-wrap">
        <span className="ava-sprite-glow" aria-hidden="true" />
        <RepresentativeSprite variant="ava" />
        <span className="ava-nameplate">AVA</span>
      </div>
    </aside>
  )
}

function CourtroomScene({ onMainMenu }) {
  const [selectedIds, setSelectedIds] = useState([])

  function toggleRepresentative(id) {
    setSelectedIds((current) => {
      if (current.includes(id)) {
        return current.filter((selectedId) => selectedId !== id)
      }

      if (current.length < 2) {
        return [...current, id]
      }

      return current
    })
  }

  return (
    <main className="courtroom-scene">
      <CourtroomBackdrop />
      <div aria-hidden="true" className="courtroom-screen-frame" />

      <div className="courtroom-layout">
        <CourtroomHeader onMainMenu={onMainMenu} />
        <SelectionHeading selectedCount={selectedIds.length} />

        <section aria-label="Choose Earth representatives" className="representative-roster">
          <div className="roster-grid">
            {representatives.map((character) => (
              <RepresentativeCard
                character={character}
                isSelected={selectedIds.includes(character.id)}
                key={character.id}
                onToggle={() => toggleRepresentative(character.id)}
                selectionLocked={selectedIds.length === 2}
              />
            ))}
          </div>
        </section>

        <footer className="courtroom-dock">
          <EmergencyAlert />
          <p className="placeholder-disclaimer">
            GAMEPLAY STATS ARE FICTIONAL PLACEHOLDERS
          </p>
          <AvaGuide selectedCount={selectedIds.length} />
        </footer>
      </div>
    </main>
  )
}

export default CourtroomScene
