# Frontend Academy

A free, open source learning portal that teaches product designers the tools frontend developers use every day.

**[Open the live site](https://masterd3v.netlify.app)**

## What you can learn

Eight modules, 32 short lessons, in order:

1. HTML & CSS 101
2. Markdown 101
3. Git & GitHub
4. Browser DevTools & debugging
5. Accessibility in code
6. Reading a component library
7. Environment configs with Vite
8. CI/CD & deployment

The portal also includes quizzes, code playgrounds, a glossary, and the [CSS Wrapped playground](portal/css-wrapped/README.md), a gallery of 55 modern CSS and web platform features with live demos.

## Run it locally

There is nothing to install or build. You need Python 3 or any other static file server.

```sh
git clone https://github.com/ericthayer/master-frontend.git
cd master-frontend/portal
python3 -m http.server
```

Then open <http://localhost:8000>.

## How it's built

- Web Components and native ES modules, with no framework and no build step for the portal
- JSDoc types checked by TypeScript in strict mode
- Design tokens in CSS custom properties, with dark and light themes
- Container queries for layout
- Progress saved in your browser on the live site, with no account needed

| Path | Contents |
| --- | --- |
| `portal/` | The site, deployed to Netlify as is |
| `portal/src/data/` | Lesson content, one file per module |
| `portal/src/components/` | Web Components |
| `portal/styles/` | Design tokens and styles |
| `portal/css-wrapped/` | CSS Wrapped playground |

To add or edit lessons, see the [portal README](portal/README.md).

## License

[MIT](LICENSE)
