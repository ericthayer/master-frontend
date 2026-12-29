import { fragment, qs, uid } from '../lib/dom.js';
import { bindStyle } from '../lib/controls.js';

export function mount(host: HTMLElement): void {
  const x = uid('apt-x');
  const s = uid('apt-s');
  host.append(fragment(`
    <div class="demo-controls">
      <label for="${x}">translateX</label><input type="range" id="${x}" min="-90" max="90" value="60">
      <label for="${s}">scale</label><input type="range" id="${s}" min="0.6" max="1.8" step="0.1" value="1.2">
    </div>
    <div class="apt-stage"><div class="apt-anchor">Anchor</div><div class="apt-tip">Tethered label</div></div>`));
  const stage = qs(host, '.apt-stage');
  bindStyle(qs<HTMLInputElement>(host, `#${x}`), stage, '--x', 'px');
  bindStyle(qs<HTMLInputElement>(host, `#${s}`), stage, '--s');
}
