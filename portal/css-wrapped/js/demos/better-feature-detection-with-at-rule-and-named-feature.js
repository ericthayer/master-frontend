import { el, fragment, qs } from '../lib/dom.js';
import { supportsCondition } from '../lib/support.js';
const CHECKS = [
    'at-rule(@function)',
    'at-rule(@container)',
    'at-rule(@view-transition)',
    'at-rule(@made-up-rule)',
    'named-feature(single-axis-scroll-container)',
    'named-feature(anchor-position-follows-transforms)',
];
export function mount(host) {
    host.append(fragment('<ul class="bfd-list" aria-label="Checks in this browser"></ul><p class="demo-hint">@made-up-rule doesn’t exist, so it should always say no.</p>'));
    const list = qs(host, '.bfd-list');
    for (const check of CHECKS) {
        const ok = supportsCondition(check);
        const item = el('li', { className: ok ? 'is-ok' : '' });
        item.append(el('code', { text: check }), el('strong', { text: ok ? 'Yes' : 'No' }));
        list.append(item);
    }
}
