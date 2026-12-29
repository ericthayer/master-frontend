import { detect } from '../lib/detectors.js';
const COPY = {
    yes: 'Runs here',
    no: 'Fallback here',
    unknown: 'Try it to see',
};
export class CwSupportBadge extends HTMLElement {
    connectedCallback() {
        const state = detect(this.getAttribute('feature') ?? '');
        this.setAttribute('state', state);
        this.textContent = COPY[state];
    }
    get state() {
        const value = this.getAttribute('state');
        return value === 'yes' || value === 'no' ? value : 'unknown';
    }
}
customElements.define('cw-support-badge', CwSupportBadge);
