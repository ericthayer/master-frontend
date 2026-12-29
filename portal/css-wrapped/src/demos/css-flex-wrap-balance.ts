import { fragment, qs, uid } from '../lib/dom.js';
import { bindStyle } from '../lib/controls.js';

const TAGS = ['Typography', 'Color', 'Motion', 'Layout', 'Accessibility', 'Icons', 'Tokens', 'Forms', 'Research'];

export function mount(host: HTMLElement): void {
  const m = uid('fwb-m');
  const w = uid('fwb-w');
  host.append(fragment(`
    <div class="demo-controls">
      <label for="${m}">flex-wrap</label><select id="${m}"><option>balance</option><option>wrap</option></select>
      <label for="${w}">Box width</label><input type="range" id="${w}" min="45" max="100" value="100">
    </div>
    <ul class="fwb-tags">${TAGS.map((t) => `<li>${t}</li>`).join('')}</ul>`));
  const tags = qs(host, '.fwb-tags');
  bindStyle(qs<HTMLSelectElement>(host, 'select'), tags, 'flex-wrap');
  bindStyle(qs<HTMLInputElement>(host, 'input'), tags, '--box', '%');
}
