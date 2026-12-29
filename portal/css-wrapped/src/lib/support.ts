/** Runtime feature checks. Each returns true only when the browser really exposes the feature. */

export function supportsDecl(property: string, value: string): boolean {
  return typeof CSS !== 'undefined' && CSS.supports(property, value);
}

/** Tests a full `@supports` condition, such as `selector(:playing)`. */
export function supportsCondition(condition: string): boolean {
  try {
    return typeof CSS !== 'undefined' && CSS.supports(condition);
  } catch {
    return false;
  }
}

export function supportsSelector(selector: string): boolean {
  return supportsCondition(`selector(${selector})`);
}

export function hasProp(proto: object | undefined, key: string): boolean {
  return proto !== undefined && key in proto;
}

/** True when a CSS property name is known to the style engine. */
export function knowsProperty(name: string): boolean {
  const camel = name.replace(/-([a-z])/g, (_m, c: string) => c.toUpperCase());
  return camel in document.documentElement.style;
}

/**
 * Renders hidden markup with a stylesheet, then runs `check`.
 * Used for features that `CSS.supports()` can't see, such as `@function` or range style queries.
 */
export function probe(cssText: string, markup: string, check: (root: HTMLElement) => boolean): boolean {
  const root = document.createElement('div');
  root.setAttribute('aria-hidden', 'true');
  root.style.cssText = 'position:absolute;inset:0 auto auto 0;visibility:hidden;pointer-events:none;contain:strict;width:400px;height:400px;';
  const style = document.createElement('style');
  style.textContent = cssText;
  const tpl = document.createElement('template');
  tpl.innerHTML = markup;
  root.append(style, tpl.content);
  document.body.append(root);
  try {
    return check(root);
  } catch {
    return false;
  } finally {
    root.remove();
  }
}

export function yesNo(value: boolean): 'yes' | 'no' {
  return value ? 'yes' : 'no';
}
