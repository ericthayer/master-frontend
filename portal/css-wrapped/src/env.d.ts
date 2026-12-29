/* Ambient types for platform features newer than TypeScript's DOM lib. Only what the demos use. */

interface CommandEvent extends Event {
  readonly command: string;
  readonly source: Element | null;
}

interface HTMLButtonElement {
  commandForElement: Element | null;
  command: string;
  interestForElement: Element | null;
}

interface HTMLDialogElement {
  closedBy: string;
}

interface ToggleEvent {
  readonly source: Element | null;
}

interface CSSPseudoElementLike {
  readonly type: string;
  readonly element: Element;
  readonly parent: Element | CSSPseudoElementLike;
}

interface UIEvent {
  readonly pseudoTarget?: CSSPseudoElementLike | null;
}

interface AnimationEvent {
  readonly animation?: Animation | null;
}

interface TransitionEvent {
  readonly animation?: Animation | null;
}

interface ViewTransitionLike {
  readonly finished: Promise<void>;
}

interface Element {
  startViewTransition?(update: () => void): ViewTransitionLike;
  pseudo?(type: string): CSSPseudoElementLike | null;
}

interface OpaqueRangeLike extends AbstractRange {
  getBoundingClientRect(): DOMRect;
}

interface HTMLInputElement {
  createValueRange?(start: number, end: number): OpaqueRangeLike;
}

interface CanvasRenderingContext2D {
  drawElementImage?(element: Element, x: number, y: number): void;
}

interface HTMLCanvasElement {
  requestPaint?(): void;
}
