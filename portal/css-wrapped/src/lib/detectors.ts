/** Support checks, one per feature. Kept apart from the text so pages only download this small file. */
import type { Support } from '../types.js';
import { hasProp, knowsProperty, probe, supportsCondition, supportsDecl, supportsSelector, yesNo } from './support.js';

/** Detects the `container` option by watching whether the browser reads it. */
function readsScrollContainerOption(): boolean {
  let read = false;
  const detached = document.createElement('div');
  const options = {
    get container(): string {
      read = true;
      return 'nearest';
    },
  };
  detached.scrollIntoView(options as ScrollIntoViewOptions);
  return read;
}

function widthIs7(root: HTMLElement): boolean {
  const target = root.querySelector('.t');
  return target !== null && getComputedStyle(target).width === '7px';
}

/** Old engines turn overflow-x: auto into a two-axis scroller; new ones keep overflow-y: visible. */
function singleAxisScroll(): boolean {
  if (supportsCondition('named-feature(single-axis-scroll-container)')) return true;
  return probe('.t { overflow-x: auto; }', '<div class="t"></div>', (root) => {
    const target = root.querySelector('.t');
    return target !== null && getComputedStyle(target).overflowY === 'visible';
  });
}

/** Moves an anchor with a transform, then checks that the tethered box followed. */
function anchorsFollowTransforms(): boolean {
  if (supportsCondition('named-feature(anchor-position-follows-transforms)')) return true;
  if (!supportsDecl('position-area', 'right')) return false;
  return probe(
    '.a { position: absolute; left: 0; top: 0; width: 20px; height: 20px; anchor-name: --cw-probe; transform: translateX(120px); } .b { position: absolute; width: 10px; height: 10px; position-anchor: --cw-probe; left: anchor(right); top: 0; }',
    '<div class="a"></div><div class="b"></div>',
    (root) => {
      const a = root.querySelector('.a')?.getBoundingClientRect();
      const b = root.querySelector('.b')?.getBoundingClientRect();
      return a !== undefined && b !== undefined && Math.abs(b.left - a.right) < 2;
    },
  );
}

