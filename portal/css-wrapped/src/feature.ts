/** Entry point for a feature page. */
import { qsa } from './lib/dom.js';
import './components/cw-support-badge.js';
import './components/cw-code-block.js';
import './components/cw-demo.js';

/** Keeps the landing page's filters when the reader goes back with a link. */
try {
  const filters = sessionStorage.getItem('cw-filters') ?? '';
  for (const link of qsa<HTMLAnchorElement>(document, 'a[data-back]')) link.search = filters;
} catch {
  /* Storage can be blocked. The links then open the full list. */
}
