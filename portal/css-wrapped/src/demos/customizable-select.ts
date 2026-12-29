import { createLog, fragment, qs, uid } from '../lib/dom.js';

const OPTIONS = [
  { value: 'ember', icon: '🔥', name: 'Ember', desc: 'Fast and fiery' },
  { value: 'tide', icon: '🌊', name: 'Tide', desc: 'Calm, then sudden' },
  { value: 'moss', icon: '🌿', name: 'Moss', desc: 'Slow and steady' },
  { value: 'volt', icon: '⚡', name: 'Volt', desc: 'Bright and loud' },
] as const;

export function mount(host: HTMLElement): void {
  const id = uid('cs');
  const options = OPTIONS.map(
    (o) => `<option value="${o.value}"><span class="cs-icon" aria-hidden="true">${o.icon}</span><span class="cs-name">${o.name}</span><span class="cs-desc">${o.desc}</span></option>`,
  ).join('');
  host.append(fragment(`
    <label for="${id}" class="demo-hint">Pick a sidekick</label>
    <select id="${id}" class="cs-select">
      <button><selectedcontent></selectedcontent></button>
      ${options}
    </select>`));
  const log = createLog(host, 'Selected value');
  const select = qs<HTMLSelectElement>(host, 'select');
  select.addEventListener('change', () => log(`value = "${select.value}"`));
}
