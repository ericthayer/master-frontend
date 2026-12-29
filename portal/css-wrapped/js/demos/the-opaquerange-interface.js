import { fragment, qs, uid } from '../lib/dom.js';
export function mount(host) {
    const id = uid('or');
    host.append(fragment(`
    <label for="${id}" class="demo-hint">Type a filter such as author:, year: or topic:</label>
    <input id="${id}" class="or-input" type="text" value="author:sam year:2026 grid" autocomplete="off" spellcheck="false">`));
    const input = qs(host, 'input');
    const paint = () => {
        if (typeof input.createValueRange !== 'function' || !CSS.highlights)
            return;
        const highlight = new Highlight();
        for (const match of input.value.matchAll(/\b(?:author|year|topic):\S*/g)) {
            highlight.add(input.createValueRange(match.index, match.index + match[0].length));
        }
        CSS.highlights.set('cw-filter', highlight);
    };
    input.addEventListener('input', paint);
    paint();
}
