import { fragment } from '../lib/dom.js';

const ROOMS = ['Main hall', 'Studio', 'Library', 'Garden', 'Loft', 'Annex'];

export function mount(host: HTMLElement): void {
  const head = ROOMS.map((r) => `<th scope="col">${r}</th>`).join('');
  const rows = Array.from({ length: 16 }, (_, i) => {
    const cells = ROOMS.map((_r, c) => `<td>Talk ${i * ROOMS.length + c + 1}</td>`).join('');
    return `<tr><th scope="row">${8 + Math.floor(i / 2)}:${i % 2 ? '30' : '00'}</th>${cells}</tr>`;
  }).join('');
  host.append(fragment(`
    <p class="demo-hint">Scroll the table sideways, then scroll the page. The time column and the room row both stay in view.</p>
    <div class="sas-wrapper" tabindex="0" role="region" aria-label="Conference schedule">
      <table><thead><tr><th scope="col">Time</th>${head}</tr></thead><tbody>${rows}</tbody></table>
    </div>`));
}
