import { hasProp, supportsDecl, yesNo } from '../lib/support.js';
import { wrapped } from './links.js';
const cat = 'foundational-ui-components';
export const ui2026 = [
    {
        id: 'focusgroup',
        year: 2026,
        category: cat,
        title: 'focusgroup',
        tagline: 'Arrow-key navigation for toolbars and tabs, with one attribute.',
        what: 'Add focusgroup="toolbar" to a container and the browser turns its buttons into a single Tab stop with arrow-key movement inside, remembering the last one you used.',
        why: 'Toolbars, tab lists and radio groups get the keyboard behavior accessibility guidelines ask for, without a custom script per component.',
        code: [
            { lang: 'html', source: '<div focusgroup="toolbar wrap" aria-label="Text formatting">\n  <button type="button" aria-pressed="false">Bold</button>\n  <button type="button" aria-pressed="false">Italic</button>\n  <button type="button" aria-pressed="false">Underline</button>\n</div>\n\n<div focusgroup="radiogroup wrap nomemory" aria-label="Alignment">\n  <button type="button" aria-checked="true" focusgroupstart>Left</button>\n  <button type="button" aria-checked="false">Center</button>\n</div>' },
        ],
        fallback: 'Every button is its own Tab stop and arrows do nothing. This demo adds a small roving-tabindex script instead, as the CSS Wrapped page recommends.',
        detect: () => yesNo(hasProp(globalThis.HTMLElement?.prototype, 'focusGroup')),
        links: [wrapped(2026, 'focusgroup'), { label: 'focusgroup polyfill', href: 'https://github.com/microsoft/polyfills/tree/main/packages/focusgroup' }],
    },
    {
        id: 'customizable-select-listbox',
        year: 2026,
        category: cat,
        title: 'Customizable select, listbox mode',
        tagline: 'Style always-open and multi-select lists too.',
        what: 'appearance: base-select now also works on <select multiple> and <select size="5">, which render as an open list. ::checkmark lets you draw the selected state.',
        why: 'Filter panels and multi-pick lists can match your design while staying the native, accessible control.',
        code: [
            { lang: 'css', source: '.listbox {\n  appearance: base-select;\n  display: flex;\n  flex-direction: column;\n  gap: 0.35rem;\n}\n.listbox option::checkmark {\n  order: 1;\n  margin-inline-start: auto;\n  content: "";\n}\n.listbox option:checked::checkmark { content: "✓"; }' },
            { lang: 'html', source: '<select class="listbox" multiple size="6">\n  <optgroup>\n    <legend>Layout</legend>\n    <option selected>border-shape</option>\n  </optgroup>\n</select>' },
        ],
        fallback: 'You get the classic system list box, which still works with mouse, keyboard and screen readers. The badge only checks for base-select, since there is no clean test for listbox mode yet.',
        detect: () => yesNo(supportsDecl('appearance', 'base-select')),
        links: [wrapped(2026, 'customizable-select-listbox'), { label: 'CSSWG issue on detection', href: 'https://github.com/w3c/csswg-drafts/issues/14915' }],
    },
];
