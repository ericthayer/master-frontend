import { fragment } from '../lib/dom.js';

const CARDS = ['Discover', 'Define', 'Design', 'Develop', 'Deliver', 'Measure'];

export function mount(host: HTMLElement): void {
  const cards = CARDS.map((c) => `<li class="sta-track"><div class="sta-card">${c}</div></li>`).join('');
  host.append(fragment(`
    <div class="sta-scroller" tabindex="0" role="region" aria-label="Cards that animate on scroll">
      <p class="demo-hint">Scroll down inside this box ↓</p>
      <ul>${cards}</ul>
    </div>`));
}
