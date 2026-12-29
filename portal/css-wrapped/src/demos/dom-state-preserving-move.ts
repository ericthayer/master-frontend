import type { Support } from '../types.js';
import { el, fragment, qs } from '../lib/dom.js';

const FRAME_DOC = `<!doctype html><style>body{margin:0;display:grid;place-items:center;height:100vh;font:600 28px/1 system-ui;background:#131819;color:#3ecf8e}small{display:block;font-size:12px;color:#93a39e;margin-top:6px;text-align:center}</style><div><span id=n>0</span><small>seconds since load</small></div><script>let t=0;setInterval(()=>{t+=.1;n.textContent=t.toFixed(1)},100)<\/script>`;

export function mount(host: HTMLElement, support: Support): void {
  host.append(fragment(`
    <div class="demo-controls">
      <button class="btn btn--primary" type="button" data-act="move">Move with moveBefore()</button>
      <button class="btn" type="button" data-act="insert">Move with insertBefore()</button>
    </div>
    <div class="dsp-slots">
      <div class="dsp-slot" data-slot="a"><span>Slot A</span></div>
      <div class="dsp-slot" data-slot="b"><span>Slot B</span></div>
    </div>
    <p class="demo-hint">The counter lives inside the iframe. Reloading resets it to 0.</p>`));
  const frame = el('iframe', { attrs: { title: 'Counter running inside an iframe' } });
  frame.srcdoc = FRAME_DOC;
  const a = qs(host, '[data-slot="a"]');
  const b = qs(host, '[data-slot="b"]');
  a.append(frame);
  const other = (): HTMLElement => (frame.parentElement === a ? b : a);
  const moveBtn = qs<HTMLButtonElement>(host, '[data-act="move"]');
  if (support !== 'yes') moveBtn.disabled = true;
  moveBtn.addEventListener('click', () => other().moveBefore?.(frame, null));
  qs(host, '[data-act="insert"]').addEventListener('click', () => other().insertBefore(frame, null));
}
