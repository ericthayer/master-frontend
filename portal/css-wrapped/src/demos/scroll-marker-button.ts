import { fragment } from '../lib/dom.js';

const SLIDES = ['Sunrise', 'Harbor', 'Market', 'Dusk', 'Night'];

export function mount(host: HTMLElement): void {
  const items = SLIDES.map((name, i) => `<li class="smb-slide"><span>${i + 1}</span>${name}</li>`).join('');
  host.append(fragment(`
    <ul class="smb-carousel" tabindex="0" aria-label="Photo stops">${items}</ul>
    <p class="demo-hint">Use the arrows, the dots, or swipe. Tab reaches the arrows and dots.</p>`));
}
