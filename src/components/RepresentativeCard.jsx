import RepresentativeSprite from './RepresentativeSprite.jsx'

function PlaceholderStat({ label, value, tone }) {
  return (
    <div className="placeholder-stat">
      <div className="placeholder-stat-heading">
        <span>{label}</span>
        <span className="stat-meta">
          <span className="fictional-tag">FICTIONAL</span>
          <span className="stat-value">{String(value).padStart(2, '0')}</span>
        </span>
      </div>
      <div
        aria-label={`${label} fictional placeholder rating: ${value} out of 100`}
        aria-valuemax="100"
        aria-valuemin="0"
        aria-valuenow={value}
        className={`stat-meter ${tone}`}
        role="meter"
      >
        <span style={{ '--stat-fill': `${value}%` }} />
      </div>
      <span className="stat-caption">EDITABLE PLACEHOLDER</span>
    </div>
  )
}

function RepresentativeCard({ character, isSelected, onToggle, selectionLocked }) {
  return (
    <button
      aria-pressed={isSelected}
      className={`representative-card${isSelected ? ' is-selected' : ''}`}
      disabled={selectionLocked && !isSelected}
      onClick={onToggle}
      type="button"
    >
      <span aria-hidden="true" className="card-corner corner-top-left" />
      <span aria-hidden="true" className="card-corner corner-top-right" />
      <span aria-hidden="true" className="card-corner corner-bottom-left" />
      <span aria-hidden="true" className="card-corner corner-bottom-right" />
      <span className="card-number">REP. {character.number}</span>
      <span aria-hidden="true" className="card-selection-mark">
        {isSelected ? '✓ SELECTED' : '＋ SELECT'}
      </span>

      <span className={`portrait-backdrop portrait-${character.id}`}>
        <span aria-hidden="true" className="portrait-orbit" />
        <span aria-hidden="true" className="portrait-glint glint-one" />
        <span aria-hidden="true" className="portrait-glint glint-two" />
        <RepresentativeSprite variant={character.id} />
      </span>

      <span className="representative-name">{character.name}</span>
      <span className="representative-role">{character.role}</span>
      <span aria-hidden="true" className="card-divider" />

      <span className="card-stats">
        <PlaceholderStat label="STRENGTHS" tone="strength-meter" value={character.strength} />
        <PlaceholderStat label="WEAKNESSES" tone="weakness-meter" value={character.weakness} />
      </span>
    </button>
  )
}

export default RepresentativeCard
