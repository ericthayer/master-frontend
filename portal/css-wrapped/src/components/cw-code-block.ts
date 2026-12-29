/** <cw-code-block lang="css">: highlighted, copyable code sample. Source is set via `.source`. */
import type { CodeLang } from '../types.js';
import { highlight } from '../lib/highlight.js';
import { el } from '../lib/dom.js';

const LABELS: Record<CodeLang, string> = { css: 'CSS', html: 'HTML', js: 'JavaScript' };

export class CwCodeBlock extends HTMLElement {
  #source = '';
  #lang: CodeLang = 'css';

  set source(value: string) {
    this.#source = value;
    if (this.isConnected) this.#render();
  }

  set lang(value: CodeLang) {
    this.#lang = value;
  }

  connectedCallback(): void {
    this.#render();
  }

  #render(): void {
    const header = el('div', { className: 'code-head' });
    const label = el('span', { className: 'code-lang', text: LABELS[this.#lang] });
    const copy = el('button', { className: 'btn btn--ghost code-copy', text: 'Copy', attrs: { type: 'button' } });
    const status = el('span', { className: 'visually-hidden', attrs: { 'aria-live': 'polite' } });
    copy.setAttribute('aria-label', `Copy ${LABELS[this.#lang]} code`);
    copy.addEventListener('click', () => {
      void navigator.clipboard?.writeText(this.#source).then(
        () => { copy.textContent = 'Copied'; status.textContent = 'Code copied'; },
        () => { copy.textContent = 'Copy failed'; },
      );
      window.setTimeout(() => { copy.textContent = 'Copy'; }, 1600);
    });
    header.append(label, copy, status);
    const pre = el('pre', { attrs: { tabindex: '0', 'aria-label': `${LABELS[this.#lang]} example` } });
    const code = el('code');
    code.append(highlight(this.#source, this.#lang));
    pre.append(code);
    this.replaceChildren(header, pre);
  }
}

customElements.define('cw-code-block', CwCodeBlock);

declare global {
  interface HTMLElementTagNameMap {
    'cw-code-block': CwCodeBlock;
  }
}
