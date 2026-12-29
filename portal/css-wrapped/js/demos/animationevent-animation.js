import { createLog, fragment, qs } from '../lib/dom.js';
export function mount(host) {
    host.append(fragment(`
    <div class="demo-controls">
      <button class="btn btn--primary" type="button" data-act="start">Start spin</button>
      <button class="btn" type="button" data-act="pause" disabled>Pause / resume</button>
    </div>
    <div class="aea-stage"><div class="aea-box"></div></div>`));
    const log = createLog(host, 'Animation events');
    const box = qs(host, '.aea-box');
    const pause = qs(host, '[data-act="pause"]');
    let current = null;
    box.addEventListener('animationstart', (event) => {
        current = event.animation ?? null;
        pause.disabled = current === null;
        log(current ? `event.animation: “${event.animationName}”, ${current.playState}` : 'event.animation is not available here');
    });
    qs(host, '[data-act="start"]').addEventListener('click', () => {
        box.classList.remove('is-spinning');
        void box.offsetWidth;
        box.classList.add('is-spinning');
    });
    pause.addEventListener('click', () => {
        if (!current)
            return;
        if (current.playState === 'paused')
            current.play();
        else
            current.pause();
        log(`now ${current.playState}`);
    });
}
