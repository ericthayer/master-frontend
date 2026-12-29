import { card, esc, footer, page } from './shared.mjs';

const LANG = { css: 'CSS', html: 'HTML', js: 'JavaScript' };
const items = (list) => list.map((text) => `<li>${esc(text)}</li>`).join('\n        ');

export function featurePage(feature, previous, next, tokenize) {
  const base = '../../';
  const highlighted = (sample) => tokenize(sample.source, sample.lang)
    .map(({ kind, text }) => (kind === 'plain' ? esc(text) : `<span class="tok-${kind}">${esc(text)}</span>`)).join('');
  const code = feature.code.map((sample) => `<cw-code-block>
        <div class="code-head"><span class="code-lang">${LANG[sample.lang]}</span></div>
        <pre tabindex="0" role="region" aria-label="${LANG[sample.lang]} example"><code>${highlighted(sample)}</code></pre>
      </cw-code-block>`).join('\n      ');

  const body = `<a class="skip-link" href="#content">Skip to content</a>
<div class="shell">
  <nav class="page-crumbs" aria-label="Breadcrumb">
    <a href="${base}../">Frontend Academy</a>
    <span aria-hidden="true">/</span>
    <a href="${base}#card-${feature.id}" data-back>CSS Wrapped playground</a>
    <span aria-hidden="true">/</span>
    <span aria-current="page">${esc(feature.title)}</span>
  </nav>

  <main id="content" class="feature" tabindex="-1" data-category="${feature.category}">
    <header class="hero" id="hero">
      <div class="media">${feature.art}</div>
      <div class="hero-text">
        <p class="hero-category">${esc(feature.categoryTitle)}, ${feature.year}</p>
        <h1>${esc(feature.title)}</h1>
        <p class="hero-tagline">${esc(feature.tagline)}</p>
        <p class="hero-meta"><cw-support-badge feature="${feature.id}"></cw-support-badge>${feature.shipped ? `<span>${esc(feature.shipped)}</span>` : ''}</p>
      </div>
    </header>

    <section class="try" aria-labelledby="try-title">
      <h2 id="try-title">Try it</h2>
      <cw-demo class="stage" feature="${feature.id}"><p class="demo-note">Loading the demo…</p></cw-demo>
      <noscript><p class="demo-note">The live demo needs JavaScript. The notes and code below work without it.</p></noscript>
    </section>

    <div class="notes">
      <section>
        <h2>What it does</h2>
        <p>${esc(feature.what)}</p>
      </section>
      <section>
        <h2>Why it matters</h2>
        <p>${esc(feature.why)}</p>
      </section>
      <section>
        <h2>Where you’d use it</h2>
        <ul>
        ${items(feature.detail.uses)}
        </ul>
      </section>
      <section>
        <h2>Good to know</h2>
        <ul>
        ${items(feature.detail.notes)}
        </ul>
      </section>
      <section>
        <h2>In browsers without it</h2>
        <p>${esc(feature.fallback)}</p>
      </section>
      <section class="ask">
        <h2>Ask your engineer</h2>
        <p>“${esc(feature.detail.ask)}”</p>
      </section>
    </div>

    <section class="code" aria-labelledby="code-title">
      <h2 id="code-title">The code</h2>
      ${code}
    </section>

    <section class="more" aria-labelledby="more-title">
      <h2 id="more-title">Learn more</h2>
      <ul class="more-links">
        ${feature.links.map((link) => `<li><a href="${esc(link.href)}">${esc(link.label)}</a></li>`).join('\n        ')}
      </ul>
    </section>
  </main>

  <nav class="pager" aria-label="More features">
    <div class="pager-cards">
${card(previous, { base, heading: 'h2', eyebrow: 'Previous', id: false, tag: 'div' })}
${card(next, { base, heading: 'h2', eyebrow: 'Next', id: false, tag: 'div' })}
    </div>
    <a class="btn" href="${base}#card-${feature.id}" data-back>Back to all features</a>
  </nav>
  ${footer}
</div>`;
  return page({
    base,
    title: `${feature.title} · CSS Wrapped playground`,
    description: `${feature.tagline} ${feature.what}`,
    styles: ['feature.css', `demos/${feature.category}.css`],
    script: 'feature.js',
    rootAttrs: ` data-feature="${feature.id}"`,
    // Holds the first frame until the artwork is parsed, so the card has something to grow into.
    head: '<link rel="expect" href="#try-title" blocking="render" media="(prefers-reduced-motion: no-preference)">\n',
    body,
  });
}
