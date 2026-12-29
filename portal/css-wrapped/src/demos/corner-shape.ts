import { fragment, qs, uid } from '../lib/dom.js';

const SHAPES = ['round', 'squircle', 'bevel', 'notch', 'scoop', 'square', 'superellipse(3)', 'superellipse(-1)'];

export function mount(host: HTMLElement): void {
  const s = uid('cs');
  const r = uid('cr');
  host.append(fragment(`
    <div class="demo-controls">
      <label for="${s}">corner-shape</label>
      <select id="${s}">${SHAPES.map((v) => `<option${v === 'squircle' ? ' selected' : ''}>${v}</option>`).join('')}</select>
      <label for="${r}">border-radius</label>
      <input type="range" id="${r}" min="0" max="60" value="40">
    </div>
    <div class="cshape-row">
      <div class="cshape-tile">Tile</div>
      <div class="cshape-tile cshape-outline">Outline</div>
    </div>`));
  const select = qs<HTMLSelectElement>(host, `#${s}`);
  const range = qs<HTMLInputElement>(host, `#${r}`);
  const row = qs(host, '.cshape-row');
  const apply = (): void => {
    row.style.setProperty('--shape', select.value);
    row.style.setProperty('--radius', `${range.value}px`);
  };
  select.addEventListener('change', apply);
  range.addEventListener('input', apply);
  apply();
}
