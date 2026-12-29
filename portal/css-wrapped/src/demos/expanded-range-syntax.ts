import { fragment, qs, uid } from '../lib/dom.js';

export function mount(host: HTMLElement): void {
  const id = uid('rng');
  host.append(fragment(`
    <div class="demo-controls">
      <label for="${id}">Chance of rain, today</label>
      <input type="range" id="${id}" min="0" max="100" value="60">
      <output for="${id}">60%</output>
    </div>
    <ul class="rng-cards">
      <li class="rng-container" data-rain="60%"><div class="rng-card"><strong>Today</strong><span>60%</span></div></li>
      <li class="rng-container" data-rain="10%"><div class="rng-card"><strong>Tue</strong><span>10%</span></div></li>
      <li class="rng-container" data-rain="85%"><div class="rng-card"><strong>Wed</strong><span>85%</span></div></li>
    </ul>
    <p class="demo-hint">Above 45% the card turns blue, above 80% it gets a storm border.</p>`));
  const range = qs<HTMLInputElement>(host, `#${id}`);
  const out = qs<HTMLOutputElement>(host, 'output');
  const first = qs(host, '.rng-container');
  range.addEventListener('input', () => {
    out.value = `${range.value}%`;
    first.dataset['rain'] = `${range.value}%`;
    qs(first, 'span').textContent = `${range.value}%`;
  });
}
