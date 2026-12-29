/** <cw-support-badge feature="id">: checks the feature and shows whether this browser runs it. */
import type { Support } from '../types.js';
import { detect } from '../lib/detectors.js';

const COPY: Record<Support, string> = {
  yes: 'Runs here',
  no: 'Fallback here',
  unknown: 'Try it to see',
};

export class CwSupportBadge extends HTMLElement {
  connectedCallback(): void {
    const state = detect(this.getAttribute('feature') ?? '');
    this.setAttribute('state', state);
    this.textContent = COPY[state];
  }

  get state(): Support {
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
