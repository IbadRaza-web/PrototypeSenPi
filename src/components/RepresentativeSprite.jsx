const appearances = {
  justin: {
    name: 'Justin Bieber',
    backdrop: '#414077',
    skin: '#e6b58f',
    hair: '#9a6144',
    clothes: '#39395d',
    shadow: '#252541',
    accent: '#e7c17f',
    hairstyle: (
      <>
        <rect x="30" y="36" width="68" height="18" fill="#704531" />
        <rect x="38" y="25" width="59" height="17" fill="#9a6144" />
        <path d="M34 39h9V23h15V15h17v6h17v8h10v15H82V35H67v9H51v9H36z" fill="#b57a51" />
        <rect x="40" y="34" width="18" height="8" fill="#704531" />
      </>
    ),
    details: (
      <>
        <rect x="27" y="78" width="8" height="31" fill="#39395d" />
        <rect x="93" y="79" width="8" height="29" fill="#39395d" />
        <rect x="57" y="82" width="15" height="9" fill="#f3ead3" />
        <rect x="62" y="89" width="6" height="15" fill="#e7c17f" />
        <rect x="78" y="119" width="17" height="5" fill="#e7c17f" />
      </>
    ),
  },
  ronaldo: {
    name: 'Cristiano Ronaldo',
    backdrop: '#244954',
    skin: '#ca8f6b',
    hair: '#30272b',
    clothes: '#a92f43',
    shadow: '#641f36',
    accent: '#f0d789',
    hairstyle: (
      <>
        <rect x="34" y="34" width="61" height="19" fill="#30272b" />
        <path d="M36 40V27h10V16h14v8h12V13h17v10h11v20H85V33H71v9H56V35H44v9z" fill="#30272b" />
        <rect x="75" y="19" width="9" height="6" fill="#514045" />
        <rect x="40" y="31" width="11" height="5" fill="#594044" />
      </>
    ),
    details: (
      <>
        <path d="M35 80h58v31H35z" fill="#a92f43" />
        <rect x="61" y="83" width="10" height="22" fill="#f4e7cb" />
        <rect x="63" y="106" width="13" height="9" fill="#f0d789" />
        <rect x="77" y="119" width="17" height="5" fill="#f0d789" />
      </>
    ),
  },
  messi: {
    name: 'Lionel Messi',
    backdrop: '#31516e',
    skin: '#d8a37e',
    hair: '#493630',
    clothes: '#d7e5e9',
    shadow: '#516a86',
    accent: '#79c3df',
    hairstyle: (
      <>
        <rect x="31" y="38" width="67" height="21" fill="#493630" />
        <path d="M33 44V27h10V17h15v7h14V14h16v10h10v18H87V32H75v9H59v-5H47v12H35z" fill="#594039" />
        <rect x="36" y="45" width="12" height="9" fill="#493630" />
        <rect x="83" y="39" width="12" height="9" fill="#493630" />
      </>
    ),
    details: (
      <>
        <path d="M35 79h58v34H35z" fill="#eff3e8" />
        <rect x="38" y="80" width="11" height="31" fill="#73b9d7" />
        <rect x="57" y="80" width="10" height="31" fill="#73b9d7" />
        <rect x="78" y="80" width="10" height="31" fill="#73b9d7" />
        <path d="M40 64h12v8h25v-8h12v12H75v7H54v-7H40z" fill="#493630" />
        <rect x="78" y="119" width="17" height="5" fill="#d6bb82" />
      </>
    ),
  },
  rihanna: {
    name: 'Rihanna',
    backdrop: '#633e69',
    skin: '#a86a54',
    hair: '#d94250',
    clothes: '#512e65',
    shadow: '#342441',
    accent: '#f1c87b',
    hairstyle: (
      <>
        <path d="M27 48h12V30h11V18h42v12h11v38H91V49H39v21H27z" fill="#bd354d" />
        <rect x="31" y="48" width="9" height="42" fill="#e05058" />
        <rect x="39" y="65" width="8" height="31" fill="#bd354d" />
        <rect x="89" y="48" width="9" height="46" fill="#e05058" />
        <rect x="82" y="66" width="8" height="30" fill="#bd354d" />
        <path d="M39 34V22h13V15h14v8h12v-7h13v17H79v8H60v-7H49v8H39z" fill="#ea535a" />
      </>
    ),
    details: (
      <>
        <path d="M37 81h54v26H37z" fill="#512e65" />
        <path d="M48 81h11l5 10 6-10h11l-9 23H57z" fill="#f1c87b" />
        <rect x="62" y="101" width="7" height="16" fill="#f1c87b" />
        <rect x="78" y="119" width="17" height="5" fill="#f1c87b" />
      </>
    ),
  },
  trump: {
    name: 'Donald Trump',
    backdrop: '#48506d',
    skin: '#efb487',
    hair: '#dba83f',
    clothes: '#26334e',
    shadow: '#1b243c',
    accent: '#dd4952',
    hairstyle: (
      <>
        <path d="M32 43V28h11V18h18V13h23v8h13v10h-9v8H68v-7H52v9H39v9h-8z" fill="#e8bd60" />
        <rect x="39" y="29" width="18" height="7" fill="#f0d16d" />
        <rect x="58" y="23" width="20" height="7" fill="#f0d16d" />
        <rect x="82" y="25" width="11" height="7" fill="#dba83f" />
      </>
    ),
    details: (
      <>
        <path d="M35 80h58v35H35z" fill="#26334e" />
        <path d="M52 80h24l-9 14 11 20H50l11-20z" fill="#f3ecdf" />
        <path d="M61 89h8v7h6v10h-6v12h-8v-12h-6V96h6z" fill="#dd4952" />
        <rect x="78" y="119" width="17" height="5" fill="#91a8cf" />
      </>
    ),
  },
  ava: {
    name: 'Ava',
    backdrop: '#3c526d',
    skin: '#efc19e',
    hair: '#3c2f4d',
    clothes: '#50828d',
    shadow: '#29374f',
    accent: '#8be1dc',
    hairstyle: (
      <>
        <path d="M31 48h12V29h11V18h31v10h12v44H84V49H44v26H31z" fill="#3c2f4d" />
        <path d="M38 38V25h12V17h28v8h12v16H77v-7H63v9H48v9H38z" fill="#58416a" />
        <rect x="34" y="51" width="8" height="36" fill="#58416a" />
        <rect x="87" y="51" width="8" height="35" fill="#58416a" />
        <rect x="79" y="109" width="15" height="6" fill="#8be1dc" />
      </>
    ),
    details: (
      <>
        <path d="M36 80h56v32H36z" fill="#50828d" />
        <path d="M54 81h20l-6 12h8v17H52V93h8z" fill="#8be1dc" />
        <rect x="63" y="63" width="6" height="6" fill="#f4d795" />
        <rect x="78" y="119" width="17" height="5" fill="#8be1dc" />
      </>
    ),
  },
}

