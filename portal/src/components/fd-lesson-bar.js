// @ts-check
import { h, icon } from "../lib/dom.js";
import { store } from "../lib/store.js";

const CHECK = "M5 12l5 5L20 7";
const RIGHT = "M5 12h14|M13 6l6 6-6 6";

/** @typedef {{ key: string; next: { href: string; title: string } | null }} LessonBarData */

/**
 * Phone-only action bar pinned to the bottom of a lesson: completion toggle and next lesson.
 * The primary style sits on the toggle first, then moves to Next once the lesson is done.
 * Hidden on wider screens, where the lesson footer holds the same actions.
 */
export class FdLessonBar extends HTMLElement {
  /** @type {LessonBarData | null} */
  #data = null;
  /** @type {(() => void) | null} */
  #unsubscribe = null;
  /** @type {HTMLButtonElement | null} */
  #toggle = null;
  /** @type {HTMLAnchorElement | null} */
  #next = null;

  /** @param {LessonBarData} value */
  set data(value) {
    this.#data = value;
    if (this.isConnected) this.#render();
  }

  /** @returns {void} */
  connectedCallback() {
    this.#render();
    this.#unsubscribe = store.subscribe(() => this.#sync());
  }

  /** @returns {void} */
  disconnectedCallback() {
    this.#unsubscribe?.();
  }

  /** @returns {void} */
  #sync() {
    if (!this.#data || !this.#toggle) return;
    const done = store.isDone(this.#data.key);
    this.#toggle.setAttribute("aria-pressed", String(done));
    this.#toggle.className = done ? "btn btn--done" : "btn btn--primary";
    this.#toggle.replaceChildren(icon(CHECK), h("span", { text: done ? "Completed" : "Mark as complete" }));
    if (this.#next) this.#next.className = done ? "btn btn--primary" : "btn";
  }

  /** @returns {void} */
  #render() {
    const data = this.#data;
    if (!data) return;
    this.#toggle = h("button", { type: "button", class: "btn" });
    this.#toggle.addEventListener("click", () => store.setDone(data.key, !store.isDone(data.key)));
    this.#next = data.next
      ? h("a", { class: "btn", href: data.next.href, rel: "next", "aria-label": `Next lesson: ${data.next.title}` }, [h("span", { text: "Next lesson" }), icon(RIGHT)])
      : null;
    this.replaceChildren(h("nav", { class: "lbar", "aria-label": "Lesson actions" }, [this.#toggle, this.#next]));
    this.#sync();
  }
}

customElements.define("fd-lesson-bar", FdLessonBar);
