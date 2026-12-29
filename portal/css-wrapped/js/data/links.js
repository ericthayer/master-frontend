export function wrapped(year, id) {
    return { label: `CSS Wrapped ${year} section`, href: `https://chrome.dev/css-wrapped-${year}/#${id}` };
}
export function mdn(path) {
    return { label: 'MDN reference', href: `https://developer.mozilla.org/docs/${path}` };
}
export function blog(href) {
    return { label: 'Chrome for Developers', href };
}
export function pen(href) {
    return { label: 'Chrome DevRel demo', href };
}
