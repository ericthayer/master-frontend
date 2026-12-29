/** Tiny syntax tokenizer. Runs when pages are generated, so readers download no highlighter. */
import type { CodeLang } from '../types.js';

type TokenKind = 'com' | 'str' | 'kw' | 'tag' | 'attr' | 'prop' | 'num' | 'fn';

export interface Token {
  readonly kind: TokenKind | 'plain';
  readonly text: string;
}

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

export function tokenize(source: string, lang: CodeLang): Token[] {
  const out: Token[] = [];
  const rules = RULES[lang];
  const combined = new RegExp(rules.map((r) => `(${r.re.source})`).join('|'), 'g');
  let last = 0;
  for (const match of source.matchAll(combined)) {
    if (match.index > last) out.push({ kind: 'plain', text: source.slice(last, match.index) });
    const rule = rules[match.slice(1).findIndex((g) => g !== undefined)];
    out.push({ kind: rule?.kind ?? 'plain', text: match[0] });
    last = match.index + match[0].length;
  }
  if (last < source.length) out.push({ kind: 'plain', text: source.slice(last) });
  return out;
}
