import { fragment, qs, uid } from '../lib/dom.js';
import { bindStyle } from '../lib/controls.js';

export function mount(host: HTMLElement): void {
  const id = uid('ld');
  host.append(fragment(`
    <div class="demo-controls"><label for="${id}">color-scheme</label><select id="${id}"><option>light dark</option><option>light</option><option>dark</option></select></div>
    <div class="ld-banner">One declaration, two images</div>`));
  bindStyle(qs<HTMLSelectElement>(host, 'select'), qs(host, '.ld-banner'), 'color-scheme');
}
