import { fragment, qs, uid } from '../lib/dom.js';

const SLIDES = ['Overview', 'Specs', 'Reviews'];

export function mount(host: HTMLElement): void {
  const id = uid('smg');
  host.append(fragment(`
    <div class="demo-controls">
      <label for="${id}">Marker mode</label>
      <select id="${id}"><option>tabs</option><option>links</option></select>
    </div>
    <ul class="smg-carousel" data-mode="tabs">${SLIDES.map((s) => `<li class="smg-slide" data-label="${s}"><strong>${s}</strong><button class="btn" type="button">Button in ${s}</button></li>`).join('')}</ul>
    <p class="demo-hint">Click a marker, then use <kbd>Tab</kbd> and <kbd>→</kbd>. In tabs mode the markers are one Tab stop and buttons on hidden slides are skipped.</p>`));
  const select = qs<HTMLSelectElement>(host, 'select');
  const carousel = qs(host, '.smg-carousel');
  select.addEventListener('change', () => { carousel.dataset['mode'] = select.value; });
}
