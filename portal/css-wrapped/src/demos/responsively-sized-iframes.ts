import { el, fragment, qs, uid } from '../lib/dom.js';
import { bindStyle } from '../lib/controls.js';

const FRAME_DOC = `<!doctype html><meta name="responsive-embedded-sizing" content="allow-origins=*"><style>body{margin:0;padding:12px;font:16px/1.4 system-ui;background:#131819;color:#e4ece9}p{margin:0 0 8px;padding:10px;background:#212a2c;border-radius:6px}button{font:inherit;padding:8px 14px}</style><div id="list"><p>Comment 1</p><p>Comment 2</p><p>Comment 3</p><p>Comment 4</p></div><button>Add a comment</button><script>let n=4;document.querySelector('button').onclick=()=>{const p=document.createElement('p');p.textContent='Comment '+(++n);list.append(p);if(window.requestResize)requestResize()}<\/script>`;

export function mount(host: HTMLElement): void {
  const id = uid('rsi');
  host.append(fragment(`
    <div class="demo-controls"><label for="${id}">frame-sizing</label><select id="${id}"><option>content-height</option><option>auto</option></select></div>
    <div class="rsi-stage"></div>
    <p class="demo-hint">Add comments inside the embed. It asks for more room as it grows.</p>`));
  const frame = el('iframe', { attrs: { title: 'Embedded comment list' } });
  const select = qs<HTMLSelectElement>(host, 'select');
  bindStyle(select, frame, 'frame-sizing');
  frame.srcdoc = FRAME_DOC;
  qs(host, '.rsi-stage').append(frame);
}
