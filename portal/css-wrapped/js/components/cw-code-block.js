/** <cw-code-block>: adds a copy button to a pre-rendered code sample. */
import { el } from '../lib/dom.js';
export class CwCodeBlock extends HTMLElement {
    connectedCallback() {
        const head = this.querySelector('.code-head');
        const source = this.querySelector('code')?.textContent ?? '';
        if (!head || !navigator.clipboard || head.querySelector('button'))
            return;
        const label = head.textContent?.trim() ?? '';
        const copy = el('button', { className: 'btn btn--ghost code-copy', text: 'Copy', attrs: { type: 'button', 'aria-label': `Copy ${label} code` } });
        const status = el('span', { className: 'visually-hidden', attrs: { role: 'status' } });
        const report = (text) => {
            copy.textContent = text;
            status.textContent = text;
            window.setTimeout(() => {
                copy.textContent = 'Copy';
                status.textContent = '';
            }, 1600);
        };
        copy.addEventListener('click', () => {
            void navigator.clipboard.writeText(source).then(() => report('Copied'), () => report('Copy failed'));
        });
        head.append(copy, status);
    }
}
customElements.define('cw-code-block', CwCodeBlock);
