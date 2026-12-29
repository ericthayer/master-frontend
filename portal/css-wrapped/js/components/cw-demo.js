/** <cw-demo feature="id">: loads and mounts one live demo, with a note when the browser shows a fallback. */
import { detect } from '../lib/detectors.js';
import { el } from '../lib/dom.js';
import { demoLoaders } from '../demos/registry.js';
export class CwDemo extends HTMLElement {
    #started = false;
    connectedCallback() {
        if (this.#started)
            return;
        this.#started = true;
        void this.#mount(this.getAttribute('feature') ?? '');
    }
    async #mount(id) {
        const support = detect(id);
        const stage = el('div', { className: 'demo', attrs: { 'data-demo': id } });
        const alert = el('p', { className: 'demo-alert', text: 'Your browser doesn’t support this yet, so you’re seeing the fallback.' });
        try {
            const load = demoLoaders[id];
            if (!load)
                throw new Error('no demo found');
            const demo = await load();
            this.replaceChildren(...(support === 'no' ? [alert, stage] : [stage]));
            demo.mount(stage, support);
        }
        catch (error) {
            const reason = error instanceof Error ? error.message : 'unknown error';
            this.replaceChildren(el('p', { className: 'demo-note', text: `This demo couldn’t start in your browser (${reason}).` }));
        }
    }
}
customElements.define('cw-demo', CwDemo);
