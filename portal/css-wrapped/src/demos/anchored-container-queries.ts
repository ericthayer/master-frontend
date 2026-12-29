import { fragment, qs, uid } from '../lib/dom.js';

export function mount(host: HTMLElement): void {
  const id = uid('acq');
  host.append(fragment(`
    <div class="demo-controls">
      <label for="${id}">Move the trigger up</label>
      <input type="range" id="${id}" min="0" max="100" value="80">
    </div>
    <div class="acq-stage">
      <span class="acq-trigger">Trigger</span>
      <span class="acq-tip" role="tooltip">Arrow points at the trigger</span>
    </div>
    <p class="demo-hint">Near the top there’s no room above, so the tooltip flips below. Watch the arrow.</p>`));
  const stage = qs(host, '.acq-stage');
  const range = qs<HTMLInputElement>(host, `#${id}`);
  const apply = (): void => stage.style.setProperty('--y', `${range.value}%`);
  range.addEventListener('input', apply);
  apply();
}
