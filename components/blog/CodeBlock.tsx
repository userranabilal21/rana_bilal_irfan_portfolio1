"use client";

import { Check, Copy } from "lucide-react";
import { Fragment, useState } from "react";

const TOKEN_RE =
  /(\/\/.*$|"(?:\\.|[^"])*"|'(?:\\.|[^'])*'|`(?:\\.|[^`])*`|\b(?:const|let|var|function|return|import|from|export|type|interface|if|else|for|of|in|await|async|new|true|false|null|undefined)\b|\b\d+(?:\.\d+)?\b)/gm;

function highlightLine(line: string) {
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  TOKEN_RE.lastIndex = 0;

  while ((match = TOKEN_RE.exec(line)) !== null) {
    if (match.index > lastIndex) {
      parts.push(line.slice(lastIndex, match.index));
    }
    const token = match[0];
    let className = "text-bone/90";
    if (token.startsWith("//")) {
      className = "text-ash/60 italic";
    } else if (
      token.startsWith('"') ||
      token.startsWith("'") ||
      token.startsWith("`")
    ) {
      className = "text-lime/90";
    } else if (/^\d/.test(token)) {
      className = "text-[#fbbf24]";
    } else {
      className = "text-violet";
    }

    parts.push(
      <span key={`${match.index}-${token}`} className={className}>
        {token}
      </span>,
    );
    lastIndex = match.index + token.length;
  }

  if (lastIndex < line.length) {
    parts.push(line.slice(lastIndex));
  }

  return parts.length > 0 ? parts : line;
}

export function CodeBlock({
  code,
  language,
}: {
  code: string;
  language: string;
}) {
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard?.writeText(code).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    });
  };

  const lines = code.split("\n");

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-white/12 bg-[#0b0c0a]">
      <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.02] px-4 py-2">
        <span className="font-mono text-[10.5px] tracking-[0.14em] text-ash uppercase">
          {language}
        </span>
        <button
          type="button"
          onClick={copy}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-2.5 py-1 text-[10.5px] text-ash transition-colors hover:border-lime/40 hover:text-lime"
        >
          {copied ? (
            <>
              <Check className="size-3 text-lime" strokeWidth={2} />
              Copied
            </>
          ) : (
            <>
              <Copy className="size-3" strokeWidth={1.8} />
              Copy
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-[12.5px] leading-relaxed text-bone/90 sm:p-5">
        <code>
          {lines.map((line, idx) => (
            <Fragment key={idx}>
              {highlightLine(line)}
              {idx < lines.length - 1 ? "\n" : null}
            </Fragment>
          ))}
        </code>
      </pre>
    </div>
  );
}
