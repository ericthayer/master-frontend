import { fragment, qs, uid } from '../lib/dom.js';

export function mount(host: HTMLElement): void {
  const id = uid('tb');
  host.append(fragment(`
    <div class="demo-controls">
      <label for="${id}">text-box</label>
      <select id="${id}">
        <option value="normal">normal</option>
        <option value="trim-both cap alphabetic" selected>trim-both cap alphabetic</option>
        <option value="trim-both ex alphabetic">trim-both ex alphabetic</option>
        <option value="trim-start cap">trim-start cap</option>
      </select>
    </div>
    <div class="tb-row">
      <span class="tb-sample tb-button">Get started</span>
      <span class="tb-sample tb-heading">Hxg</span>
    </div>
    <p class="demo-hint">The dashed outline is the text’s box. Equal padding only looks equal once it’s trimmed.</p>`));
  const select = qs<HTMLSelectElement>(host, `#${id}`);
  const apply = (): void => host.style.setProperty('--tb', select.value);
  select.addEventListener('change', apply);
  apply();
}
