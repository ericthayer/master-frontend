import { fragment, qs, uid } from '../lib/dom.js';
export function mount(host) {
    const nestId = uid('nvt');
    host.append(fragment(`
    <div class="demo-controls">
      <button class="btn btn--primary" type="button" data-act="toggle">Toggle layout</button>
      <label><input type="checkbox" id="${nestId}" checked> Nest the photo inside the card</label>
    </div>
    <div class="nvt-stage">
      <article class="nvt-card">
        <div class="nvt-photo" aria-hidden="true">🏔️</div>
        <div class="nvt-copy"><strong>Alpine hut</strong><br>2,400 m · Open June to Sept</div>
      </article>
    </div>
    <p class="demo-hint">The transition runs slowly. Unchecked, the photo spills out of the card mid-animation.</p>`));
    const card = qs(host, '.nvt-card');
    const photo = qs(host, '.nvt-photo');
    const nest = qs(host, `#${nestId}`);
    const sync = () => { photo.classList.toggle('is-nested', nest.checked); };
    nest.addEventListener('change', sync);
    sync();
    qs(host, '[data-act="toggle"]').addEventListener('click', () => {
        const update = () => { card.classList.toggle('is-wide'); };
        if (typeof document.startViewTransition === 'function')
            document.startViewTransition(update);
        else
            update();
    });
}
