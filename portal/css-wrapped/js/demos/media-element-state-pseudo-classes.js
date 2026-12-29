import { fragment, qs } from '../lib/dom.js';
import { createToneUrl } from '../lib/tone.js';
const STATES = ['playing', 'paused', 'seeking', 'buffering', 'stalled', 'muted', 'volume-locked'];
export function mount(host) {
    host.append(fragment(`
    <div class="mes-player">
      <audio controls muted loop aria-label="Quiet test tone"></audio>
      <div class="demo-controls">
        <button class="btn btn--primary" type="button" data-act="play">Play / pause</button>
        <button class="btn" type="button" data-act="mute">Mute / unmute</button>
        <button class="btn" type="button" data-act="seek">Skip 2s</button>
      </div>
      <ul class="mes-pills" aria-label="Media states">${STATES.map((s) => `<li class="mes-${s}">:${s}</li>`).join('')}</ul>
    </div>
    <p class="demo-hint">CSS alone lights the pills. The sound is a soft test tone and starts muted.</p>`));
    const audio = qs(host, 'audio');
    audio.muted = true;
    audio.src = createToneUrl();
    qs(host, '[data-act="play"]').addEventListener('click', () => {
        if (audio.paused)
            void audio.play().catch(() => undefined);
        else
            audio.pause();
    });
    qs(host, '[data-act="mute"]').addEventListener('click', () => { audio.muted = !audio.muted; });
    qs(host, '[data-act="seek"]').addEventListener('click', () => { audio.currentTime = (audio.currentTime + 2) % 8; });
}
