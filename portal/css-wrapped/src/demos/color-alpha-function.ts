import { fragment, qs, uid } from '../lib/dom.js';
import { bindStyle } from '../lib/controls.js';

const STEPS = [10, 25, 40, 55, 70, 85, 100];

export function mount(host: HTMLElement): void {
  const c = uid('al-c');
  const a = uid('al-a');
  host.append(fragment(`
    <div class="demo-controls">
      <label for="${c}">Color</label><input type="color" id="${c}" value="#ff69b4">
      <label for="${a}">Opacity</label><input type="range" id="${a}" min="0" max="100" value="50"><output for="${a}"></output>
    </div>
    <div class="al-stage">
      <div class="al-card"><span>alpha(from color / opacity)</span></div>
      <ul class="al-ramp" aria-label="Opacity steps">${STEPS.map((s) => `<li class="al-${s}"><span>${s}</span></li>`).join('')}</ul>
    </div>`));
  const stage = qs(host, '.al-stage');
  bindStyle(qs<HTMLInputElement>(host, `#${c}`), stage, '--brand');
  bindStyle(qs<HTMLInputElement>(host, `#${a}`), stage, '--a', '%', qs<HTMLOutputElement>(host, 'output'));
}