const detectors: Readonly<Record<string, () => Support>> = {
  'invoker-commands': () => yesNo(hasProp(globalThis.HTMLButtonElement?.prototype, 'commandForElement')),
  'dialog-light-dismiss': () => yesNo(hasProp(globalThis.HTMLDialogElement?.prototype, 'closedBy')),
  'popover-hint': () => {
      const probe = document.createElement('div');
      probe.setAttribute('popover', 'hint');
      return yesNo(probe.popover === 'hint');
    },
  'customizable-select': () => yesNo(supportsDecl('appearance', 'base-select')),
  'scroll-marker-button': () => yesNo(supportsDecl('scroll-marker-group', 'after')),
  'scroll-target-group': () => yesNo(supportsDecl('scroll-target-group', 'auto')),
  'anchored-container-queries': () => yesNo(supportsDecl('container-type', 'anchored')),
  'interest-invokers': () => yesNo(hasProp(globalThis.HTMLButtonElement?.prototype, 'interestForElement')),
  'scroll-state-queries': () => yesNo(supportsDecl('container-type', 'scroll-state')),
  'tree-counting-functions': () => yesNo(supportsDecl('order', 'sibling-index()')),
  'scrollintoview-container': () => yesNo(readsScrollContainerOption()),
  'nested-view-transition-groups': () => yesNo(supportsDecl('view-transition-group', 'nearest')),
  'dom-state-preserving-move': () => yesNo(hasProp(globalThis.Element?.prototype, 'moveBefore')),
  'advanced-attr-function': () => yesNo(supportsDecl('width', 'attr(data-x type(<length>), 1px)')),
  'toggleevent-source': () => yesNo(hasProp(globalThis.ToggleEvent?.prototype, 'source')),
  'text-box-features': () => yesNo(supportsDecl('text-box', 'trim-both cap alphabetic')),
  'shape-function': () => yesNo(supportsDecl('clip-path', 'shape(from 0 0, line to 100% 0, line to 0 100%, close)')),
  'if-statements': () => yesNo(supportsDecl('color', 'if(else: red)')),
  'custom-functions': () => yesNo(probe('@function --cw-seven() { result: 7px; } .t { width: --cw-seven(); }', '<div class="t"></div>', widthIs7)),
  'expanded-range-syntax': () =>
      yesNo(
        probe(
          "@property --cw-n { syntax: '<number>'; inherits: true; initial-value: 0; } .c { --cw-n: 50; } @container style(--cw-n > 10) { .t { width: 7px; } }",
          '<div class="c"><div class="t"></div></div>',
          widthIs7,
        ),
      ),
  'stretch-sizing-keyword': () => yesNo(supportsDecl('width', 'stretch')),
  'corner-shape': () => yesNo(supportsDecl('corner-shape', 'squircle')),
  'focusgroup': () => yesNo(hasProp(globalThis.HTMLElement?.prototype, 'focusGroup')),
  'customizable-select-listbox': () => yesNo(supportsDecl('appearance', 'base-select')),
  'respect-overscroll-behavior-on-non-scrollable-scroll-containers': () => 'unknown',
  'scroll-triggered-animations': () => yesNo(knowsProperty('animation-trigger') && knowsProperty('timeline-trigger')),
  'scroll-state-scrolled-support': () => (supportsDecl('container-type', 'scroll-state') ? 'unknown' : 'no'),
  'element-scoped-view-transitions': () => yesNo(hasProp(globalThis.Element?.prototype, 'startViewTransition')),
  'csspseudoelement-objects': () => yesNo('CSSPseudoElement' in globalThis && hasProp(globalThis.UIEvent?.prototype, 'pseudoTarget')),
  'the-named-timeline-range-scroll': () => yesNo(supportsDecl('animation-range', 'scroll 0% scroll 100%')),
  'css-scroll-axis-lock': () => yesNo(supportsDecl('scroll-axis-lock', 'none')),
  'scroll-marker-group-modes': () => yesNo(supportsDecl('scroll-marker-group', 'before tabs')),
  'css-navigation-source': () => yesNo(supportsSelector(':navigation-source')),
  'media-element-state-pseudo-classes': () => yesNo(supportsSelector(':playing')),
  'single-axis-scroll-containers': () => yesNo(singleAxisScroll()),
  'css-anchor-positioning-with-transforms': () => yesNo(anchorsFollowTransforms()),
  'column-wrapping-for-multicol': () => yesNo(supportsDecl('column-wrap', 'wrap')),
  'meta-name-text-scale': () => 'unknown',
  'css-border-shape': () => yesNo(supportsDecl('border-shape', 'circle()')),
  'css-contrast-color': () => yesNo(supportsDecl('color', 'contrast-color(red)')),
  'css-gap-decorations': () => yesNo(supportsDecl('row-rule', '1px solid red')),
  'css-text-fit-property': () => yesNo(supportsDecl('text-fit', 'grow')),
  'css-flex-wrap-balance': () => yesNo(supportsDecl('flex-wrap', 'balance')),
  'color-alpha-function': () => yesNo(supportsDecl('color', 'alpha(from red / 50%)')),
  'responsively-sized-iframes': () => yesNo(supportsDecl('frame-sizing', 'content-height')),
  'css-margin-trim': () => yesNo(supportsDecl('margin-trim', 'block')),
  'better-feature-detection-with-at-rule-and-named-feature': () => yesNo(supportsCondition('at-rule(@media)') || supportsCondition('at-rule(@function)')),
  'css-light-dark-with-image-values': () => yesNo(supportsDecl('background-image', 'light-dark(linear-gradient(red, red), linear-gradient(red, red))')),
  'animationevent-animation': () => yesNo(hasProp(globalThis.AnimationEvent?.prototype, 'animation')),
  'the-opaquerange-interface': () => yesNo(hasProp(globalThis.HTMLInputElement?.prototype, 'createValueRange')),
  'css-random': () => yesNo(supportsDecl('width', 'random(1px, 2px)')),
  'the-revert-rule-keyword': () => yesNo(supportsDecl('color', 'revert-rule')),
  'out-of-order-streaming': () => {
      const doc = new DOMParser().parseFromString('<div><?start name="cw">wait<?end></div><template for="cw"><b>ok</b></template>', 'text/html');
      return doc.querySelector('div > b') ? 'yes' : 'unknown';
    },
  'renewed-html-insertion-streaming-methods': () => yesNo(hasProp(globalThis.Element?.prototype, 'setHTML')),
  'html-in-canvas': () => yesNo(hasProp(globalThis.HTMLCanvasElement?.prototype, 'content') && hasProp(globalThis.CanvasRenderingContext2D?.prototype, 'drawElementImage')),
};

/** Runs a feature's check. A check that throws counts as "can't tell". */
export function detect(id: string): Support {
  try {
    return detectors[id]?.() ?? 'unknown';
  } catch {
    return 'unknown';
  }
}
