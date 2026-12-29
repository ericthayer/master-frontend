import { fragment, qsa } from '../lib/dom.js';
/** Minimal roving tabindex, used only where focusgroup is missing. */
function rove(group) {
    const items = qsa(group, 'button');
    const start = items.find((b) => b.hasAttribute('focusgroupstart')) ?? items[0];
    for (const item of items)
        item.tabIndex = item === start ? 0 : -1;
    group.addEventListener('keydown', (event) => {
        const keys = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
        const step = keys[event.key];
        const current = items.indexOf(document.activeElement);
        if (step === undefined || current < 0)
            return;
        event.preventDefault();
        const next = items[(current + step + items.length) % items.length];
        if (!next)
            return;
        for (const item of items)
            item.tabIndex = -1;
        next.tabIndex = 0;
        next.focus();
    });
}
export function mount(host, support) {
    host.append(fragment(`
    <div class="fg-toolbar">
      <div focusgroup="toolbar wrap" aria-label="Text formatting" class="fg-group" role="toolbar">
        <button type="button" aria-pressed="false"><b>B</b><span class="visually-hidden"> Bold</span></button>
        <button type="button" aria-pressed="false"><i>I</i><span class="visually-hidden"> Italic</span></button>
        <button type="button" aria-pressed="false"><u>U</u><span class="visually-hidden"> Underline</span></button>
      </div>
      <div focusgroup="radiogroup wrap nomemory" aria-label="Text alignment" class="fg-group" role="radiogroup">
        <button type="button" aria-checked="true" focusgroupstart role="radio">Left</button>
        <button type="button" aria-checked="false" role="radio">Center</button>
        <button type="button" aria-checked="false" role="radio">Right</button>
      </div>
    </div>
    <p class="demo-hint">Press <kbd>Tab</kbd> to jump between the two groups and <kbd>←</kbd> <kbd>→</kbd> to move inside one.</p>`));
    for (const group of qsa(host, '[focusgroup]')) {
        if (support !== 'yes')
            rove(group);
        group.addEventListener('click', (event) => {
            const button = event.target.closest('button');
            if (!button)
                return;
            if (button.hasAttribute('aria-pressed')) {
                button.setAttribute('aria-pressed', String(button.getAttribute('aria-pressed') !== 'true'));
            }
            else {
                for (const b of qsa(group, 'button'))
                    b.setAttribute('aria-checked', String(b === button));
            }
        });
    }
}
