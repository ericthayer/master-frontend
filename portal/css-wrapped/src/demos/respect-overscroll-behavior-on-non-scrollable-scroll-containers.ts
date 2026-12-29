import { fragment, qs, uid } from '../lib/dom.js';

export function mount(host: HTMLElement): void {
  const fix = uid('osb');
  host.append(fragment(`
    <div class="demo-controls">
      <button class="btn btn--primary" type="button" data-act="open">Open modal</button>
      <label><input type="checkbox" id="${fix}" checked> Contain scrolling</label>
    </div>
    <dialog class="osb-dialog" aria-labelledby="${fix}-t">
      <h4 id="${fix}-t">Try to scroll the page</h4>
      <p>Scroll or swipe over this box and over the dark area around it. With containment on, the page behind stays put.</p>
      <form method="dialog"><button class="btn">Close</button></form>
    </dialog>
    <p class="demo-hint">Close it, untick the box, and open it again to compare.</p>`));
  const dialog = qs<HTMLDialogElement>(host, 'dialog');
  const check = qs<HTMLInputElement>(host, `#${fix}`);
  qs(host, '[data-act="open"]').addEventListener('click', () => {
    dialog.classList.toggle('is-contained', check.checked);
    dialog.showModal();
  });
}
