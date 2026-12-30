// @ts-check
import { h, icon } from "../lib/dom.js";

const CHEVRON = "M9 6l6 6-6 6";
const CHECK = "M5 12l5 5L20 7";

/**
 * @typedef {Object} ModuleCard
 * @property {string} href
 * @property {string} hue
 * @property {string} icon
 * @property {string} title
 * @property {string} tagline
 * @property {string} meta last part of the footer line, such as "48 min"
 * @property {string} [count] first part of the footer line, such as "4 lessons"
 * @property {number} [number] position in the learning path
 * @property {import("./module-stats.js").ModuleStats} [stats]
 */

/**
 * One item of an .mgrid list: a card on wide screens, a compact row on phones.
 * The same markup serves both; styles/phone.css does the switch.
 * @param {ModuleCard} card
 * @returns {HTMLLIElement}
 */
export function moduleCard({ href, hue, icon: path, title, tagline, meta, count, number, stats }) {
  return h("li", {}, [
    h("a", { class: "mcard", href, style: `--mhue:${hue}`, "data-state": stats?.state }, [
      h("div", { class: "mcard__top" }, [
        h("span", { class: "mcard__icon" }, [icon(path)]),
        number ? h("span", { class: "mcard__num", text: String(number).padStart(2, "0") }) : null,
      ]),
      h("h3", { class: "mcard__title", text: title }),
      h("p", { class: "mcard__tag", text: tagline }),
      h("div", { class: "mcard__foot" }, [
        stats ? h("span", { class: "pill", "data-state": stats.state, text: stats.label }) : null,
        h("span", { class: "mcard__meta" }, [count ? h("span", { class: "mcard__count", text: `${count} · ` }) : null, meta]),
      ]),
      stats ? h("div", { class: "meter meter--thin", "aria-hidden": "true", style: `--pct:${stats.pct}%` }, [h("i")]) : null,
      h("span", { class: "mcard__go", "aria-hidden": "true" }, [icon(stats?.state === "done" ? CHECK : CHEVRON)]),
    ]),
  ]);
}
