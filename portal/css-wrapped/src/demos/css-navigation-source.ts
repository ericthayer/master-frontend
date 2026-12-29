import { el, fragment, qs } from '../lib/dom.js';

export function mount(host: HTMLElement): void {
  host.append(fragment('<div class="cns-stage"></div><p class="demo-hint">Two small pages run inside this frame. Pick a card and only that picture travels to the next page.</p>'));
  qs(host, '.cns-stage').append(el('iframe', { attrs: { title: 'Two-page gallery', src: new URL('../../nav-demo/index.html', import.meta.url).href } }));
}
