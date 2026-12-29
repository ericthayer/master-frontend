import { fragment, qs, uid } from '../lib/dom.js';

export function mount(host: HTMLElement): void {
  const id = uid('sal');
  host.append(fragment(`
    <div class="demo-controls">
      <label for="${id}">scroll-axis-lock</label>
      <select id="${id}"><option>none</option><option>auto</option></select>
      <output for="${id}">x 0 · y 0</output>
    </div>
    <div class="sal-board" tabindex="0" role="region" aria-label="Board that scrolls in both directions"><div class="sal-canvas"><span>Drag or two-finger scroll in circles</span></div></div>
    <p class="demo-hint">Needs a touchscreen or trackpad. A mouse wheel only scrolls one axis at a time.</p>`));
  const board = qs(host, '.sal-board');
  const select = qs<HTMLSelectElement>(host, 'select');
  const out = qs<HTMLOutputElement>(host, 'output');
  const apply = (): void => board.style.setProperty('scroll-axis-lock', select.value);
  select.addEventListener('change', apply);
  board.addEventListener('scroll', () => { out.value = `x ${Math.round(board.scrollLeft)} · y ${Math.round(board.scrollTop)}`; }, { passive: true });
  apply();
}
