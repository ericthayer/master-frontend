import { fragment, qs, uid } from '../lib/dom.js';
import { bindStyle } from '../lib/controls.js';

export function mount(host: HTMLElement): void {
  const id = uid('ccl');
  host.append(fragment(`
    <div class="demo-controls"><label for="${id}">Background</label><input type="color" id="${id}" value="#6d4fd8"></div>
    <div class="ccl-stage"><span class="ccl-button">Readable label</span></div>
    <p class="demo-hint">Try pale yellow, then navy. The text switches between black and white.</p>`));
  bindStyle(qs<HTMLInputElement>(host, 'input'), qs(host, '.ccl-button'), '--brand');
}
