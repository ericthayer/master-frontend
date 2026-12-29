import type { Support } from '../types.js';
import { fragment, qs, uid } from '../lib/dom.js';

const SPOTS = [
  { name: 'Desk lamp', copy: 'Warm 2700K bulb, dimmable.' },
  { name: 'Notebook', copy: 'Dot grid, 120 pages.' },
  { name: 'Mug', copy: 'Holds 350 ml. Still hot.' },
] as const;

export function mount(host: HTMLElement, support: Support): void {
  const delayId = uid('ii-delay');
  const spots = SPOTS.map((s, i) => {
    const id = uid('ii');
    return `<button class="ii-spot ii-spot--${i}" interestfor="${id}" popovertarget="${id}" aria-label="${s.name}">+</button>
      <div id="${id}" popover="hint" class="ii-card"><strong>${s.name}</strong><br>${s.copy}</div>`;
  }).join('');
  host.append(fragment(`
    <div class="demo-controls">
      <label for="${delayId}">interest-delay</label>
      <input type="range" id="${delayId}" min="0" max="1.5" step="0.1" value="0.5">
      <output for="${delayId}">0.5s</output>
    </div>
    <div class="ii-scene">${spots}</div>
    <p class="demo-hint">${support === 'yes' ? 'Hover or focus a + to preview. Tab works too.' : 'Tap or click a + to open its note.'}</p>`));
  const range = qs<HTMLInputElement>(host, `#${delayId}`);
  const out = qs<HTMLOutputElement>(host, 'output');
  const scene = qs(host, '.ii-scene');
  range.addEventListener('input', () => {
    out.value = `${range.value}s`;
    scene.style.setProperty('--delay', `${range.value}s`);
  });
}
