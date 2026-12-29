import { fragment, qs, uid } from '../lib/dom.js';
import { bindStyle } from '../lib/controls.js';

export function mount(host: HTMLElement): void {
  const id = uid('mt');
  host.append(fragment(`
    <div class="demo-controls"><label for="${id}">margin-trim</label><select id="${id}"><option>block</option><option>block-start</option><option>block-end</option><option>none</option></select></div>
    <div class="mt-card"><p>First paragraph</p><p>Second paragraph</p><p>Last paragraph</p></div>
    <p class="demo-hint">The striped area is empty space. With block, only the card’s own padding is left at the edges.</p>`));
  bindStyle(qs<HTMLSelectElement>(host, 'select'), qs(host, '.mt-card'), 'margin-trim');
}
