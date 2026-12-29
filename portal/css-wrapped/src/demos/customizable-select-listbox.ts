import { createLog, fragment, qs, uid } from '../lib/dom.js';

const GROUPS = [
  { name: 'Layout & color', items: [['border-shape', 'Custom geometric borders'], ['contrast-color()', 'Readable text, automatically'], ['Gap decorations', 'Lines between grid cells']] },
  { name: 'Motion', items: [['Scroll triggers', 'Animate on scroll, in CSS'], ['Scoped view transitions', 'Animate just one part']] },
] as const;

export function mount(host: HTMLElement): void {
  const id = uid('lb');
  const groups = GROUPS.map(
    (g) => `<optgroup label="${g.name}"><legend>${g.name}</legend>${g.items
      .map(([t, d], i) => `<option value="${t}"${i === 0 ? ' selected' : ''}><span class="lb-copy"><span class="lb-title">${t}</span><span class="lb-desc">${d}</span></span></option>`)
      .join('')}</optgroup>`,
  ).join('');
  host.append(fragment(`
    <label for="${id}" class="demo-hint">Pick the features you want to learn (multi-select)</label>
    <select id="${id}" class="lb-select" multiple size="7">${groups}</select>`));
  const log = createLog(host, 'Selected features', 1);
  const select = qs<HTMLSelectElement>(host, 'select');
  const report = (): void => log(`Selected: ${Array.from(select.selectedOptions, (o) => o.value).join(', ') || 'none'}`);
  select.addEventListener('change', report);
  report();
}
