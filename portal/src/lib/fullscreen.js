// @ts-check
import { h, icon } from "./dom.js";

const EXPAND = "M4 9V4h5|M15 4h5v5|M20 15v5h-5|M9 20H4v-5";
const COLLAPSE = "M9 4v5H4|M15 4v5h5|M15 20v-5h5|M9 20v-5H4";

/**
 * Toggle button (aria-pressed, constant label) that expands `target` to fill the window (a CSS overlay, so it works the same on
 * iOS, where the Fullscreen API is not available for elements). Esc closes it unless focus
 * is inside an editor, where Esc already means "leave the editor".
 * @param {HTMLElement} target
 * @returns {{ button: HTMLButtonElement, exit: () => void }}
 */
export function createFullscreenToggle(target) {
  const button = /** @type {HTMLButtonElement} */ (h("button", { type: "button", class: "btn btn--ghost", "aria-pressed": "false" }));

  /** @param {boolean} on @returns {void} */
  const paint = (on) => {
    button.setAttribute("aria-pressed", String(on));
    button.replaceChildren(icon(on ? COLLAPSE : EXPAND), "Full screen");
  };

  /** @param {KeyboardEvent} event @returns {void} */
  const onKey = (event) => {
    if (event.key !== "Escape" || event.defaultPrevented) return;
    if (event.target instanceof HTMLTextAreaElement) return;
    set(false);
    button.focus();
  };

  /** @param {boolean} on @returns {void} */
  const set = (on) => {
    if (on === target.hasAttribute("data-full")) return;
    target.toggleAttribute("data-full", on);
    document.documentElement.classList.toggle("has-full", on);
    if (on) document.addEventListener("keydown", onKey);
    else document.removeEventListener("keydown", onKey);
    paint(on);
  };

  button.addEventListener("click", () => set(!target.hasAttribute("data-full")));
  paint(false);
  return { button, exit: () => set(false) };
}
