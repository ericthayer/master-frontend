import { createLog, fragment, qs } from '../lib/dom.js';

export function mount(host: HTMLElement): void {
  host.append(fragment(`
    <div class="cpe-stage"><button class="cpe-button" type="button">Label</button></div>
    <p class="demo-hint">Click the star, the label, then the NEW tag. Star and tag exist only in CSS.</p>`));
  const log = createLog(host, 'Click targets');
  qs(host, '.cpe-button').addEventListener('click', (event: Event) => {
    const e = event as UIEvent;
    const part = 'pseudoTarget' in e ? (e.pseudoTarget?.type ?? 'null (the button itself)') : 'not available in this browser';
    log(`pseudoTarget: ${part}`);
  });
}