function RepresentativeSprite({ variant }) {
  const character = appearances[variant] ?? appearances.justin

  return (
    <svg
      aria-label={`${character.name} original pixel-art placeholder portrait`}
      className="representative-sprite"
      role="img"
      shapeRendering="crispEdges"
      viewBox="0 0 128 152"
    >
      <rect x="24" y="134" width="80" height="5" fill="#11172c" opacity=".7" />
      <rect x="41" y="105" width="18" height="31" fill={character.shadow} />
      <rect x="68" y="105" width="18" height="31" fill={character.shadow} />
      <rect x="37" y="131" width="26" height="8" fill={character.clothes} />
      <rect x="65" y="131" width="27" height="8" fill={character.clothes} />
      <rect x="33" y="80" width="62" height="39" fill={character.shadow} />
      <rect x="39" y="77" width="50" height="39" fill={character.clothes} />
      <rect x="27" y="84" width="14" height="29" fill={character.clothes} />
      <rect x="87" y="84" width="14" height="29" fill={character.clothes} />
      <rect x="29" y="107" width="11" height="9" fill={character.skin} />
      <rect x="88" y="107" width="11" height="9" fill={character.skin} />
      <rect x="52" y="71" width="22" height="14" fill={character.skin} />
      <rect x="38" y="43" width="52" height="37" fill={character.skin} />
      <rect x="32" y="50" width="8" height="22" fill={character.skin} />
      <rect x="89" y="50" width="8" height="22" fill={character.skin} />
      <rect x="46" y="58" width="7" height="8" fill="#29263b" />
      <rect x="74" y="58" width="7" height="8" fill="#29263b" />
      <rect x="54" y="71" width="21" height="4" fill="#9b554e" />
      <rect x="43" y="67" width="7" height="3" fill="#cb806b" />
      <rect x="76" y="67" width="7" height="3" fill="#cb806b" />
      {character.details}
      {character.hairstyle}
      <rect x="41" y="44" width="6" height="8" fill={character.hair} />
      <rect x="81" y="44" width="6" height="8" fill={character.hair} />
      <rect x="45" y="82" width="8" height="5" fill={character.accent} />
      <rect x="75" y="82" width="8" height="5" fill={character.accent} />
    </svg>
  )
}

export default RepresentativeSprite
