import { card, esc, footer, page } from './shared.mjs';

export function landingPage(categories, features) {
  const inCategory = (id) => features.filter((f) => f.category === id);
  const body = `<a class="skip-link" href="#features">Skip to features</a>
<cw-gallery class="shell">
  <header class="page-head">
    <nav class="page-crumbs" aria-label="Breadcrumb">
      <a href="../">Frontend Academy</a>
      <span aria-hidden="true">/</span>
      <span aria-current="page">CSS Wrapped playground</span>
    </nav>
    <p class="eyebrow">${features.length} features, ${features.length} live demos</p>
    <h1>What’s new in CSS, 2025–2026</h1>
    <p class="page-lede">Pick a picture to see what a feature does, try it live, and learn where you’d use it. The list comes from Chrome’s <a href="https://chrome.dev/css-wrapped-2025/">CSS Wrapped 2025</a> and <a href="https://chrome.dev/css-wrapped-2026/">2026</a>.</p>
    <p class="page-summary" data-slot="summary">Checking what your browser runs…</p>
  </header>

  <form class="filters" role="search" aria-label="Filter features">
    <fieldset class="segmented">
      <legend class="visually-hidden">Year</legend>
      <label><input type="radio" name="year" value="all" checked> All</label>
      <label><input type="radio" name="year" value="2026"> 2026</label>
      <label><input type="radio" name="year" value="2025"> 2025</label>
    </fieldset>
    <label class="filters-search"><span class="visually-hidden">Search features</span>
      <input type="search" name="q" placeholder="Search, e.g. scroll or color" autocomplete="off"></label>
    <label class="filters-check"><input type="checkbox" name="runs"> Only what runs here</label>
    <p class="filters-count" data-slot="count" aria-live="polite"></p>
  </form>

  <main id="features" tabindex="-1">
${categories.map((category) => `    <section class="category" data-category="${category.id}" aria-labelledby="${category.id}">
      <header class="category-head">
        <p class="category-year">${category.year}</p>
        <h2 id="${category.id}">${esc(category.title)}</h2>
        <p>${esc(category.blurb)}</p>
      </header>
      <ul class="card-grid" role="list">
${inCategory(category.id).map((f) => card(f, { base: '' })).join('\n')}
      </ul>
    </section>`).join('\n')}
  </main>
  <div id="features-end"></div>
  ${footer}
</cw-gallery>`;
  return page({
    base: '',
    title: 'CSS Wrapped 2025–2026 playground · Frontend Academy',
    description: 'A visual gallery of every CSS and UI feature from Chrome’s CSS Wrapped 2025 and 2026. Each one has a live demo, plain-language notes and a support check for your browser.',
    styles: ['landing.css'],
    script: 'gallery.js',
    body,
  });
}
