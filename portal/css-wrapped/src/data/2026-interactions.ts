import type { Feature } from '../types.js';
import { hasProp, knowsProperty, probe, supportsCondition, supportsDecl, supportsSelector, yesNo } from '../lib/support.js';
import { blog, wrapped } from './links.js';

const cat = 'dynamic-interactions';

/** Old engines turn overflow-x: auto into a two-axis scroller; new ones keep overflow-y: visible. */
function singleAxisScroll(): boolean {
  if (supportsCondition('named-feature(single-axis-scroll-container)')) return true;
  return probe('.t { overflow-x: auto; }', '<div class="t"></div>', (root) => {
    const target = root.querySelector('.t');
    return target !== null && getComputedStyle(target).overflowY === 'visible';
  });
}

export const interactions2026: readonly Feature[] = [
  {
    id: 'respect-overscroll-behavior-on-non-scrollable-scroll-containers',
    year: 2026,
    category: cat,
    title: 'overscroll-behavior on any scroll container',
    tagline: 'Stop the page scrolling behind an open modal.',
    what: 'overscroll-behavior: contain now works even when the container has nothing to scroll. Put it on a dialog and its backdrop, and the page behind stays still.',
    why: 'The “page moves behind my modal” bug has a two-line CSS fix instead of locking scroll on the body.',
    shipped: 'Chrome 144',
    code: [
      { lang: 'css', source: 'dialog { overscroll-behavior: contain; }\n\ndialog::backdrop {\n  overflow: hidden;          /* makes it a scroll container */\n  overscroll-behavior: contain;\n}' },
    ],
    fallback: 'The page can still scroll when you scroll over the backdrop.',
    detect: () => 'unknown',
    links: [wrapped(2026, 'respect-overscroll-behavior-on-non-scrollable-scroll-containers')],
  },
  {
    id: 'scroll-triggered-animations',
    year: 2026,
    category: cat,
    title: 'Scroll-triggered animations',
    tagline: 'Play an animation when something scrolls into view.',
    what: 'timeline-trigger watches an element crossing a scroll range and animation-trigger tells a normal CSS animation what to do, such as play forwards on enter and backwards on exit.',
    why: 'Reveal-on-scroll, a staple of marketing pages, no longer needs JavaScript observers.',
    code: [
      { lang: 'css', source: '.card {\n  timeline-trigger: --t view() entry 100% exit 0%;\n  animation: rise 0.35s ease-out both;\n  animation-trigger: --t play-forwards play-backwards;\n}\n\n@keyframes rise {\n  from { opacity: 0; translate: 0 2rem; }\n}' },
    ],
    fallback: 'The animation plays once on load, so every card is simply visible.',
    detect: () => yesNo(knowsProperty('animation-trigger') && knowsProperty('timeline-trigger')),
    links: [wrapped(2026, 'scroll-triggered-animations')],
  },
  {
    id: 'scroll-state-scrolled-support',
    year: 2026,
    category: cat,
    title: '@container scroll-state(scrolled)',
    tagline: 'Hide the header when scrolling down, show it when scrolling up.',
    what: 'A scroll-state query that knows the direction of the last scroll: top, bottom, left, right or none.',
    why: 'The “hidey bar” pattern becomes one query, so mobile headers give space back while people read.',
    shipped: 'Chrome 144',
    code: [
      { lang: 'css', source: 'html { container-type: scroll-state; }\n\nheader {\n  position: fixed; inset: 0 0 auto;\n  transition: translate 0.2s;\n\n  @container scroll-state(scrolled: bottom) {\n    translate: 0 -100%;\n  }\n}' },
    ],
    fallback: 'The header just stays in place.',
    detect: () => (supportsDecl('container-type', 'scroll-state') ? 'unknown' : 'no'),
    links: [wrapped(2026, 'scroll-state-scrolled-support'), blog('https://developer.chrome.com/blog/css-scroll-state-queries')],
  },
  {
    id: 'element-scoped-view-transitions',
    year: 2026,
    category: cat,
    title: 'Element-scoped view transitions',
    tagline: 'Animate one part of the page while the rest stays live.',
    what: 'Call startViewTransition() on any element, not just the document. The transition runs only inside it, respects its clipping, and sits under popovers.',
    why: 'Reordering a list or filtering a grid can animate without freezing the whole page or covering an open menu.',
    shipped: 'Chrome 147',
    code: [
      { lang: 'js', source: "const list = document.querySelector('ul');\n\nif ('startViewTransition' in Element.prototype) {\n  list.startViewTransition(() => shuffle(list));\n} else {\n  shuffle(list);\n}" },
    ],
    fallback: 'This demo falls back to a whole-page transition, which covers the popover, or to an instant change.',
    detect: () => yesNo(hasProp(globalThis.Element?.prototype, 'startViewTransition')),
    links: [wrapped(2026, 'element-scoped-view-transitions'), { label: 'view-transitions-mock', href: 'https://chrome.dev/view-transitions-mock/' }],
  },
  {
    id: 'csspseudoelement-objects',
    year: 2026,
    category: cat,
    title: 'CSSPseudoElement objects',
    tagline: 'JavaScript can tell when a ::before or ::after was clicked.',
    what: 'element.pseudo("::before") returns an object for that pseudo-element, and click events gain event.pseudoTarget to say which part was hit.',
    why: 'Icons and badges drawn in CSS can be interactive or tracked without adding extra elements to the markup.',
    shipped: 'Chrome 147',
    code: [
      { lang: 'js', source: "button.addEventListener('click', (event) => {\n  if (event.pseudoTarget?.type === '::after') {\n    console.log('Clicked the NEW tag');\n  }\n});" },
    ],
    fallback: 'pseudoTarget is undefined, so every click looks like it hit the button itself.',
    detect: () => yesNo('CSSPseudoElement' in globalThis && hasProp(globalThis.UIEvent?.prototype, 'pseudoTarget')),
    links: [wrapped(2026, 'csspseudoelement-objects')],
  },
  {
    id: 'the-named-timeline-range-scroll',
    year: 2026,
    category: cat,
    title: 'The scroll timeline range',
    tagline: 'Track progress before, during and after a section.',
    what: 'A new range name, scroll, covers the whole scroller. Combined with entry and exit, it splits a page into before, in and after a section.',
    why: 'Reading-progress bars and chapter indicators can be built without measuring anything in JavaScript.',
    shipped: 'Chrome 147',
    code: [
      { lang: 'css', source: '.section { view-timeline: --chapter; }\n\n.bar { animation: grow linear both; animation-timeline: --chapter; }\n.bar-before { animation-range: scroll 0% entry 0%; }\n.bar-in     { animation-range: entry 0% exit 100%; }\n.bar-after  { animation-range: exit 100% scroll 100%; }' },
    ],
    fallback: 'Bars without a known range track only the section’s own visibility, so “before” and “after” misbehave.',
    detect: () => yesNo(supportsDecl('animation-range', 'scroll 0% scroll 100%')),
    links: [wrapped(2026, 'the-named-timeline-range-scroll')],
  },
  {
    id: 'css-scroll-axis-lock',
    year: 2026,
    category: cat,
    title: 'scroll-axis-lock',
    tagline: 'Let people pan diagonally on maps and canvases.',
    what: 'Browsers lock a scroll gesture to one axis when it starts mostly sideways or down. scroll-axis-lock: none turns that off for a container.',
    why: 'Maps, zoomed images and large boards pan the way fingers move, instead of snapping to straight lines.',
    shipped: 'Chrome 153',
    code: [
      { lang: 'css', source: '.board {\n  overflow: auto;\n  overscroll-behavior: contain;\n  scroll-axis-lock: none;\n}' },
    ],
    fallback: 'Two-way scrolling still works, with the browser’s usual axis locking.',
    detect: () => yesNo(supportsDecl('scroll-axis-lock', 'none')),
    links: [wrapped(2026, 'css-scroll-axis-lock')],
  },
  {
    id: 'scroll-marker-group-modes',
    year: 2026,
    category: cat,
    title: 'scroll-marker-group modes',
    tagline: 'Should carousel dots act like links or like tabs?',
    what: 'scroll-marker-group: before tabs gives the dots tab behavior (one Tab stop, arrow keys, inactive slides hidden from assistive tech). links keeps every dot as its own link.',
    why: 'Tabbed panels and image carousels need different keyboard behavior, and now you choose which.',
    shipped: 'Chrome 154',
    code: [
      { lang: 'css', source: '.carousel {\n  scroll-marker-group: before;       /* older browsers */\n  scroll-marker-group: before tabs;\n}' },
    ],
    fallback: 'Browsers that know the property but not the modes would drop the whole line, so always keep the plain version first.',
    detect: () => yesNo(supportsDecl('scroll-marker-group', 'before tabs')),
    links: [wrapped(2026, 'scroll-marker-group-modes')],
  },
  {
    id: 'css-navigation-source',
    year: 2026,
    category: cat,
    title: ':navigation-source',
    tagline: 'Style the link that started the page change.',
    what: 'During a navigation, :navigation-source matches the clicked link or button. Combined with cross-page view transitions, only the clicked card gets a shared name and morphs into the next page.',
    why: 'Grid-to-detail transitions need one rule instead of a unique transition name per card.',
    shipped: 'Chrome 156',
    code: [
      { lang: 'css', source: '@view-transition { navigation: auto; }\n\n:navigation-source img { view-transition-name: hero; }\n:navigation-source h3  { view-transition-name: title; }' },
    ],
    fallback: 'Pages cross-fade as usual, without the shared-element morph.',
    detect: () => yesNo(supportsSelector(':navigation-source')),
    explainOnly: 'This one needs two real pages to navigate between, so there’s no demo here. The CSS Wrapped section has a gallery you can click through.',
    links: [wrapped(2026, 'css-navigation-source'), { label: 'Live gallery demo', href: 'https://codepen.io/editor/web-dot-dev/pen/01a207c1-c8b9-7d8c-9e52-4198ced244f8/cf32d24dea0b4d8c59650d1a056dff1f' }],
  },
  {
    id: 'media-element-state-pseudo-classes',
    year: 2026,
    category: cat,
    title: ':playing, :paused, :muted and friends',
    tagline: 'Style media players by what they are doing.',
    what: 'Seven pseudo-classes (:playing, :paused, :seeking, :buffering, :stalled, :muted, :volume-locked) match a video or audio element’s live state. With :has() you can restyle the whole player around it.',
    why: 'Custom player states in your mockup map directly to CSS selectors. Part of Interop 2026, so Safari and Firefox support them too.',
    shipped: 'Chrome 158',
    code: [
      { lang: 'css', source: 'video:playing { border-color: var(--green); }\nvideo:paused  { border-color: var(--yellow); }\n\n.player:has(video:muted)::after { content: "MUTED"; }' },
    ],
    fallback: 'The pills below stay grey. Older browsers need JavaScript event listeners.',
    detect: () => yesNo(supportsSelector(':playing')),
    links: [wrapped(2026, 'media-element-state-pseudo-classes')],
  },
  {
    id: 'single-axis-scroll-containers',
    year: 2026,
    category: cat,
    title: 'Single-axis scroll containers',
    tagline: 'Sticky table headers and columns that finally work together.',
    what: 'overflow: scroll clip now scrolls one axis only. A table can scroll sideways in its wrapper while its header row sticks to the page.',
    why: 'Big data tables can keep both the header row and the first column in view, a long-standing design request.',
    shipped: 'Chrome 156',
    code: [
      { lang: 'css', source: '.table-wrapper { overflow: scroll clip; } /* sideways only */\n\nthead { position: sticky; top: 0; }          /* sticks to the page */\n:is(td, th):first-child { position: sticky; left: 0; } /* sticks to the wrapper */' },
    ],
    fallback: 'The wrapper becomes a two-way scroller, so the header sticks to the wrapper instead of the page.',
    detect: () => yesNo(singleAxisScroll()),
    links: [wrapped(2026, 'single-axis-scroll-containers'), blog('https://developer.chrome.com/blog/single-axis-scroll-containers-ready-for-testing')],
  },
];
