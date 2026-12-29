# CSS Wrapped playground

A standalone page served at `/css-wrapped/`. It covers all 55 features from Chrome's [CSS Wrapped 2025](https://chrome.dev/css-wrapped-2025/) and [2026](https://chrome.dev/css-wrapped-2026/), with a support check and a demo for each one.

- `src/` is strict TypeScript. `js/` is the compiled output and is committed, so Netlify needs no build step. Edit `src/`, never `js/`.
- Rebuild after a change: `npx -p typescript tsc -p portal/css-wrapped/tsconfig.json`
- `src/data/` holds the text, code samples and support checks, one file per category.
- `src/demos/<feature id>.ts` holds one demo, loaded when its card nears the viewport. After adding or removing one, run `node portal/css-wrapped/gen-registry.mjs`, then rebuild.
- `styles/demos/<category>.css` holds the demo styles. Colors and type come from the portal's `styles/tokens.css`.
