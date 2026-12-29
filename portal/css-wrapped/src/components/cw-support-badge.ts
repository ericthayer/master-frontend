/** <cw-support-badge>: shows whether the reader's browser runs a feature. */
import type { Support } from '../types.js';

const COPY: Record<Support, { readonly text: string; readonly hint: string }> = {
  yes: { text: 'Runs in this browser', hint: 'Your browser supports this feature.' },
  no: { text: 'Not in this browser yet', hint: 'Your browser does not support this yet. You will see the fallback.' },
  unknown: { text: 'Can’t auto-detect', hint: 'This feature changes behavior without new syntax, so try the demo to see.' },
};

export class CwSupportBadge extends HTMLElement {
  static observedAttributes = ['state'];

  attributeChangedCallback(): void {
    this.#render();
  }

  connectedCallback(): void {
    this.#render();
  }

  #render(): void {
    const state = this.#state();
    const copy = COPY[state];
    this.textContent = copy.text;
    this.title = copy.hint;
  }

  #state(): Support {
    const value = this.getAttribute('state');
    return value === 'yes' || value === 'no' ? value : 'unknown';
  }
}

customElements.define('cw-support-badge', CwSupportBadge);

declare global {
  interface HTMLElementTagNameMap {
    'cw-support-badge': CwSupportBadge;
  }
}
