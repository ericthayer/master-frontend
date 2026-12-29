import { fragment } from '../lib/dom.js';

export function mount(host: HTMLElement): void {
  const paras = Array.from({ length: 10 }, (_, i) => `<p>Paragraph ${i + 1}. Keep scrolling down and the bar slides away. Scroll up a little and it returns.</p>`).join('');
  host.append(fragment(`
    <div class="sss-scroller" tabindex="0" role="region" aria-label="Article with a hiding header">
      <div class="sss-bar">Hidey bar</div>
      <div class="sss-body">${paras}</div>
    </div>`));
}
