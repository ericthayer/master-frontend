import { fragment, qs, uid } from '../lib/dom.js';
export function mount(host, support) {
    const menuId = uid('ph-menu');
    host.append(fragment(`
    <div class="demo-controls">
      <button class="btn btn--primary" type="button" data-tip="hint">Menu, then a hint</button>
      <button class="btn" type="button" data-tip="auto">Menu, then a normal popover</button>
    </div>
    <div class="ph-stage">
      <span class="ph-menu-anchor">Menu opens here</span>
      <span class="ph-tip-anchor">Tip opens here</span>
    </div>
    <div id="${menuId}" popover class="ph-menu"><strong>Menu</strong><br>Edit · Duplicate · Delete</div>
    <div popover="hint" class="ph-tip" data-kind="hint">Hint: the menu stays open</div>
    <div popover="auto" class="ph-tip" data-kind="auto">Normal popover: the menu closed</div>
    <p class="demo-hint">A second after the menu opens, a tip appears. Only the hint leaves the menu alone. Tap outside to close.</p>`));
    const menu = qs(host, '.ph-menu');
    let timer = 0;
    for (const kind of ['hint', 'auto']) {
        const tip = qs(host, `[data-kind="${kind}"]`);
        qs(host, `[data-tip="${kind}"]`).addEventListener('click', () => {
            window.clearTimeout(timer);
            if (!menu.matches(':popover-open'))
                menu.showPopover();
            timer = window.setTimeout(() => {
                if (tip.isConnected && !tip.matches(':popover-open'))
                    tip.showPopover();
                // Without hint support the tip is "manual", so nothing else would close it.
                if (kind === 'hint' && support !== 'yes')
                    window.setTimeout(() => tip.hidePopover(), 4000);
            }, 1000);
        });
    }
}
