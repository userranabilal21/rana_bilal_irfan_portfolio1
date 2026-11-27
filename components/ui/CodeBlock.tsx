import type { ReactNode } from "react";

/**
 * Minimal syntax highlighting for article code blocks.
 *
 * A tiny tokenizer keeps the blog dependency-free: comments, strings, numbers
 * and language keywords get colour, everything else keeps the body colour.
 * (A full highlighter is easy to swap in later without touching the article
 * structure.)
 */

const TOKEN =
  /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|`(?:\\[\s\S]|[^`\\])*`|"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|\b(?:const|let|var|function|return|if|else|for|of|in|new|import|from|export|default|async|await|type|interface|class|extends|implements|true|false|null|undefined|this|switch|case|break|continue|throw|try|catch|finally|while|do|typeof|as|satisfies|public|private|void)\b|\b\d+(?:\.\d+)?\b)/g;

const KEYWORDS = new Set([
  "const",
  "let",
  "var",
  "function",
  "return",
  "if",
  "else",
  "for",
  "of",
  "in",
  "new",
  "import",
  "from",
  "export",
  "default",
  "async",
  "await",
  "type",
  "interface",
  "class",
  "extends",
  "implements",
  "true",
  "false",
  "null",
  "undefined",
  "this",
  "switch",
  "case",
  "break",
  "continue",
  "throw",
  "try",
  "catch",
  "finally",
  "while",
  "do",
  "typeof",
  "as",
  "satisfies",
  "public",
  "private",
  "void",
]);

function tokenClass(token: string): string {
  if (token.startsWith("//") || token.startsWith("/*")) {
    return "text-ash/60 italic";
  }
  if (/^["'`]/.test(token)) return "text-[#b7e693]";
  if (/^\d/.test(token)) return "text-[#eab676]";
  if (KEYWORDS.has(token)) return "text-[#c4b5fd]";
  return "text-bone/85";
}

function highlight(code: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let last = 0;

  for (const match of code.matchAll(TOKEN)) {
    if (match.index === undefined) continue;
    if (match.index > last) nodes.push(code.slice(last, match.index));
    nodes.push(
      <span key={`${match.index}-${match[0].length}`} className={tokenClass(match[0])}>
        {match[0]}
      </span>,
    );
    last = match.index + match[0].length;
  }

  if (last < code.length) nodes.push(code.slice(last));
  return nodes;
}

type CodeBlockProps = {
  code: string;
  language?: string;
};

export function CodeBlock({ code, language }: CodeBlockProps) {
  return (
    <figure className="my-6 overflow-hidden rounded-xl border border-white/10 bg-[#0b0c0a]">
      <figcaption className="flex items-center justify-between border-b border-white/8 px-4 py-2">
        <span className="font-mono text-[9.5px] tracking-[0.18em] text-ash uppercase">
          {language ?? "code"}
        </span>
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="size-2 rounded-full bg-white/10" />
          <span className="size-2 rounded-full bg-white/10" />
          <span className="size-2 rounded-full bg-lime/50" />
        </span>
      </figcaption>
      <pre className="no-scrollbar overflow-x-auto px-4 py-4 font-mono text-[11.5px] leading-relaxed sm:text-[12.5px]">
        <code>{highlight(code)}</code>
      </pre>
    </figure>
  );
}
