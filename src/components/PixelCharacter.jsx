const characterParts = {
  comet: {
    shadow: '#15264d',
    body: '#50d9c2',
    bodyShade: '#279a99',
    head: '#72f0dc',
    headShade: '#36b8ae',
    accent: '#ffe28a',
    face: '#18284a',
    extra: (
      <>
        <rect x="44" y="12" width="8" height="8" fill="#ffe28a" />
        <rect x="44" y="4" width="8" height="8" fill="#ff9f76" />
        <rect x="24" y="45" width="8" height="8" fill="#e9fff7" />
        <rect x="68" y="45" width="8" height="8" fill="#e9fff7" />
        <rect x="32" y="57" width="8" height="8" fill="#fff" />
        <rect x="60" y="57" width="8" height="8" fill="#fff" />
        <rect x="39" y="65" width="22" height="5" fill="#279a99" />
      </>
    ),
  },
  oracle: {
    shadow: '#282050',
    body: '#a78bfa',
    bodyShade: '#7059c7',
    head: '#d2bbff',
    headShade: '#9b7ce8',
    accent: '#90edff',
    face: '#31265c',
    extra: (
      <>
        <rect x="24" y="34" width="8" height="10" fill="#9b7ce8" />
        <rect x="68" y="34" width="8" height="10" fill="#9b7ce8" />
        <rect x="32" y="17" width="8" height="8" fill="#90edff" />
        <rect x="44" y="9" width="12" height="12" fill="#90edff" />
        <rect x="60" y="17" width="8" height="8" fill="#90edff" />
        <rect x="36" y="56" width="8" height="8" fill="#fff" />
        <rect x="56" y="56" width="8" height="8" fill="#fff" />
        <rect x="44" y="66" width="12" height="5" fill="#7059c7" />
      </>
    ),
  },
  visitor: {
    shadow: '#3c2737',
    body: '#ff9c6f',
    bodyShade: '#d76565',
    head: '#ffd0a1',
    headShade: '#e99572',
    accent: '#76d8ff',
    face: '#322746',
    extra: (
      <>
        <rect x="20" y="33" width="8" height="26" fill="#76d8ff" />
        <rect x="72" y="33" width="8" height="26" fill="#76d8ff" />
        <rect x="28" y="25" width="8" height="8" fill="#76d8ff" />
        <rect x="64" y="25" width="8" height="8" fill="#76d8ff" />
        <rect x="36" y="55" width="8" height="8" fill="#fff5d9" />
        <rect x="56" y="55" width="8" height="8" fill="#fff5d9" />
        <rect x="44" y="65" width="12" height="5" fill="#d76565" />
        <rect x="28" y="81" width="8" height="8" fill="#fff1d5" />
        <rect x="64" y="81" width="8" height="8" fill="#fff1d5" />
      </>
    ),
  },
  pixel: {
    shadow: '#173143',
    body: '#66c8ff',
    bodyShade: '#398bb9',
    head: '#a1e6ff',
    headShade: '#63b7d8',
    accent: '#ffdf81',
    face: '#1d3552',
    extra: (
      <>
        <rect x="28" y="25" width="8" height="8" fill="#ffdf81" />
        <rect x="64" y="25" width="8" height="8" fill="#ffdf81" />
        <rect x="36" y="44" width="8" height="8" fill="#a1e6ff" />
        <rect x="56" y="44" width="8" height="8" fill="#a1e6ff" />
        <rect x="36" y="56" width="8" height="8" fill="#fff" />
        <rect x="56" y="56" width="8" height="8" fill="#fff" />
        <rect x="44" y="67" width="12" height="5" fill="#398bb9" />
        <rect x="32" y="80" width="8" height="8" fill="#ffdf81" />
        <rect x="60" y="80" width="8" height="8" fill="#ffdf81" />
      </>
    ),
  },
}

function PixelCharacter({ label, style, variant }) {
  const colors = characterParts[variant] ?? characterParts.comet

  return (
    <div className="character" style={style}>
      <div className="character-sprite">
        <svg
          aria-label={label}
          className="pixel-sprite"
          role="img"
          shapeRendering="crispEdges"
          viewBox="0 0 96 128"
        >
          <ellipse cx="48" cy="116" rx="31" ry="5" fill={colors.shadow} />
          <rect x="32" y="91" width="12" height="21" fill={colors.bodyShade} />
          <rect x="52" y="91" width="12" height="21" fill={colors.bodyShade} />
          <rect x="28" y="106" width="18" height="8" fill={colors.accent} />
          <rect x="50" y="106" width="18" height="8" fill={colors.accent} />
          <rect x="25" y="77" width="46" height="24" fill={colors.bodyShade} />
          <rect x="31" y="73" width="34" height="28" fill={colors.body} />
          <rect x="18" y="79" width="12" height="20" fill={colors.body} />
          <rect x="66" y="79" width="12" height="20" fill={colors.body} />
          <rect x="22" y="94" width="8" height="8" fill={colors.accent} />
          <rect x="66" y="94" width="8" height="8" fill={colors.accent} />
          <rect x="24" y="35" width="48" height="42" fill={colors.headShade} />
          <rect x="30" y="29" width="36" height="50" fill={colors.head} />
          <rect x="18" y="43" width="12" height="25" fill={colors.headShade} />
          <rect x="66" y="43" width="12" height="25" fill={colors.headShade} />
          <rect x="30" y="37" width="36" height="27" fill={colors.face} />
          {colors.extra}
          <rect x="36" y="82" width="24" height="7" fill={colors.accent} />
        </svg>
      </div>
      <span className="character-label">{label}</span>
    </div>
  )
}

export default PixelCharacter
