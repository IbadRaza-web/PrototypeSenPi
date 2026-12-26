import { useState } from 'react'
import CourtroomScene from './components/CourtroomScene.jsx'
import PixelCharacter from './components/PixelCharacter.jsx'
import './App.css'

const characters = [
  { variant: 'comet', label: 'Comet placeholder' },
  { variant: 'oracle', label: 'Oracle placeholder' },
  { variant: 'visitor', label: 'Visitor placeholder' },
  { variant: 'pixel', label: 'Pixel placeholder' },
]

const stars = Array.from({ length: 48 }, (_, index) => ({
  id: index,
  left: `${(index * 47 + 11) % 100}%`,
  top: `${(index * 31 + 7) % 76}%`,
  delay: `${(index % 9) * -0.43}s`,
  size: index % 7 === 0 ? 'star-large' : index % 3 === 0 ? 'star-medium' : '',
}))

function App() {
  const [started, setStarted] = useState(false)

  if (started) {
    return <CourtroomScene onMainMenu={() => setStarted(false)} />
  }

  return (
    <main className="game-shell relative isolate min-h-screen overflow-hidden">
      <div className="space-glow" aria-hidden="true" />
      <div className="starfield" aria-hidden="true">
        {stars.map((star) => (
          <span
            className={`star ${star.size}`}
            key={star.id}
            style={{
              '--star-left': star.left,
              '--star-top': star.top,
              '--twinkle-delay': star.delay,
            }}
          />
        ))}
      </div>

      <div className="planet" aria-hidden="true">
        <span className="planet-ring" />
        <span className="planet-crater crater-one" />
        <span className="planet-crater crater-two" />
        <span className="planet-crater crater-three" />
      </div>
      <div className="distant-moon" aria-hidden="true" />

      <div className="screen-frame" aria-hidden="true" />

      <header className="top-bar">
        <div className="mini-mark">
          <span className="mini-mark-icon">✦</span>
          <span>INDEPENDENT GAME PROTOTYPE</span>
        </div>
        <div className="signal">
          <span className="signal-dot" />
          <span>SIGNAL FOUND</span>
        </div>
      </header>

      <section className="title-scene" aria-labelledby="game-title">
        <div className="title-content">
          <p className="eyebrow">
            <span className="eyebrow-line" />
            PIXEL-ART GAME PROTOTYPE
            <span className="eyebrow-line" />
          </p>

          <h1 className="game-title" id="game-title">
            <span className="title-universe">UNIVERSE</span>
            <span className="title-versus">
              <span className="versus-line" />
              <span>VS</span>
              <span className="versus-line" />
            </span>
            <span className="title-earth">EARTH</span>
          </h1>

          <div className="subtitle-wrap">
            <span className="subtitle-star">✦</span>
            <p className="subtitle">THE COSMIC TRIBUNAL</p>
            <span className="subtitle-star">✦</span>
          </div>

          <p className="intro-copy">
            An original game title screen.
          </p>

          <button
            className="start-button"
            onClick={() => setStarted(true)}
            type="button"
          >
            <span className="button-caret" aria-hidden="true">
              ▶
            </span>
            <span>{started ? 'PROTOTYPE READY' : 'START'}</span>
            <span className="button-caret button-caret-right" aria-hidden="true">
              ◀
            </span>
          </button>
          <p className={`start-note${started ? ' is-visible' : ''}`} role="status">
            {started ? 'Prototype — gameplay coming soon.' : 'PRESS TO BEGIN'}
          </p>
        </div>
      </section>

      <div className="orbit-dash orbit-dash-one" aria-hidden="true" />
      <div className="orbit-dash orbit-dash-two" aria-hidden="true" />

      <section className="character-stage" aria-label="Pixel character placeholders">
        <div className="stage-horizon" aria-hidden="true" />
        <div className="stage-lights" aria-hidden="true" />
        <div className="character-row">
          {characters.map((character, index) => (
            <PixelCharacter
              key={character.variant}
              label={character.label}
              style={{ '--idle-delay': `${index * -0.37}s` }}
              variant={character.variant}
            />
          ))}
        </div>
      </section>

      <footer className="bottom-bar">
        <p className="build-label">
          <span className="build-square" />
          DEMO BUILD <span className="build-divider">/</span> 01
        </p>
        <p className="coin-prompt">
          <span className="coin-star">✦</span>
          GAMEPLAY COMING SOON
          <span className="coin-star">✦</span>
        </p>
        <p className="copyright">© COSMIC TRIBUNAL</p>
      </footer>
    </main>
  )
}

export default App
