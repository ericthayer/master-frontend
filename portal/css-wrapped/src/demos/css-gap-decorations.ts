import { fragment, qs, uid } from '../lib/dom.js';
import { bindStyle } from '../lib/controls.js';

export function mount(host: HTMLElement): void {
  const st = uid('gd-s');
  const w = uid('gd-w');
  const i = uid('gd-i');
  const b = uid('gd-b');
  host.append(fragment(`
    <div class="demo-controls">
      <label for="${st}">Style</label><select id="${st}"><option>solid</option><option>dashed</option><option>dotted</option></select>
      <label for="${b}">rule-break</label><select id="${b}"><option>intersection</option><option>normal</option><option>none</option></select>
      <label for="${w}">Width</label><input type="range" id="${w}" min="1" max="8" value="2">
      <label for="${i}">rule-inset</label><input type="range" id="${i}" min="0" max="20" value="0">
    </div>
    <div class="gd-grid">${Array.from({ length: 9 }, (_, n) => `<span>${n + 1}</span>`).join('')}</div>`));
  const grid = qs(host, '.gd-grid');
  bindStyle(qs<HTMLSelectElement>(host, `#${st}`), grid, '--style');
  bindStyle(qs<HTMLSelectElement>(host, `#${b}`), grid, 'rule-break');
  bindStyle(qs<HTMLInputElement>(host, `#${w}`), grid, '--w', 'px');
  bindStyle(qs<HTMLInputElement>(host, `#${i}`), grid, 'rule-inset', 'px');
}
