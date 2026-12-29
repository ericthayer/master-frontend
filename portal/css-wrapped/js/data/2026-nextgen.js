import { hasProp, yesNo } from '../lib/support.js';
import { wrapped } from './links.js';
const cat = 'evolving-next-gen-apis';
export const nextgen2026 = [
    {
        id: 'out-of-order-streaming',
        year: 2026,
        category: cat,
        title: 'Out-of-order streaming',
        tagline: 'Fill in slow parts of a page later, with HTML alone.',
        what: 'The page leaves a marker where slow content belongs. When the content is ready, a <template for> later in the HTML drops it into place, with no JavaScript.',
        why: 'Skeleton screens and slow widgets can arrive in the best order for the reader, not the order the server finishes them.',
        code: [{ lang: 'html', source: '<h1>My article</h1>\n<?start name="widget">Loading…<?end>\n<p>More text…</p>\n\n<!-- later in the same page -->\n<template for="widget">\n  <div>The real widget</div>\n</template>' }],
        fallback: 'The placeholder stays put. Chrome’s team publishes a polyfill.',
        detect: () => {
            const doc = new DOMParser().parseFromString('<div><?start name="cw">wait<?end></div><template for="cw"><b>ok</b></template>', 'text/html');
            return doc.querySelector('div > b') ? 'yes' : 'unknown';
        },
        links: [wrapped(2026, 'out-of-order-streaming'), { label: 'template-for polyfill', href: 'https://github.com/GoogleChromeLabs/template-for-polyfill' }],
    },
    {
        id: 'renewed-html-insertion-streaming-methods',
        year: 2026,
        category: cat,
        title: 'New HTML insertion methods',
        tagline: 'Safer ways to add HTML to a page.',
        what: 'setHTML() inserts HTML and strips anything dangerous, such as scripts. The family grew by 24 methods this year, covering where the HTML goes and whether it streams in.',
        why: 'User-written content like comments and bios can be shown with its formatting and without the security risk.',
        code: [{ lang: 'js', source: "const dirty = '<b>Hi</b> <img src=x onerror=alert(1)>';\n\n// Removes the unsafe parts\nbox.setHTML(dirty);" }],
        fallback: 'setHTML() is missing. This demo shows the input as plain text rather than inserting it unsafely.',
        detect: () => yesNo(hasProp(globalThis.Element?.prototype, 'setHTML')),
        links: [wrapped(2026, 'renewed-html-insertion-streaming-methods'), { label: 'html-setters polyfill', href: 'https://github.com/GoogleChromeLabs/html-setters-polyfill' }],
    },
    {
        id: 'html-in-canvas',
        year: 2026,
        category: cat,
        title: 'HTML-in-Canvas',
        tagline: 'Draw real, usable HTML inside a canvas.',
        what: 'Elements inside <canvas content="drawable"> can be painted into 2D, WebGL or WebGPU scenes and still be clicked, selected and read by screen readers.',
        why: 'Creative and 3D interfaces can use real form fields and text instead of flat pictures of them.',
        shipped: 'Chrome 157',
        code: [
            { lang: 'html', source: '<canvas width="600" height="400" content="drawable">\n  <form id="card" drawable>\n    <label for="name">Name:</label> <input id="name">\n  </form>\n</canvas>' },
            { lang: 'js', source: "canvas.addEventListener('paint', () => {\n  ctx.reset();\n  ctx.drawElementImage(card, 100, 50);\n});" },
        ],
        fallback: 'Canvas children stay hidden, so this demo shows the same form as normal HTML.',
        detect: () => yesNo(hasProp(globalThis.HTMLCanvasElement?.prototype, 'content') && hasProp(globalThis.CanvasRenderingContext2D?.prototype, 'drawElementImage')),
        links: [wrapped(2026, 'html-in-canvas')],
    },
];
