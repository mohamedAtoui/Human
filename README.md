# Anatomia 3D

[Open the demo](https://mohamedatoui.github.io/Human/en/atlas/) · [Français](https://mohamedatoui.github.io/Human/fr/atlas/)

A small French/English anatomy viewer with selectable structures, system filters,
and layer controls. It currently renders **simplified geometric primitives**;
it is an illustrative prototype, not a detailed anatomical atlas.

## Run locally

Node.js 22 and npm:

```bash
npm ci
npm run dev
```

Open `http://localhost:3000/en/atlas` or `/fr/atlas`. No credentials are required.

```bash
npm run lint
npm run typecheck
npm run build
npm start
```

## Explore

- Drag to orbit and scroll or pinch to zoom.
- Select any catalog entry through the keyboard-accessible structure list.
- Use the view buttons to rotate, zoom, and reset with Tab and Enter.
- Toggle systems and adjust the skin/muscle/skeleton layers.
- Read structure descriptions even if the browser cannot create the 3D view.

The interface labels the model as illustrative. Placement, proportions, and
layers are simplified; do not use this viewer for clinical decisions or precise
anatomical study.

## Demo hosting

The Pages workflow exports both languages under `/Human/`; the root opens English.
Enable GitHub Pages with **GitHub Actions** as the source, then run the deployment
workflow. For the same build locally: `NEXT_PUBLIC_BASE_PATH=/Human npm run build:pages`.
Static hosting uses explicit `/en/` and `/fr/` routes; browser language redirects
require the regular Next.js server.

## Structure

- `src/data/` — bilingual catalog and system definitions.
- `src/components/anatomy/` — primitive scene, controls, and structure browser.
- `src/i18n/` — English/French messages and routing.
- `src/store/` — scene selection, filters, and view requests.
- `public/models/` — reserved for future reviewed assets; no detailed model is bundled.

## Model assets and attribution

Detailed glTF assets would require a verified mesh-to-catalog mapping, loading
states, performance checks, and a per-asset license record. Z-Anatomy is a possible
source, not an included dependency. See [ATTRIBUTION.md](ATTRIBUTION.md).

Code is GPL-3.0-or-later. Keep source and attribution requirements with any future
asset distribution. The regular Next.js server needs no credentials.
