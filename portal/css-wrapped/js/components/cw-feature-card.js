import { el, loadStyles } from '../lib/dom.js';
import { demoLoaders } from '../demos/registry.js';
import './cw-code-block.js';
import './cw-support-badge.js';
const LANG_NAMES = { css: 'CSS', html: 'HTML', js: 'JavaScript' };
let observer;
function lazyObserver() {
    observer ??= new IntersectionObserver((entries) => {
        for (const entry of entries) {
            if (!entry.isIntersecting)
                continue;
            observer?.unobserve(entry.target);
            if (entry.target instanceof CwFeatureCard)
                void entry.target.mountDemo();
        }
    }, { rootMargin: '600px 0px' });
    return observer;
}
export class CwFeatureCard extends HTMLElement {
    #feature;
    #support = 'unknown';
    #demoHost;
    #mounted = false;
    get support() {
        return this.#support;
    }
    set feature(value) {
        this.#feature = value;
        try {
            this.#support = value.detect();
        }
        catch {
            this.#support = 'unknown';
        }
        this.dataset['year'] = String(value.year);
        this.dataset['support'] = this.#support;
        this.dataset['search'] = `${value.title} ${value.tagline} ${value.what}`.toLowerCase();
        this.id = value.id;
        this.#render(value);
    }
    connectedCallback() {
        if (this.#feature && !this.#feature.explainOnly)
            lazyObserver().observe(this);
    }
    async mountDemo() {
        const feature = this.#feature;
        const host = this.#demoHost;
        if (this.#mounted || !feature || !host)
            return;
        this.#mounted = true;
        const load = demoLoaders[feature.id];
        if (!load) {
            host.replaceChildren(el('p', { className: 'demo-note', text: 'No live demo for this one. Read the code to see how it works.' }));
            return;
        }
        try {
            const [mod] = await Promise.all([load(), loadStyles(new URL(`../../styles/demos/${feature.category}.css`, import.meta.url).href)]);
            const stage = el('div', { className: 'demo', attrs: { 'data-demo': feature.id } });
            host.replaceChildren(stage);
            mod.mount(stage, this.#support);
        }
        catch (error) {
            const reason = error instanceof Error ? error.message : 'unknown error';
            host.replaceChildren(el('p', { className: 'demo-note', text: `This demo couldn’t start in your browser (${reason}).` }));
        }
    }
    #render(f) {
        const titleId = `${f.id}-title`;
        const article = el('article', { className: 'feature', attrs: { 'aria-labelledby': titleId } });
        const head = el('header', { className: 'feature-head' });
        const meta = el('p', { className: 'feature-meta' });
        meta.append(el('span', { className: 'chip chip--year', text: String(f.year) }));
        const badge = el('cw-support-badge', { attrs: { state: this.#support } });
        meta.append(badge);
        if (f.shipped)
            meta.append(el('span', { className: 'feature-shipped', text: `Shipped in ${f.shipped}` }));
        const title = el('h3', { text: f.title, attrs: { id: titleId } });
        const tagline = el('p', { className: 'feature-tagline', text: f.tagline });
        head.append(meta, title, tagline);
        const text = el('div', { className: 'feature-text' });
        text.append(this.#para('What it does', f.what), this.#para('Why it matters for design', f.why));
        const details = el('details', { className: 'feature-code' });
        details.open = true;
        const langs = [...new Set(f.code.map((c) => LANG_NAMES[c.lang]))].join(' + ');
        details.append(el('summary', { text: `The code (${langs})` }));
        for (const sample of f.code) {
            const block = el('cw-code-block');
            block.lang = sample.lang;
            block.source = sample.source;
            details.append(block);
        }
        text.append(details, this.#para('In browsers without it', f.fallback, 'feature-fallback'));
        const links = el('ul', { className: 'feature-links', attrs: { 'aria-label': `Further reading on ${f.title}` } });
        for (const link of f.links) {
            const li = el('li');
            li.append(el('a', { text: link.label, attrs: { href: link.href, rel: 'noopener' } }));
            links.append(li);
        }
        text.append(links);
        const demo = el('section', { className: 'feature-demo', attrs: { 'aria-label': `Live demo: ${f.title}` } });
        if (this.#support === 'no' && !f.explainOnly) {
            demo.append(el('p', { className: 'demo-alert', text: 'Your browser doesn’t support this yet, so the demo shows the fallback.' }));
        }
        const host = el('div', { className: 'demo-host' });
        if (f.explainOnly) {
            host.append(el('p', { className: 'demo-note', text: f.explainOnly }));
        }
        else {
            host.append(el('p', { className: 'demo-loading', text: 'Loading demo…' }));
        }
        demo.append(host);
        this.#demoHost = host;
        const body = el('div', { className: 'feature-body' });
        body.append(text, demo);
        article.append(head, body);
        this.replaceChildren(article);
    }
    #para(label, copy, className = '') {
        const p = el('p', { className });
        p.append(el('strong', { text: `${label}. ` }), copy);
        return p;
    }
}
customElements.define('cw-feature-card', CwFeatureCard);
