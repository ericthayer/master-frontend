import { fragment } from '../lib/dom.js';

const CARDS = ['Plan', 'Draft', 'Review', 'Ship', 'Learn', 'Repeat'];

export function mount(host: HTMLElement): void {
  const cards = CARDS.map((c) => `<li class="ssq-item"><div class="ssq-card">${c}</div></li>`).join('');
  const rows = Array.from({ length: 14 }, (_, i) => `<li>Activity row ${i + 1}</li>`).join('');
  host.append(fragment(`
    <p class="demo-hint">Swipe the cards: only the snapped one is fully lit.</p>
    <ul class="ssq-scroller" tabindex="0" aria-label="Snapping cards">${cards}</ul>
    <p class="demo-hint">Scroll the list: the header gets a shadow once it is stuck.</p>
    <div class="ssq-list" tabindex="0" aria-label="Activity list">
      <div class="ssq-header"><div class="ssq-header-inner">Activity</div></div>
      <ul>${rows}</ul>
    </div>`));
}
