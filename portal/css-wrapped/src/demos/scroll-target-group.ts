import { fragment, uid } from '../lib/dom.js';

const SECTIONS = ['Brief', 'Research', 'Sketches', 'Prototype', 'Handoff'];

export function mount(host: HTMLElement): void {
  const base = uid('stg');
  const links = SECTIONS.map((s, i) => `<li><a href="#${base}-${i}">${s}</a></li>`).join('');
  const sections = SECTIONS.map(
    (s, i) => `<section id="${base}-${i}" class="stg-section"><h4>${s}</h4><p>Scroll this panel. The matching link on the left lights up while this section is in view.</p></section>`,
  ).join('');
  host.append(fragment(`
    <div class="stg-layout">
      <nav class="stg-toc" aria-label="Project steps"><ul>${links}</ul></nav>
      <div class="stg-scroller" tabindex="0" aria-label="Project steps content">${sections}</div>
    </div>`));
}
