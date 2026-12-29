import type { FeatureLink, Year } from '../types.js';

export function wrapped(year: Year, id: string): FeatureLink {
  return { label: `CSS Wrapped ${year} section`, href: `https://chrome.dev/css-wrapped-${year}/#${id}` };
}

export function mdn(path: string): FeatureLink {
  return { label: 'MDN reference', href: `https://developer.mozilla.org/docs/${path}` };
}

export function blog(href: string): FeatureLink {
  return { label: 'Chrome for Developers', href };
}

export function pen(href: string): FeatureLink {
  return { label: 'Chrome DevRel demo', href };
}
