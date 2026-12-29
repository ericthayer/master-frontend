# CSS Wrapped playground

A visual gallery served at `/css-wrapped/`. It covers all 55 features from Chrome's [CSS Wrapped 2025](https://chrome.dev/css-wrapped-2025/) and [2026](https://chrome.dev/css-wrapped-2026/). Each card opens the feature's own page at `/css-wrapped/features/<id>/`, with a live demo, notes and code.

## Build

    node portal/css-wrapped/tools/build.mjs

This writes the demo registry, compiles `src/` to `js/`, and generates `index.html` and `features/`. All of it is committed, so Netlify needs no build step. Never edit `js/`, `index.html` or `features/` by hand.

## Where things live

- `src/data/`: names, descriptions and code samples, one file per category. `details-2025.ts` and `details-2026.ts` hold the longer notes.
- `src/lib/detectors.ts`: one support check per feature.
- `src/demos/<id>.ts` and `styles/demos/<category>.css`: the live demos. Only the open feature's demo is downloaded.
- `art/<id>.svg`: the picture on the card and at the top of the feature page.
- `tools/landing-page.mjs`, `tools/feature-page.mjs`, `tools/shared.mjs`: the page templates.

To add a feature, add its data, its notes, a support check, a demo and a picture, all under the same id. The build stops if the notes, demo or picture are missing.

## Page transitions

`styles/transitions.css` turns on the browser's cross-page view transitions, and `src/transitions.ts` pairs the clicked card with the feature page. They are off for people who ask for reduced motion. Browsers without the feature load the page normally.
