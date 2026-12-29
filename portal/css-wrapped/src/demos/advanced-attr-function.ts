import { fragment, qs, uid } from '../lib/dom.js';

export function mount(host: HTMLElement): void {
  const r = uid('attr-r');
  const c = uid('attr-c');
  host.append(fragment(`
    <div class="demo-controls">
      <label for="${r}">data-rating</label>
      <input type="range" id="${r}" min="0" max="5" step="0.5" value="3.5">
      <label for="${c}">data-color</label>
      <input type="color" id="${c}" value="#3ecf8e">
    </div>
    <div class="attr-row">
      <div class="attr-stars" data-rating="3.5" role="img" aria-label="Rated 3.5 out of 5"></div>
      <div class="attr-swatch" data-color="#3ecf8e">data-color</div>
    </div>`));
  const stars = qs(host, '.attr-stars');
  const swatch = qs(host, '.attr-swatch');
  const rating = qs<HTMLInputElement>(host, `#${r}`);
  const color = qs<HTMLInputElement>(host, `#${c}`);
  rating.addEventListener('input', () => {
    stars.dataset['rating'] = rating.value;
    stars.setAttribute('aria-label', `Rated ${rating.value} out of 5`);
  });
  color.addEventListener('input', () => { swatch.dataset['color'] = color.value; });
}
