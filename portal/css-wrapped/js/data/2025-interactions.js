import { hasProp, supportsDecl, yesNo } from '../lib/support.js';
import { blog, mdn, wrapped } from './links.js';
const cat = 'next-gen-interactions';
/** Detects the `container` option by watching whether the browser reads it. */
function readsScrollContainerOption() {
    let read = false;
    const detached = document.createElement('div');
    const options = {
        get container() {
            read = true;
            return 'nearest';
        },
    };
    detached.scrollIntoView(options);
    return read;
}
export const interactions2025 = [
    {
        id: 'scroll-state-queries',
        year: 2025,
        category: cat,
        title: 'Scroll-state queries',
        tagline: 'Style things when they are stuck, snapped or scrollable.',
        what: 'Mark an element with container-type: scroll-state, then its children can ask @container scroll-state(snapped: x), (stuck: top) or (scrollable: right) and change style.',
        why: 'Sticky headers that gain a shadow, dimmed off-center carousel cards and “more content” hints are now pure CSS.',
        shipped: 'Chrome 133',
        code: [
            { lang: 'css', source: '.scroller > .item {\n  container-type: scroll-state;\n  scroll-snap-align: center;\n}\n\n@container not scroll-state(snapped: x) {\n  .card { opacity: 0.35; scale: 0.92; }\n}\n\n.header {\n  position: sticky; top: 0;\n  container-type: scroll-state;\n}\n@container scroll-state(stuck: top) {\n  .header-inner { box-shadow: 0 6px 16px #0006; }\n}' },
        ],
        fallback: 'Every card looks the same and the sticky header never gets its shadow.',
        detect: () => yesNo(supportsDecl('container-type', 'scroll-state')),
        links: [wrapped(2025, 'scroll-state-queries'), blog('https://developer.chrome.com/blog/css-scroll-state-queries'), mdn('Web/CSS/CSS_conditional_rules/Container_scroll-state_queries')],
    },
    {
        id: 'tree-counting-functions',
        year: 2025,
        category: cat,
        title: 'sibling-index() and sibling-count()',
        tagline: 'Staggered animations without numbering every item.',
        what: 'sibling-index() tells an element its position among its siblings (starting at 1) and sibling-count() tells it how many there are. Use them in calc() for delays, colors or angles.',
        why: 'Staggered list entrances and evenly spread hues keep working when the number of items changes.',
        code: [
            { lang: 'css', source: 'li {\n  transition: opacity 0.25s, translate 0.25s;\n  transition-delay: calc(0.08s * (sibling-index() - 1));\n  background: hsl(calc(360deg / sibling-count() * sibling-index()) 70% 60%);\n\n  @starting-style {\n    opacity: 0;\n    translate: 1em 0;\n  }\n}' },
        ],
        fallback: 'All items appear at once in a single color.',
        detect: () => yesNo(supportsDecl('order', 'sibling-index()')),
        links: [wrapped(2025, 'tree-counting-functions'), mdn('Web/CSS/Reference/Values/sibling-index')],
    },
    {
        id: 'scrollintoview-container',
        year: 2025,
        category: cat,
        title: 'scrollIntoView({ container })',
        tagline: 'Scroll only the nearest scroller, not the whole page.',
        what: 'A JavaScript option. With container: "nearest", scrolling a slide into view moves just its carousel and leaves the page where it is.',
        why: 'Clicking a thumbnail no longer yanks the page up or down, which is the jump users notice in carousels and tabs.',
        code: [
            { lang: 'js', source: "slide.scrollIntoView({\n  container: 'nearest',\n  behavior: 'smooth',\n  block: 'nearest',\n});" },
        ],
        fallback: 'The option is ignored, so the page may scroll as well as the carousel.',
        detect: () => yesNo(readsScrollContainerOption()),
        links: [wrapped(2025, 'scrollintoview-container'), mdn('Web/API/Element/scrollIntoView#container')],
    },
    {
        id: 'nested-view-transition-groups',
        year: 2025,
        category: cat,
        title: 'Nested view transition groups',
        tagline: 'Keep clipping and 3D effects during a view transition.',
        what: 'view-transition-group: nearest nests a child’s transition inside its parent’s, so a photo stays clipped by its card while the card animates.',
        why: 'Card-to-detail morphs keep their rounded corners and masks instead of content spilling out mid-animation.',
        code: [
            { lang: 'css', source: '.card { view-transition-name: card; overflow: clip; }\n.card img {\n  view-transition-name: photo;\n  view-transition-group: nearest;\n}\n\n::view-transition-group-children(card) {\n  overflow: clip;\n}' },
        ],
        fallback: 'Without nesting, the photo animates on its own layer and slides outside the card’s rounded corners. Without view transitions, the change is instant.',
        detect: () => yesNo(supportsDecl('view-transition-group', 'nearest')),
        links: [wrapped(2025, 'nested-view-transition-groups'), blog('https://developer.chrome.com/docs/css-ui/view-transitions/nested-view-transition-groups')],
    },
    {
        id: 'dom-state-preserving-move',
        year: 2025,
        category: cat,
        title: 'moveBefore()',
        tagline: 'Move an element without resetting it.',
        what: 'moveBefore() works like insertBefore() but keeps the element alive: iframes don’t reload, videos keep playing, animations don’t restart and focus stays put.',
        why: 'Drag-to-rearrange dashboards and picture-in-picture layouts no longer lose what the user was doing.',
        shipped: 'Chrome 133',
        code: [
            { lang: 'js', source: "const frame = document.querySelector('iframe');\n\n// Keeps the iframe running\nslotB.moveBefore(frame, null);\n\n// Old way: reloads the iframe\nslotB.insertBefore(frame, null);" },
        ],
        fallback: 'Only the insertBefore button works, and the counter resets each time.',
        detect: () => yesNo(hasProp(globalThis.Element?.prototype, 'moveBefore')),
        links: [wrapped(2025, 'dom-state-preserving-move'), mdn('Web/API/Element/moveBefore')],
    },
];
