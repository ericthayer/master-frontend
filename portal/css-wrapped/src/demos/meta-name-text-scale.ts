import { fragment, qs } from '../lib/dom.js';

export function mount(host: HTMLElement): void {
  host.append(fragment(`
    <div class="mts-box demo-box"><span class="mts-size"></span><span>is the base text size this page is using right now</span></div>
    <p class="demo-hint">This page has the tag switched on. Change the text size in your phone’s accessibility settings, reload, and see if the number moves. 16px is the usual default.</p>`));
  const size = qs(host, '.mts-size');
  const update = (): void => { size.textContent = getComputedStyle(document.documentElement).fontSize; };
  update();
  window.addEventListener('resize', update, { passive: true });
}
