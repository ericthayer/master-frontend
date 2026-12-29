import { fragment, qsa, uid } from '../lib/dom.js';

const MODES = [
  { value: 'none', label: 'closedby="none"', copy: 'Only the Close button works.' },
  { value: 'closerequest', label: 'closedby="closerequest"', copy: 'Press Esc or use Close.' },
  { value: 'any', label: 'closedby="any"', copy: 'Press Esc, tap the backdrop, or use Close.' },
] as const;

export function mount(host: HTMLElement): void {
  const controls = MODES.map((m) => `<button class="btn" type="button" data-open="${m.value}">${m.label}</button>`).join('');
  const dialogs = MODES.map((m) => {
    const id = uid('dld');
    return `<dialog closedby="${m.value}" data-mode="${m.value}" aria-labelledby="${id}">
      <h4 id="${id}"><code>${m.label}</code></h4>
      <p>${m.copy}</p>
      <form method="dialog"><button class="btn">Close</button></form>
    </dialog>`;
  }).join('');
  host.append(fragment(`<div class="demo-controls">${controls}</div>${dialogs}
    <p class="demo-hint">Open each one and try to close it without the button.</p>`));
  for (const button of qsa<HTMLButtonElement>(host, '[data-open]')) {
    button.addEventListener('click', () => {
      host.querySelector<HTMLDialogElement>(`dialog[data-mode="${button.dataset['open'] ?? ''}"]`)?.showModal();
    });
  }
}
