import { fragment, qs, uid } from '../lib/dom.js';

export function mount(host: HTMLElement): void {
  const id = uid('shape');
  host.append(fragment(`
    <div class="demo-controls">
      <label for="${id}">Wave height</label>
      <input type="range" id="${id}" min="0" max="40" value="20">
      <output for="${id}">20px</output>
      <label><input type="checkbox" data-act="animate"> Animate</label>
    </div>
    <div class="shape-flag">Responsive shape</div>`));
  const range = qs<HTMLInputElement>(host, `#${id}`);
  const out = qs<HTMLOutputElement>(host, 'output');
  const flag = qs(host, '.shape-flag');
  range.addEventListener('input', () => {
    out.value = `${range.value}px`;
    flag.style.setProperty('--wave', `${range.value}px`);
  });
  qs<HTMLInputElement>(host, '[data-act="animate"]').addEventListener('change', (e) => {
    flag.classList.toggle('is-animated', (e.target as HTMLInputElement).checked);
  });
}
