import { fragment, qs, uid } from '../lib/dom.js';
import { bindStyle } from '../lib/controls.js';

const MODES = ['grow per-line-all', 'grow per-line', 'grow consistent', 'shrink', 'none'];

export function mount(host: HTMLElement): void {
  const m = uid('tf-m');
  const w = uid('tf-w');
  host.append(fragment(`
    <div class="demo-controls">
      <label for="${m}">text-fit</label><select id="${m}">${MODES.map((v) => `<option>${v}</option>`).join('')}</select>
      <label for="${w}">Box width</label><input type="range" id="${w}" min="35" max="100" value="100">
    </div>
    <div class="tf-poster">Design<br>that fits the<br>space</div>`));
  const poster = qs(host, '.tf-poster');
  bindStyle(qs<HTMLSelectElement>(host, 'select'), poster, 'text-fit');
  bindStyle(qs<HTMLInputElement>(host, 'input'), poster, '--box', '%');
}
