# Universe vs Earth: The Cosmic Tribunal

A React and Vite pixel-art title-screen and courtroom-selection visual prototype.
The Start button opens the representative-selection scene; all selection state
is local to the browser.

## Run locally

```sh
npm install
npm run dev
```

For a production build:

```sh
npm run build
npm run preview
```

## GitHub Pages

Pushing to the `courtroom-scene` branch runs the GitHub Actions workflow in
`.github/workflows/deploy-pages.yml`. It builds the site with the repository
subpath and publishes it to:

<https://ibadraza-web.github.io/PrototypeSenPi/>

The first deployment may need Pages enabled for the repository. In GitHub, open
**Settings → Pages** and set **Build and deployment → Source** to **GitHub
Actions** if GitHub asks you to choose a source.

## Project layout

- `src/App.jsx` keeps the title screen and connects its Start button to the
  courtroom scene.
- `src/components/CourtroomScene.jsx` contains the courtroom background, menu,
  representative selection state, emergency notice, and Ava guide.
- `src/components/RepresentativeCard.jsx` renders each selectable card and its
  fictional placeholder stat bars.
- `src/components/RepresentativeSprite.jsx` contains the editable original SVG
  pixel-art placeholders for the five representatives and Ava.
- `src/components/CourtroomScene.css` styles and animates the responsive
  courtroom scene.
- `src/App.css` styles the original title screen and its original placeholder
  sprites.

The five stat scores in `CourtroomScene.jsx` are fictional visual placeholders,
not real-world assessments. Replace them with intended game attributes when
ready. The original inline SVG character portraits in `RepresentativeSprite.jsx`
are also temporary artwork and can be replaced with final original character
assets later.

The Login, Sign Up, and Options controls are visual only. There is no backend,
authentication, database, or remote selection storage.
