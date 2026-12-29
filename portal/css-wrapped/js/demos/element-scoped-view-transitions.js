import { fragment, qs, qsa, uid } from '../lib/dom.js';
const ITEMS = ['Audit', 'Wireframes', 'Tokens', 'Icons', 'Motion', 'QA'];
export function mount(host) {
    const pop = uid('esv');
    host.append(fragment(`
    <div class="demo-controls">
      <button class="btn btn--primary" type="button" data-act="shuffle">Reorder list</button>
      <button class="btn" type="button" popovertarget="${pop}">Toggle popover</button>
      <button class="btn" type="button" data-act="count">Clicks: 0</button>
    </div>
    <ul class="esv-list" tabindex="0" aria-label="Task list">${ITEMS.map((i) => `<li>${i}</li>`).join('')}</ul>
    <div id="${pop}" popover="manual" class="esv-pop">I stay on top while the list animates.</div>
    <p class="demo-hint">The counter button keeps responding during the animation.</p>`));
    const list = qs(host, '.esv-list');
    const counter = qs(host, '[data-act="count"]');
    let clicks = 0;
    counter.addEventListener('click', () => {
        clicks += 1;
        counter.textContent = `Clicks: ${clicks}`;
    });
    const shuffle = () => {
        const items = qsa(list, 'li');
        for (let i = items.length - 1; i > 0; i -= 1) {
            const j = Math.floor(Math.random() * (i + 1));
            const a = items[i];
            const b = items[j];
            if (a && b)
                [items[i], items[j]] = [b, a];
        }
        list.append(...items);
    };
    qs(host, '[data-act="shuffle"]').addEventListener('click', () => {
        if (typeof list.startViewTransition === 'function')
            list.startViewTransition(shuffle);
        else if (typeof document.startViewTransition === 'function')
            document.startViewTransition(shuffle);
        else
            shuffle();
    });
}
