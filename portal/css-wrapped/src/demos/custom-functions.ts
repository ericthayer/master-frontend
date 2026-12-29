import { fragment, qs, uid } from '../lib/dom.js';

export function mount(host: HTMLElement): void {
  const id = uid('fn');
  host.append(fragment(`
    <div class="demo-controls">
      <label for="${id}">--tint amount</label>
      <input type="range" id="${id}" min="0" max="90" value="40">
      <output for="${id}">40%</output>
    </div>
    <div class="fn-swatches">
      <span class="fn-swatch fn-a">teal</span>
      <span class="fn-swatch fn-b">tomato</span>
      <span class="fn-swatch fn-c">purple</span>
    </div>
    <div class="fn-pull"><div class="fn-pull-card">margin-top: --negate(1rem)</div></div>`));
  const range = qs<HTMLInputElement>(host, `#${id}`);
  const out = qs<HTMLOutputElement>(host, 'output');
  const sw = qs(host, '.fn-swatches');
  range.addEventListener('input', () => {
    out.value = `${range.value}%`;
    sw.style.setProperty('--amount', `${range.value}%`);
  });
}
