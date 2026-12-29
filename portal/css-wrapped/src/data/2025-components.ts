import type { Feature } from '../types.js';
import { hasProp, supportsDecl, yesNo } from '../lib/support.js';
import { blog, mdn, wrapped } from './links.js';

const cat = 'customizable-components';

export const components2025: readonly Feature[] = [
  {
    id: 'invoker-commands',
    year: 2025,
    category: cat,
    title: 'Invoker commands',
    tagline: 'Open a dialog or popover from a button with HTML alone.',
    what: 'Two attributes on a button, commandfor (which element) and command (what to do), replace the click handler you used to write to open a dialog.',
    why: 'Prototypes and design-system docs can show working dialogs without JavaScript, and engineers ship less code for the same behavior.',
    shipped: 'Chrome 135',
    code: [
      { lang: 'html', source: '<button commandfor="my-dialog" command="show-modal">Show dialog</button>\n<dialog id="my-dialog">\n  <button commandfor="my-dialog" command="close">Close</button>\n</dialog>\n\n<!-- Custom commands start with two dashes -->\n<button commandfor="card" command="--celebrate">🎉</button>' },
      { lang: 'js', source: "card.addEventListener('command', (e) => {\n  if (e.command === '--celebrate') { /* … */ }\n});" },
    ],
    fallback: 'The buttons do nothing. This demo adds a few lines of JavaScript so it still works, the same idea as the official polyfill.',
    detect: () => yesNo(hasProp(globalThis.HTMLButtonElement?.prototype, 'commandForElement')),
    links: [wrapped(2025, 'invoker-commands'), blog('https://developer.chrome.com/blog/command-and-commandfor'), mdn('Web/API/Invoker_Commands_API')],
  },
  {
    id: 'dialog-light-dismiss',
    year: 2025,
    category: cat,
    title: 'Dialog light dismiss',
    tagline: 'Let people close a dialog by clicking outside it or pressing Esc.',
    what: 'The closedby attribute on <dialog> sets how it can be closed: none (only your buttons), closerequest (Esc too), or any (Esc and clicking the backdrop).',
    why: 'You can spec exactly how each modal dismisses, and it behaves the same way everywhere without custom code.',
    shipped: 'Chrome 134',
    code: [
      { lang: 'html', source: '<dialog closedby="none">Only my buttons close me</dialog>\n<dialog closedby="closerequest">Esc closes me</dialog>\n<dialog closedby="any">Esc or a backdrop click closes me</dialog>' },
    ],
    fallback: 'The attribute is ignored. Modal dialogs still close with Esc, but clicking the backdrop does nothing.',
    detect: () => yesNo(hasProp(globalThis.HTMLDialogElement?.prototype, 'closedBy')),
    links: [wrapped(2025, 'dialog-light-dismiss'), mdn('Web/API/HTMLDialogElement/closedBy')],
  },
  {
    id: 'popover-hint',
    year: 2025,
    category: cat,
    title: 'popover="hint"',
    tagline: 'Tooltips that open without closing your other popovers.',
    what: 'A third popover type for short-lived layers like tooltips and link previews. Opening a hint leaves any open menu or panel in place.',
    why: 'Tooltips over an open menu finally layer correctly, which is what designers usually draw.',
    code: [
      { lang: 'html', source: '<button popovertarget="menu">Open menu</button>\n<div id="menu" popover>…</div>\n\n<button interestfor="tip">What is this?</button>\n<div id="tip" popover="hint">A short tip.</div>' },
    ],
    fallback: 'The browser treats it as a manual popover: the menu stays open, but tapping outside doesn’t close the tip. The demo closes it with a timer.',
    detect: () => {
      const probe = document.createElement('div');
      probe.setAttribute('popover', 'hint');
      return yesNo(probe.popover === 'hint');
    },
    links: [wrapped(2025, 'popover-hint'), blog('https://developer.chrome.com/blog/popover-hint'), mdn('Web/HTML/Global_attributes/popover')],
  },
  {
    id: 'customizable-select',
    year: 2025,
    category: cat,
    title: 'Customizable select',
    tagline: 'Style the native <select>, its button, its list and its options.',
    what: 'appearance: base-select switches a <select> to a minimal look you can fully restyle. Options can hold images and extra text, and <selectedcontent> mirrors the chosen option in the button.',
    why: 'The dropdown in your mockup can be the real, accessible control instead of a fragile custom widget.',
    code: [
      { lang: 'css', source: 'select,\n::picker(select) {\n  appearance: base-select;\n}\n\nselectedcontent .description {\n  display: none; /* show only the name in the button */\n}' },
      { lang: 'html', source: '<select>\n  <button><selectedcontent></selectedcontent></button>\n  <option><span class="icon">🔥</span> Ember\n    <span class="description">Fast and fiery</span></option>\n</select>' },
    ],
    fallback: 'You get the classic system dropdown with plain text options. Nothing breaks.',
    detect: () => yesNo(supportsDecl('appearance', 'base-select')),
    links: [wrapped(2025, 'customizable-select'), blog('https://developer.chrome.com/blog/a-customizable-select'), mdn('Learn_web_development/Extensions/Forms/Customizable_select')],
  },
  {
    id: 'scroll-marker-button',
    year: 2025,
    category: cat,
    title: '::scroll-button() and ::scroll-marker',
    tagline: 'Carousel arrows and dots made by CSS.',
    what: 'A scroll container can generate its own previous and next buttons and a row of dots. The browser makes them focusable, disables arrows at the ends, and marks the current dot with :target-current.',
    why: 'Carousels become a styling job instead of an engineering project, and they come out accessible by default.',
    code: [
      { lang: 'css', source: '.carousel { scroll-marker-group: after; }\n\n.carousel::scroll-button(left)  { content: "⬅" / "Scroll left"; }\n.carousel::scroll-button(right) { content: "⮕" / "Scroll right"; }\n\n.carousel > li::scroll-marker {\n  content: "";\n  width: 1em; height: 1em;\n  border: 1px solid; border-radius: 50%;\n}\n.carousel > li::scroll-marker:target-current { background: currentColor; }' },
    ],
    fallback: 'You get a plain horizontal scroller with snap points and no arrows or dots.',
    detect: () => yesNo(supportsDecl('scroll-marker-group', 'after')),
    links: [wrapped(2025, 'scroll-marker-button'), blog('https://developer.chrome.com/blog/carousels-with-css'), mdn('Web/CSS/Reference/Selectors/::scroll-button')],
  },
  {
    id: 'scroll-target-group',
    year: 2025,
    category: cat,
    title: 'scroll-target-group',
    tagline: 'A table of contents that highlights where you are, in CSS.',
    what: 'Put scroll-target-group: auto on a list of anchor links. The link whose section is in view matches :target-current, so you can style it.',
    why: 'The “you are here” state on long docs pages and settings screens no longer needs a scroll script.',
    code: [
      { lang: 'css', source: '.toc { scroll-target-group: auto; }\n\n.toc a:target-current {\n  color: var(--accent);\n  font-weight: bold;\n}' },
    ],
    fallback: 'The links still jump to each section, but none of them highlight.',
    detect: () => yesNo(supportsDecl('scroll-target-group', 'auto')),
    links: [wrapped(2025, 'scroll-target-group'), mdn('Web/CSS/Reference/Properties/scroll-target-group')],
  },
  {
    id: 'anchored-container-queries',
    year: 2025,
    category: cat,
    title: 'Anchored container queries',
    tagline: 'A tooltip knows when it flipped, so its arrow can flip too.',
    what: 'With container-type: anchored on a positioned element, @container anchored(fallback: flip-block) applies styles when the browser moved it to its fallback spot.',
    why: 'Tooltip and popover specs can include “arrow points at the trigger in every position,” and it holds up in code.',
    code: [
      { lang: 'css', source: '.tooltip {\n  position: absolute;\n  position-anchor: --trigger;\n  position-area: top;\n  position-try-fallbacks: flip-block;\n  container-type: anchored;\n}\n.tooltip::after { content: "▼"; }\n\n@container anchored(fallback: flip-block) {\n  .tooltip::after { content: "▲"; }\n}' },
    ],
    fallback: 'The tooltip still flips if anchor positioning works, but its arrow keeps pointing the old way.',
    detect: () => yesNo(supportsDecl('container-type', 'anchored')),
    links: [wrapped(2025, 'anchored-container-queries'), blog('https://developer.chrome.com/blog/anchored-container-queries')],
  },
  {
    id: 'interest-invokers',
    year: 2025,
    category: cat,
    title: 'Interest invokers',
    tagline: 'Hover or focus to preview, with no JavaScript.',
    what: 'The interestfor attribute opens a target when someone shows interest: hovering with a mouse, focusing with a keyboard, or long-pressing on touch. interest-delay sets how long to wait.',
    why: 'Hover cards and tooltips work the same for mouse, keyboard and touch, which was hard to get right by hand.',
    code: [
      { lang: 'html', source: '<button interestfor="callout-1">Lamp</button>\n<div id="callout-1" popover="hint">A warm desk lamp.</div>' },
      { lang: 'css', source: '[interestfor] { interest-delay: 0.2s; }' },
    ],
    fallback: 'Nothing opens on hover. In this demo, a click opens the hint instead so you can still read it.',
    detect: () => yesNo(hasProp(globalThis.HTMLButtonElement?.prototype, 'interestForElement')),
    links: [wrapped(2025, 'interest-invokers'), mdn('Web/API/Popover_API/Using_interest_invokers')],
  },
];
