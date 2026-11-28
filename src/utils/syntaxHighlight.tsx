import React from 'react';

const PY_KEYWORDS = new Set([
  'and', 'as', 'assert', 'break', 'class', 'continue', 'def', 'del', 'elif',
  'else', 'except', 'False', 'finally', 'for', 'from', 'if', 'import', 'in',
  'is', 'lambda', 'match', 'case', 'None', 'not', 'or', 'pass', 'raise',
  'return', 'True', 'try', 'while', 'with',
]);

const PY_BUILTINS = new Set([
  'print', 'input', 'len', 'range', 'int', 'float', 'str', 'list', 'dict',
  'set', 'sum', 'min', 'max', 'abs', 'enumerate', 'isinstance', 'open', 'super',
  'self',
]);

const JAVA_KEYWORDS = new Set([
  'abstract', 'boolean', 'break', 'case', 'catch', 'char', 'class', 'continue',
  'default', 'do', 'double', 'else', 'enum', 'extends', 'false', 'final',
  'finally', 'float', 'for', 'if', 'implements', 'import', 'instanceof', 'int',
  'interface', 'long', 'new', 'null', 'package', 'private', 'protected',
  'public', 'record', 'return', 'static', 'super', 'switch', 'this', 'throw',
  'throws', 'true', 'try', 'var', 'void', 'while',
]);

const TOKEN_SPLIT_RE =
  /(\/\/[^\n]*|#[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|@[A-Za-z_][A-Za-z0-9_]*|\b\d+(?:\.\d+)?[LlFf]?\b|\b[A-Za-z_][A-Za-z0-9_]*\b)/g;

export function classifyToken(token: string, lang: 'python' | 'java'): string | null {
  if (!token) return null;
  if (lang === 'python' && token.startsWith('#')) return 'tok-comment';
  if (lang === 'java' && token.startsWith('//')) return 'tok-comment';
  if (token.startsWith('"') || token.startsWith("'")) return 'tok-string';
  if (token.startsWith('@')) return 'tok-annotation';
  if (/^\d/.test(token)) return 'tok-number';

  if (lang === 'python') {
    if (PY_KEYWORDS.has(token)) return 'tok-keyword';
    if (PY_BUILTINS.has(token)) return 'tok-builtin';
    if (/^[A-Z][A-Za-z0-9_]*$/.test(token)) return 'tok-type';
    return null;
  }

  if (JAVA_KEYWORDS.has(token)) return 'tok-keyword';
  if (/^[A-Z][A-Za-z0-9_]*$/.test(token)) return 'tok-type';
  return null;
}

export function highlightCode(code: string, lang: 'python' | 'java'): React.ReactNode {
  const parts = code.split(TOKEN_SPLIT_RE);
  return parts.map((part, idx) => {
    if (!part) return null;
    const cls = classifyToken(part, lang);
    if (!cls) return <React.Fragment key={idx}>{part}</React.Fragment>;
    return (
      <span key={idx} className={cls}>
        {part}
      </span>
    );
  });
}

export function renderInlineCode(text: string): React.ReactNode {
  const segments = text.split(/(`[^`]+`)/g);
  return segments.map((seg, i) => {
    if (seg.startsWith('`') && seg.endsWith('`') && seg.length >= 2) {
      return (
        <code key={i} className="inline-code">
          {seg.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={i}>{seg}</React.Fragment>;
  });
}
