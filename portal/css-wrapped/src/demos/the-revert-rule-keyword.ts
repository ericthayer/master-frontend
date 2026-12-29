import { fragment, qs } from '../lib/dom.js';

export function mount(host: HTMLElement): void {
  host.append(fragment(`
    <div class="demo-controls"><label><input type="checkbox" checked> Use <code>color: revert-rule</code></label></div>
    <p class="rr-text">Base rule: this text is blue.</p>
    <p class="rr-text rr-special is-reverting">Variant: a border and its own red text, unless revert-rule rolls the color back to blue.</p>`));
  const special = qs(host, '.rr-special');
  qs<HTMLInputElement>(host, 'input').addEventListener('change', (e) => {
    special.classList.toggle('is-reverting', (e.target as HTMLInputElement).checked);
  });
}
