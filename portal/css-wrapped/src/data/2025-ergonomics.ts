import type { Feature } from '../types.js';
import { hasProp, probe, supportsDecl, yesNo } from '../lib/support.js';
import { blog, mdn, wrapped } from './links.js';

const cat = 'optimized-ergonomics';

function widthIs7(root: HTMLElement): boolean {
  const target = root.querySelector('.t');
  return target !== null && getComputedStyle(target).width === '7px';
}

export const ergonomics2025: readonly Feature[] = [
  {
    id: 'advanced-attr-function',
    year: 2025,
    category: cat,
    title: 'Typed attr()',
    tagline: 'Read HTML attributes as colors, numbers and lengths in any property.',
    what: 'attr() used to return text for content only. Now attr(data-rating type(<number>)) can feed any property, so markup data drives the style directly.',
    why: 'A rating, a progress value or a brand color can live in the HTML once, and CSS draws it with no extra classes.',
    code: [
      { lang: 'css', source: '.swatch { background: attr(data-color type(<color>), gray); }\n\n.stars {\n  --fill: calc(attr(data-rating type(<number>), 0) * 20%);\n  background: linear-gradient(90deg, gold var(--fill), #0003 var(--fill));\n}' },
      { lang: 'html', source: '<div class="stars" data-rating="3.5"></div>' },
    ],
    fallback: 'The stars stay empty. This demo still prints the number, because attr() in content works everywhere.',
    detect: () => yesNo(supportsDecl('width', 'attr(data-x type(<length>), 1px)')),
    links: [wrapped(2025, 'advanced-attr-function'), blog('https://developer.chrome.com/blog/advanced-attr'), mdn('Web/CSS/attr')],
  },
  {
    id: 'toggleevent-source',
    year: 2025,
    category: cat,
    title: 'ToggleEvent.source',
    tagline: 'Know which button opened or closed a popover or dialog.',
    what: 'When a popover, dialog or details element toggles, event.source is the button that did it.',
    why: 'Analytics can tell “Accept” from “Reject” on a cookie banner without wiring every button by hand.',
    code: [
      { lang: 'js', source: "banner.addEventListener('toggle', (event) => {\n  if (event.newState !== 'closed') return;\n  if (event.source === yesButton) { /* give a cookie */ }\n  if (event.source === noButton)  { /* no cookie */ }\n});" },
    ],
    fallback: 'event.source is undefined, so the log can only say the banner closed.',
    detect: () => yesNo(hasProp(globalThis.ToggleEvent?.prototype, 'source')),
    links: [wrapped(2025, 'toggleevent-source'), mdn('Web/API/ToggleEvent/source')],
  },
  {
    id: 'text-box-features',
    year: 2025,
    category: cat,
    title: 'text-box',
    tagline: 'Trim the space above and below text for true vertical centering.',
    what: 'Fonts reserve space for accents and descenders, so text never looks centered in a button. text-box: trim-both cap alphabetic trims to the cap height and baseline.',
    why: 'Buttons, badges and headings line up with your Figma frames, where text boxes are already trimmed.',
    code: [
      { lang: 'css', source: 'button, h1 {\n  text-box: trim-both cap alphabetic;\n}' },
    ],
    fallback: 'Text keeps the extra space from the font, so it sits a little low.',
    detect: () => yesNo(supportsDecl('text-box', 'trim-both cap alphabetic')),
    links: [wrapped(2025, 'text-box-features'), blog('https://developer.chrome.com/blog/css-text-box-trim'), mdn('Web/CSS/Reference/Properties/text-box')],
  },
  {
    id: 'shape-function',
    year: 2025,
    category: cat,
    title: 'shape()',
    tagline: 'Responsive curves and custom shapes for clip-path.',
    what: 'shape() describes a path with readable commands (line, curve, arc) and accepts percentages, calc() and custom properties, so the shape scales with the element.',
    why: 'Wavy section edges and badge shapes stop being fixed-size SVGs and can even animate.',
    code: [
      { lang: 'css', source: '.flag {\n  --wave: 20px;\n  clip-path: shape(from 0% var(--wave),\n    curve to 100% var(--wave) with 25% 0% / 75% calc(var(--wave) * 2),\n    vline to calc(100% - var(--wave)),\n    curve to 0% calc(100% - var(--wave))\n      with 75% 100% / 25% calc(100% - var(--wave) * 2),\n    close);\n}' },
    ],
    fallback: 'The element stays a plain rectangle.',
    detect: () => yesNo(supportsDecl('clip-path', 'shape(from 0 0, line to 100% 0, line to 0 100%, close)')),
    links: [wrapped(2025, 'shape-function'), blog('https://developer.chrome.com/blog/css-shape'), mdn('Web/CSS/basic-shape/shape')],
  },
  {
    id: 'if-statements',
    year: 2025,
    category: cat,
    title: 'if()',
    tagline: 'Pick a value with a condition, right inside a property.',
    what: 'if(condition: value; else: other) picks a value based on media(), supports() or style() tests, like a ternary for CSS.',
    why: 'One property can carry its own variants, such as a button whose padding depends on a --size token, without separate rule blocks.',
    code: [
      { lang: 'css', source: '.button {\n  padding: if(\n    style(--size: small): 4px 10px;\n    style(--size: large): 14px 28px;\n    else: 8px 16px\n  );\n}\n\n.layout {\n  flex-direction: if(media(orientation: landscape): row; else: column);\n}' },
    ],
    fallback: 'The whole declaration is ignored, so the button keeps its default padding.',
    detect: () => yesNo(supportsDecl('color', 'if(else: red)')),
    links: [wrapped(2025, 'if-statements'), blog('https://developer.chrome.com/blog/if-article'), mdn('Web/CSS/Reference/Values/if')],
  },
  {
    id: 'custom-functions',
    year: 2025,
    category: cat,
    title: '@function',
    tagline: 'Write your own reusable CSS functions.',
    what: '@function --name(--arg) { result: … } defines a function you can call like a built-in one. Arguments can have defaults.',
    why: 'Design-token math (tints, fluid sizes, negative spacing) gets a name and one source of truth.',
    code: [
      { lang: 'css', source: '@function --negate(--value) {\n  result: calc(-1 * var(--value));\n}\n\n@function --tint(--color, --amount: 20%) {\n  result: color-mix(in oklch, var(--color), white var(--amount));\n}\n\n.card { margin-top: --negate(1rem); background: --tint(teal, 70%); }' },
    ],
    fallback: 'Calls to the function are invalid, so those properties fall back to their defaults.',
    detect: () => yesNo(probe('@function --cw-seven() { result: 7px; } .t { width: --cw-seven(); }', '<div class="t"></div>', widthIs7)),
    links: [wrapped(2025, 'custom-functions'), mdn('Web/CSS/Guides/Custom_functions_and_mixins/Using_custom_functions')],
  },
  {
    id: 'expanded-range-syntax',
    year: 2025,
    category: cat,
    title: 'Range syntax in style queries',
    tagline: 'Compare custom property values with <, >, <= and >=.',
    what: 'Style queries and if() can now test ranges, such as @container style(--rain > 45%), not just exact matches.',
    why: 'Data-driven states (low, medium, high) can be styled from one number instead of a class per level.',
    shipped: 'Chrome 142',
    code: [
      { lang: 'css', source: '.card-container {\n  --rain: attr(data-rain type(<percentage>));\n}\n\n@container style(--rain > 45%) {\n  .weather-card { background: linear-gradient(140deg, #1d4ed8, #60a5fa); }\n}' },
    ],
    fallback: 'The cards keep one look no matter the value.',
    detect: () =>
      yesNo(
        probe(
          "@property --cw-n { syntax: '<number>'; inherits: true; initial-value: 0; } .c { --cw-n: 50; } @container style(--cw-n > 10) { .t { width: 7px; } }",
          '<div class="c"><div class="t"></div></div>',
          widthIs7,
        ),
      ),
    links: [wrapped(2025, 'expanded-range-syntax'), { label: 'Range syntax for style queries', href: 'https://una.im/range-style-queries' }],
  },
  {
    id: 'stretch-sizing-keyword',
    year: 2025,
    category: cat,
    title: 'stretch',
    tagline: 'Fill the space and keep your margins.',
    what: 'width: stretch or height: stretch fills the containing block but, unlike 100%, subtracts the element’s margins so it doesn’t overflow.',
    why: 'Full-height panels with a margin around them stop causing an unexpected scrollbar.',
    code: [
      { lang: 'css', source: '.panel {\n  margin: 1rem;\n  height: stretch; /* 100% would overflow by 2rem */\n}' },
    ],
    fallback: 'The stretch value is ignored, so the panel keeps its auto height.',
    detect: () => yesNo(supportsDecl('width', 'stretch')),
    links: [wrapped(2025, 'stretch-sizing-keyword'), mdn('Web/CSS/Reference/Properties/width#stretch')],
  },
  {
    id: 'corner-shape',
    year: 2025,
    category: cat,
    title: 'corner-shape',
    tagline: 'Corners beyond round: bevel, notch, scoop and squircle.',
    what: 'corner-shape changes the shape drawn by border-radius. Use a keyword or superellipse() for anything in between.',
    why: 'Squircle app icons, ticket notches and chamfered tags no longer need SVG or masks, and borders and shadows follow the shape.',
    code: [
      { lang: 'css', source: '.tile {\n  border-radius: 32px;\n  corner-shape: squircle;\n}\n\n.ticket { border-radius: 16px; corner-shape: scoop; }\n.tag    { border-radius: 12px; corner-shape: bevel; }\n.custom { corner-shape: superellipse(3); }' },
    ],
    fallback: 'All corners stay round.',
    detect: () => yesNo(supportsDecl('corner-shape', 'squircle')),
    links: [wrapped(2025, 'corner-shape'), mdn('Web/CSS/Reference/Properties/corner-shape')],
  },
];
