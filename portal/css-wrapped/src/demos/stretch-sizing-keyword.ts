import { fragment, qs, uid } from '../lib/dom.js';

export function mount(host: HTMLElement): void {
  const id = uid('stretch');
  host.append(fragment(`
    <div class="demo-controls">
      <label for="${id}">height</label>
      <select id="${id}">
        <option>auto</option>
        <option>100%</option>
        <option selected>stretch</option>
      </select>
    </div>
    <div class="stretch-frame"><div class="stretch-panel">Panel with a 16px margin</div></div>
    <p class="demo-hint">100% spills out of the frame by the margins. stretch fits exactly.</p>`));
  const select = qs<HTMLSelectElement>(host, `#${id}`);
  const panel = qs(host, '.stretch-panel');
  const apply = (): void => panel.style.setProperty('height', select.value);
  select.addEventListener('change', apply);
  apply();
}
