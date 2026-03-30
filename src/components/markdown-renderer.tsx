"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { Components } from "react-markdown";

type Props = {
  content: string;
  className?: string;
};

const components: Components = {
  // ── Headings ──────────────────────────────────────────────────────────────
  h1: ({ children }) => (
    <h1 className="text-xl font-bold text-white mb-4 mt-6 first:mt-0 pb-2 border-b border-slate-800">
      {children}
    </h1>
  ),
  h2: ({ children }) => (
    <h2 className="text-lg font-semibold text-white mb-3 mt-6 first:mt-0 flex items-center gap-2">
      <span className="inline-block w-1 h-5 rounded-full bg-cyan-400" />
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="text-base font-semibold text-slate-200 mb-2 mt-4 first:mt-0">
      {children}
    </h3>
  ),
  h4: ({ children }) => (
    <h4 className="text-sm font-semibold text-slate-300 mb-2 mt-3 first:mt-0 uppercase tracking-wider">
      {children}
    </h4>
  ),

  // ── Paragraphs ────────────────────────────────────────────────────────────
  p: ({ children }) => (
    <p className="text-sm leading-7 text-slate-300 mb-3 last:mb-0">
      {children}
    </p>
  ),

  // ── Lists ─────────────────────────────────────────────────────────────────
  ul: ({ children }) => (
    <ul className="space-y-1.5 mb-4 last:mb-0">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="space-y-2 mb-4 last:mb-0 counter-reset-list">
      {children}
    </ol>
  ),
  li: ({ children, ...props }) => {
    // Check if parent is ordered list by looking at ordered prop
    const isOrdered = props.node?.position && (props as Record<string, unknown>).ordered;
    if (isOrdered) {
      return (
        <li className="flex gap-3 text-sm leading-7 text-slate-300 ai-list-item-ordered">
          <span className="flex-shrink-0 flex items-center justify-center w-6 h-6 mt-0.5 rounded-full bg-cyan-400/10 text-cyan-400 text-xs font-semibold">
            {(props as Record<string, unknown>).index !== undefined
              ? ((props as Record<string, unknown>).index as number) + 1
              : "•"}
          </span>
          <span className="flex-1 min-w-0">{children}</span>
        </li>
      );
    }
    return (
      <li className="flex gap-2.5 text-sm leading-7 text-slate-300">
        <span className="flex-shrink-0 mt-2.5 w-1.5 h-1.5 rounded-full bg-cyan-400/60" />
        <span className="flex-1 min-w-0">{children}</span>
      </li>
    );
  },

  // ── Strong / Emphasis ─────────────────────────────────────────────────────
  strong: ({ children }) => (
    <strong className="font-semibold text-white">{children}</strong>
  ),
  em: ({ children }) => (
    <em className="text-slate-200 italic">{children}</em>
  ),

  // ── Inline code ───────────────────────────────────────────────────────────
  code: ({ children, className }) => {
    // If it has a language class, it's a code block (handled by pre)
    if (className) {
      return (
        <code className={className}>
          {children}
        </code>
      );
    }
    // Inline code
    return (
      <code className="px-1.5 py-0.5 rounded-md bg-slate-800 border border-slate-700 text-cyan-300 text-xs font-mono">
        {children}
      </code>
    );
  },

  // ── Code blocks ───────────────────────────────────────────────────────────
  pre: ({ children }) => (
    <pre className="rounded-xl border border-slate-700/50 bg-slate-900/80 p-4 mb-4 overflow-x-auto text-xs leading-6 text-slate-300 font-mono">
      {children}
    </pre>
  ),

  // ── Blockquote ────────────────────────────────────────────────────────────
  blockquote: ({ children }) => (
    <blockquote className="border-l-2 border-cyan-400/40 pl-4 py-1 my-4 bg-cyan-400/5 rounded-r-xl">
      {children}
    </blockquote>
  ),

  // ── Horizontal rule ───────────────────────────────────────────────────────
  hr: () => (
    <hr className="my-5 border-0 h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent" />
  ),

  // ── Links ─────────────────────────────────────────────────────────────────
  a: ({ href, children }) => (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-cyan-400 hover:text-cyan-300 underline underline-offset-2 decoration-cyan-400/30 hover:decoration-cyan-400/60 transition-colors"
    >
      {children}
    </a>
  ),

  // ── Tables ────────────────────────────────────────────────────────────────
  table: ({ children }) => (
    <div className="overflow-x-auto mb-4 rounded-xl border border-slate-700/50">
      <table className="w-full text-sm">
        {children}
      </table>
    </div>
  ),
  thead: ({ children }) => (
    <thead className="bg-slate-800/80 border-b border-slate-700/50">
      {children}
    </thead>
  ),
  tbody: ({ children }) => (
    <tbody className="divide-y divide-slate-800/50">
      {children}
    </tbody>
  ),
  tr: ({ children }) => (
    <tr className="hover:bg-slate-800/30 transition-colors">
      {children}
    </tr>
  ),
  th: ({ children }) => (
    <th className="px-4 py-2.5 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">
      {children}
    </th>
  ),
  td: ({ children }) => (
    <td className="px-4 py-2.5 text-sm text-slate-400">
      {children}
    </td>
  ),
};

export function MarkdownRenderer({ content, className = "" }: Props) {
  return (
    <div className={`ai-output-prose ${className}`}>
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {content}
      </ReactMarkdown>
    </div>
  );
}
