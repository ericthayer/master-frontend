/** Shared types for the CSS Wrapped playground. */

export type Year = 2025 | 2026;

/** Result of a runtime feature check in the reader's browser. */
export type Support = 'yes' | 'no' | 'unknown';

export type CodeLang = 'css' | 'html' | 'js';

export interface CodeSample {
  readonly lang: CodeLang;
  readonly source: string;
}

export interface FeatureLink {
  readonly label: string;
  readonly href: string;
}

export interface Category {
  readonly id: string;
  readonly year: Year;
  readonly title: string;
  readonly blurb: string;
}

export interface Feature {
  /** Matches the anchor id on the CSS Wrapped page and the demo module name. */
  readonly id: string;
  readonly year: Year;
  readonly category: string;
  readonly title: string;
  readonly tagline: string;
  /** Plain-language explanation for designers. */
  readonly what: string;
  /** Why it matters for design work. */
  readonly why: string;
  /** Browser version, only where the CSS Wrapped page names one. */
  readonly shipped?: string;
  readonly code: readonly CodeSample[];
  /** What a browser without the feature does. */
  readonly fallback: string;
  /** Runs in the reader's browser. */
  readonly detect: () => Support;
  /** Set when the demo can't be run on this page (explain-only card). */
  readonly explainOnly?: string;
  readonly links: readonly FeatureLink[];
}

/** Each demo module exports `mount`. Demos build trusted, static markup only. */
export interface DemoModule {
  mount(host: HTMLElement, support: Support): void | (() => void);
}
