import { el, fragment, qs } from '../lib/dom.js';
export function mount(host) {
    host.append(fragment(`
    <div class="demo-controls">
      <button class="btn" type="button" data-act="add">Add item</button>
      <button class="btn" type="button" data-act="remove">Remove item</button>
      <button class="btn btn--primary" type="button" data-act="replay">Replay entrance</button>
    </div>
    <ul class="tcf-list" aria-label="Staggered items"></ul>
    <p class="demo-hint">Colors spread evenly around the color wheel however many items there are.</p>`));
    const list = qs(host, '.tcf-list');
    let count = 0;
    const add = () => {
        count += 1;
        list.append(el('li', { text: `Item ${count}` }));
    };
    const fill = (n) => {
        list.replaceChildren();
        count = 0;
        for (let i = 0; i < n; i += 1)
            add();
    };
    fill(6);
    host.addEventListener('click', (event) => {
        const act = event.target.closest('[data-act]')?.dataset['act'];
        if (act === 'add' && list.children.length < 16)
            add();
        if (act === 'remove')
            list.lastElementChild?.remove();
        if (act === 'replay')
            fill(Math.max(list.children.length, 1));
    });
}
