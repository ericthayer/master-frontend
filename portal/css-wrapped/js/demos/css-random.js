import { el, fragment, qs, uid } from '../lib/dom.js';
const KEYS = [
    { value: 'auto', label: 'auto: everything differs' },
    { value: 'element', label: 'element-scoped: random squares' },
    { value: 'property', label: 'property-scoped: identical rectangles' },
    { value: 'named', label: '--box: identical squares' },
];
export function mount(host) {
    const id = uid('rnd');
    host.append(fragment(`
    <div class="demo-controls">
      <label for="${id}">Random key</label><select id="${id}">${KEYS.map((k) => `<option value="${k.value}">${k.label}</option>`).join('')}</select>
      <button class="btn btn--primary" type="button">Roll again</button>
    </div>
    <div class="rnd-host"></div>`));
    const select = qs(host, 'select');
    const slot = qs(host, '.rnd-host');
    const roll = () => {
        const stage = el('div', { className: 'rnd-stage', attrs: { 'data-key': select.value } });
        for (let i = 0; i < 4; i += 1)
            stage.append(el('span', { className: 'rnd-box' }));
        // A changing range bound gives a new set of values even when the base roll is cached.
        stage.style.setProperty('--jitter', `${(Math.random() * 3).toFixed(2)}rem`);
        slot.replaceChildren(stage);
    };
    select.addEventListener('change', roll);
    qs(host, 'button').addEventListener('click', roll);
    roll();
}
