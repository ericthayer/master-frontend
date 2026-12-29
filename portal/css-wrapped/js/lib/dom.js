/** Small DOM helpers. `fragment()` is for trusted, static markup written in this repo only. */
export function fragment(markup) {
    const tpl = document.createElement('template');
    tpl.innerHTML = markup.trim();
    return tpl.content;
}
/** Query that throws when the element is missing, so demos fail loudly in development. */
export function qs(root, selector) {
    const el = root.querySelector(selector);
    if (!el)
        throw new Error(`Missing element: ${selector}`);
    return el;
}
export function qsa(root, selector) {
    return Array.from(root.querySelectorAll(selector));
}
export function el(tag, props = {}) {
    const node = document.createElement(tag);
    if (props.className)
        node.className = props.className;
    if (props.text !== undefined)
        node.textContent = props.text;
    for (const [name, value] of Object.entries(props.attrs ?? {}))
        node.setAttribute(name, value);
    return node;
}
/** A polite live region that keeps the last few messages. */
export function createLog(host, label, max = 4) {
    const log = el('ol', { className: 'demo-log', attrs: { 'aria-live': 'polite', 'aria-label': label } });
    host.append(log);
    return (message) => {
        const item = el('li', { text: message });
        log.prepend(item);
        while (log.children.length > max)
            log.lastElementChild?.remove();
    };
}
/** Unique ids so several demos can share markup patterns. */
let counter = 0;
export function uid(prefix) {
    counter += 1;
    return `${prefix}-${counter}`;
}
/** Loads a stylesheet once. */
const loaded = new Map();
export function loadStyles(href) {
    const existing = loaded.get(href);
    if (existing)
        return existing;
    const link = el('link', { attrs: { rel: 'stylesheet', href } });
    const ready = new Promise((resolve) => {
        link.addEventListener('load', () => resolve(), { once: true });
        link.addEventListener('error', () => resolve(), { once: true });
    });
    document.head.append(link);
    loaded.set(href, ready);
    return ready;
}
export function prefersReducedMotion() {
    return matchMedia('(prefers-reduced-motion: reduce)').matches;
}
