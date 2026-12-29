import type { Category } from '../types.js';

/** Category ids match the section anchors on the two CSS Wrapped pages. */
export const categories: readonly Category[] = [
  { id: 'customizable-components', year: 2025, title: 'Customizable components', blurb: 'Styleable form controls, carousels made in CSS, and UI that opens without JavaScript.' },
  { id: 'next-gen-interactions', year: 2025, title: 'Next-gen interactions', blurb: 'Scroll-aware styling, staggered motion and smoother transitions.' },
  { id: 'optimized-ergonomics', year: 2025, title: 'Optimized ergonomics', blurb: 'Logic, functions and shapes that make CSS easier to write and read.' },
  { id: 'foundational-ui-components', year: 2026, title: 'Foundational UI components', blurb: 'Keyboard-friendly widgets and fully styleable list boxes.' },
  { id: 'dynamic-interactions', year: 2026, title: 'Dynamic interactions', blurb: 'Scroll-triggered motion, scoped view transitions and smarter scroll containers.' },
  { id: 'layout-typography', year: 2026, title: 'Layout & typography', blurb: 'New ways to shape borders, fit text, balance rows and pick readable colors.' },
  { id: 'css-productivity', year: 2026, title: 'CSS productivity', blurb: 'Better feature detection, random values and finer cascade control.' },
  { id: 'evolving-next-gen-apis', year: 2026, title: 'Evolving & next-gen APIs', blurb: 'New ways to stream, insert and render HTML.' },
];
