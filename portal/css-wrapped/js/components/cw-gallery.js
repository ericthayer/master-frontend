/** <cw-gallery>: filters the pre-rendered feature cards and reports how many this browser runs. */
import { el, qs, qsa } from '../lib/dom.js';
import './cw-support-badge.js';
export class CwGallery extends HTMLElement {
    #cards = [];
    connectedCallback() {
        this.#cards = qsa(this, '.card');
        this.#restore();
        this.#summarize();
        const form = qs(this, '.filters');
        form.addEventListener('input', () => this.#apply());
        form.addEventListener('submit', (event) => event.preventDefault());
        this.#apply();
    }
    #controls() {
        return {
            years: qsa(this, 'input[name="year"]'),
            runs: qs(this, 'input[name="runs"]'),
            search: qs(this, 'input[name="q"]'),
        };
    }
    /** Filters live in the URL, so coming back from a feature page keeps them. */
    #restore() {
        const params = new URLSearchParams(location.search);
        const { years, runs, search } = this.#controls();
        for (const radio of years)
            radio.checked = radio.value === (params.get('year') ?? 'all');
        if (!years.some((radio) => radio.checked) && years[0])
            years[0].checked = true;
        runs.checked = params.get('runs') === '1';
        search.value = params.get('q') ?? '';
    }
    #summarize() {
        const states = qsa(this, 'cw-support-badge').map((badge) => badge.getAttribute('state'));
        const count = (state) => states.filter((s) => s === state).length;
        qs(this, '[data-slot="summary"]').replaceChildren('Your browser runs ', el('strong', { text: `${count('yes')} of ${states.length}` }), `. Another ${count('unknown')} can’t be checked automatically, so try them yourself.`);
    }
    #apply() {
        const { years, runs, search } = this.#controls();
        const year = years.find((radio) => radio.checked)?.value ?? 'all';
        const query = search.value.trim().toLowerCase();
        let shown = 0;
        for (const card of this.#cards) {
            const visible = (year === 'all' || card.dataset['year'] === year) &&
                (!runs.checked || card.querySelector('cw-support-badge')?.getAttribute('state') === 'yes') &&
                (query === '' || (card.textContent ?? '').toLowerCase().includes(query) || card.id.includes(query));
            card.hidden = !visible;
            if (visible)
                shown += 1;
        }
        for (const section of qsa(this, '.category'))
            section.hidden = !section.querySelector('.card:not([hidden])');
        qs(this, '[data-slot="count"]').textContent =
            shown === 0 ? 'No features match. Clear the search or filters.' : `Showing ${shown} of ${this.#cards.length}`;
        const params = new URLSearchParams();
        if (year !== 'all')
            params.set('year', year);
        if (runs.checked)
            params.set('runs', '1');
        if (query)
            params.set('q', query);
        try {
            sessionStorage.setItem('cw-filters', params.size ? `?${params}` : '');
        }
        catch {
            /* Storage can be blocked. Going back then shows the full list. */
        }
        const next = `${location.pathname}${params.size ? `?${params}` : ''}${location.hash}`;
        if (next !== `${location.pathname}${location.search}${location.hash}`)
            history.replaceState(history.state, '', next);
    }
}
customElements.define('cw-gallery', CwGallery);
