/** Tiny syntax highlighter. Builds spans with textContent, never innerHTML. */
import type { CodeLang } from '../types.js';

type TokenKind = 'com' | 'str' | 'kw' | 'tag' | 'attr' | 'prop' | 'num' | 'fn';

interface Rule {
  readonly kind: TokenKind;
  readonly re: RegExp;
}

const RULES: Record<CodeLang, readonly Rule[]> = {
  css: [
    { kind: 'com', re: /\/\*[\s\S]*?\*\// },
    { kind: 'str', re: /"[^"]*"|'[^']*'/ },
    { kind: 'kw', re: /@[\w-]+|!important/ },
    { kind: 'prop', re: /--?[a-z][\w-]*(?=\s*:)|[a-z][\w-]*(?=\s*:(?!:))/ },
    { kind: 'fn', re: /--?[a-z][\w-]*(?=\()/ },
    { kind: 'num', re: /-?\d*\.?\d+(?:%|[a-z]+)?/ },
  ],
  js: [
    { kind: 'com', re: /\/\/[^\n]*|\/\*[\s\S]*?\*\// },
    { kind: 'str', re: /"[^"]*"|'[^']*'|`[^`]*`/ },
    { kind: 'kw', re: /\b(?:const|let|if|else|return|new|function|async|await|in|of|for|true|false|null)\b/ },
    { kind: 'fn', re: /[A-Za-z_$][\w$]*(?=\()/ },
    { kind: 'num', re: /\b\d+(?:\.\d+)?\b/ },
  ],
  html: [
    { kind: 'com', re: /<!--[\s\S]*?-->|<\?[^>]*>/ },
    { kind: 'tag', re: /<\/?[a-z][\w-]*|\/?>/ },
    { kind: 'attr', re: /\b[a-z][\w-]*(?==)|\b(?:popover|multiple|selected|drawable|focusgroupstart|controls|muted|loop|hidden)\b/ },
    { kind: 'str', re: /"[^"]*"/ },
  ],
};

export function highlight(source: string, lang: CodeLang): DocumentFragment {
  const out = document.createDocumentFragment();
  const rules = RULES[lang];
  const combined = new RegExp(rules.map((r) => `(${r.re.source})`).join('|'), 'g');
  let last = 0;
  for (const match of source.matchAll(combined)) {
    const index = match.index ?? 0;
    if (index > last) out.append(source.slice(last, index));
    const groupIndex = match.slice(1).findIndex((g) => g !== undefined);
    const rule = rules[groupIndex];
    const span = document.createElement('span');
    span.className = `tok-${rule ? rule.kind : 'plain'}`;
    span.textContent = match[0];
    out.append(span);
    last = index + match[0].length;
  }
  if (last < source.length) out.append(source.slice(last));
  return out;
}
