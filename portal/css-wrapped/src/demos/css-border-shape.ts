import { fragment, qs, uid } from '../lib/dom.js';
import { bindStyle } from '../lib/controls.js';

export function mount(host: HTMLElement): void {
  const d = uid('bsh-d');
  const s = uid('bsh-s');
  host.append(fragment(`
    <div class="demo-controls">
      <label for="${d}">Point depth</label><input type="range" id="${d}" min="0" max="60" value="28">
      <label for="${s}">border-style</label><select id="${s}"><option>dashed</option><option>solid</option><option>dotted</option><option>double</option></select>
    </div>
    <div class="bsh-stage"><div class="bsh-chevron">Step 1: Research</div><div class="bsh-circle">Circle</div></div>`));
  const stage = qs(host, '.bsh-stage');
  bindStyle(qs<HTMLInputElement>(host, 'input'), stage, '--depth', 'px');
  bindStyle(qs<HTMLSelectElement>(host, 'select'), stage, '--line');
}
