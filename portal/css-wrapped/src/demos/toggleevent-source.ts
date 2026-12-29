import { createLog, fragment, qs, uid } from '../lib/dom.js';

export function mount(host: HTMLElement): void {
  const id = uid('tes');
  host.append(fragment(`
    <div class="demo-controls"><button class="btn btn--primary" popovertarget="${id}">Show cookie banner</button></div>
    <div id="${id}" popover="manual" class="tes-banner" role="region" aria-label="Cookie banner">
      <p>Would you like a cookie?</p>
      <div class="demo-controls">
        <button class="btn btn--primary" id="${id}-yes" popovertarget="${id}" popovertargetaction="hide">Yes please</button>
        <button class="btn" id="${id}-no" popovertarget="${id}" popovertargetaction="hide">No thanks</button>
      </div>
    </div>`));
  const log = createLog(host, 'Toggle events');
  const banner = qs(host, `#${id}`);
  banner.addEventListener('toggle', (event: Event) => {
    const e = event as ToggleEvent;
    const source = 'source' in e ? e.source : undefined;
    const who = source instanceof HTMLElement ? `“${source.textContent?.trim() ?? ''}”` : String(source);
    log(`${e.newState}: event.source = ${who}`);
  });
}
