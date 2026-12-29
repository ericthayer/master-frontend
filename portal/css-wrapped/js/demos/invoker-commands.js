import { createLog, fragment, qs, qsa, uid } from '../lib/dom.js';
export function mount(host, support) {
    const dialogId = uid('ic-dialog');
    const cardId = uid('ic-card');
    host.append(fragment(`
    <div class="demo-controls">
      <button class="btn btn--primary" commandfor="${dialogId}" command="show-modal">Show dialog</button>
      <button class="btn" commandfor="${cardId}" command="--celebrate">Send “--celebrate”</button>
    </div>
    <div class="ic-card demo-box" id="${cardId}">I listen for a custom command.</div>
    <dialog id="${dialogId}" aria-labelledby="${dialogId}-t">
      <h4 id="${dialogId}-t">Opened with HTML</h4>
      <p>No click handler opened this dialog.</p>
      <button class="btn" commandfor="${dialogId}" command="close">Close</button>
    </dialog>`));
    const log = createLog(host, 'Command log');
    const card = qs(host, `#${cardId}`);
    card.addEventListener('command', (event) => {
        const { command } = event;
        log(`command event: ${command}`);
        if (command === '--celebrate') {
            card.classList.remove('is-celebrating');
            void card.offsetWidth;
            card.classList.add('is-celebrating');
        }
    });
    if (support === 'yes')
        return;
    // Fallback: mimic the attributes with a click handler, as the polyfill does.
    for (const button of qsa(host, 'button[commandfor]')) {
        button.addEventListener('click', () => {
            const target = document.getElementById(button.getAttribute('commandfor') ?? '');
            const command = button.getAttribute('command') ?? '';
            if (target instanceof HTMLDialogElement && command === 'show-modal')
                target.showModal();
            else if (target instanceof HTMLDialogElement && command === 'close')
                target.close();
            else if (target && command.startsWith('--')) {
                const evt = new Event('command');
                Object.defineProperty(evt, 'command', { value: command });
                target.dispatchEvent(evt);
            }
        });
    }
}
