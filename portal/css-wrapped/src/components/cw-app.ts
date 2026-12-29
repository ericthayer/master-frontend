/** <cw-app>: renders the summary, filters, table of contents and every feature card. */
import type { Category, Feature, Year } from '../types.js';
import { el, qs, qsa } from '../lib/dom.js';
import type { CwFeatureCard } from './cw-feature-card.js';
import './cw-feature-card.js';

type YearFilter = 'all' | `${Year}`;

interface Filters {
  year: YearFilter;
  runnableOnly: boolean;
  query: string;
}

export class CwApp extends HTMLElement {
  #features: readonly Feature[] = [];
  #categories: readonly Category[] = [];
  #cards: CwFeatureCard[] = [];
  #filters: Filters = { year: 'all', runnableOnly: false, query: '' };

  setData(categories: readonly Category[], features: readonly Feature[]): void {
    this.#categories = categories;
    this.#features = features;
    this.#render();
  }

  #render(): void {
    const list = qs(this, '[data-slot="features"]');
    const toc = qs(this, '[data-slot="toc"]');
    list.replaceChildren();
    toc.replaceChildren();
    this.#cards = [];

    for (const year of [2025, 2026] as const) {
      const yearSection = el('section', { className: 'year', attrs: { 'aria-labelledby': `y${year}`, 'data-year': String(year) } });
      yearSection.append(el('h2', { className: 'year-title', text: `CSS Wrapped ${year}`, attrs: { id: `y${year}` } }));
      const tocYear = el('li');
      tocYear.append(el('a', { text: String(year), attrs: { href: `#y${year}` } }));
      const tocCats = el('ul');

      for (const cat of this.#categories.filter((c) => c.year === year)) {
        const items = this.#features.filter((f) => f.category === cat.id);
        const catSection = el('section', { className: 'category', attrs: { 'aria-labelledby': cat.id, 'data-category': cat.id } });
        const head = el('header', { className: 'category-head' });
        head.append(el('h2', { className: 'category-title', text: cat.title, attrs: { id: cat.id } }), el('p', { text: cat.blurb }));
        const grid = el('div', { className: 'feature-list' });
        for (const feature of items) {
          const card = el('cw-feature-card');
          card.feature = feature;
          this.#cards.push(card);
          grid.append(card);
        }
        catSection.append(head, grid);
        yearSection.append(catSection);

        const li = el('li');
        li.append(el('a', { text: `${cat.title} (${items.length})`, attrs: { href: `#${cat.id}` } }));
        tocCats.append(li);
      }
      tocYear.append(tocCats);
      toc.append(tocYear);
      list.append(yearSection);
    }

    this.#renderSummary();
    this.#wireControls();
    this.#apply();
    this.#revealHash();
  }

  #renderSummary(): void {
    const summary = qs(this, '[data-slot="summary"]');
    const runs = this.#cards.filter((c) => c.support === 'yes').length;
    const unknown = this.#cards.filter((c) => c.support === 'unknown').length;
    const total = this.#cards.length;
    const meter = el('meter', { attrs: { min: '0', max: String(total), value: String(runs), 'aria-labelledby': 'support-summary' } });
    const text = el('p', { attrs: { id: 'support-summary' } });
    text.append(
      'Your browser runs ',
      el('strong', { text: `${runs} of ${total}` }),
      ` features. ${unknown} can’t be detected automatically, so try those by hand.`,
    );
    summary.replaceChildren(text, meter);
  }

  #wireControls(): void {
    for (const radio of qsa<HTMLInputElement>(this, 'input[name="year"]')) {
      radio.addEventListener('change', () => {
        if (radio.checked) this.#update({ year: radio.value as YearFilter });
      });
    }
    const runnable = qs<HTMLInputElement>(this, '#runnable-only');
    runnable.addEventListener('change', () => this.#update({ runnableOnly: runnable.checked }));
    const search = qs<HTMLInputElement>(this, '#feature-search');
    search.addEventListener('input', () => this.#update({ query: search.value.trim().toLowerCase() }));
  }

  #update(patch: Partial<Filters>): void {
    this.#filters = { ...this.#filters, ...patch };
    this.#apply();
  }

  #apply(): void {
    const { year, runnableOnly, query } = this.#filters;
    let shown = 0;
    for (const card of this.#cards) {
      const visible =
        (year === 'all' || card.dataset['year'] === year) &&
        (!runnableOnly || card.support === 'yes') &&
        (query === '' || (card.dataset['search'] ?? '').includes(query));
      card.hidden = !visible;
      if (visible) shown += 1;
    }
    for (const section of qsa(this, '.category')) {
      section.hidden = qsa(section, 'cw-feature-card').every((c) => c.hidden);
    }
    for (const section of qsa(this, '.year')) {
      section.hidden = qsa(section, '.category').every((c) => c.hidden);
    }
    qs(this, '[data-slot="count"]').textContent =
      shown === 0 ? 'No features match. Clear the search or filters.' : `Showing ${shown} of ${this.#cards.length} features`;
  }

  #revealHash(): void {
    const id = decodeURIComponent(location.hash.slice(1));
    if (!id) return;
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
  }
}

customElements.define('cw-app', CwApp);

declare global {
  interface HTMLElementTagNameMap {
    'cw-app': CwApp;
  }
}
