import { fragment, qs, uid } from '../lib/dom.js';
import { bindStyle } from '../lib/controls.js';

const TEXT = [
  'Print designers have used columns for centuries because short lines are easy to follow. On screens, columns had a flaw: a tall set forced you to scroll down, then all the way back up.',
  'Wrapping fixes that. Each row of columns has a set height, and the text carries on in a new row underneath.',
  'Change the height with the slider. Shorter rows mean more of them, and you always read left to right, then down.',
  'The line between rows is a gap decoration, another feature from the 2026 list.',
];

export function mount(host: HTMLElement): void {
  const id = uid('cwm');
  host.append(fragment(`
    <div class="demo-controls">
      <label for="${id}">column-height</label><input type="range" id="${id}" min="6" max="18" value="9"><output for="${id}"></output>
    </div>
    <div class="cwm-article">${TEXT.map((t) => `<p>${t}</p>`).join('')}</div>`));
  bindStyle(qs<HTMLInputElement>(host, 'input'), qs(host, '.cwm-article'), '--h', 'rem', qs<HTMLOutputElement>(host, 'output'));
}
