/**
 * MarkdownRenderer
 * - GFM tables
 * - KaTeX math ($$ and $)
 * - Syntax-highlighted code blocks with copy button (rehype-highlight)
 * - Mermaid diagrams: lazy-loaded, dark theme
 * - [[id]] and [[id|label]] wiki-links (via remarkWikiLinks plugin)
 * - "✦ Added by AI" blockquotes → purple tint
 * - "⚠ Please check" blockquotes → amber tint
 */
import { useEffect, useRef, useCallback, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import rehypeHighlight from 'rehype-highlight';
import 'katex/dist/katex.min.css';
import 'highlight.js/styles/github-dark.css';
import { remarkWikiLinks } from '../../lib/remarkWikiLinks';
import type { Components } from 'react-markdown';

type MarkdownRendererProps = {
  body: string;
  /** Called when a [[wiki-link]] is clicked. */
  onWikiLink?: (id: string) => void;
  /** Title map for [[id]] links without an explicit label: id → title */
  titles?: Map<string, string>;
  /** Summary map for hover previews: id → summary text */
  summaries?: Map<string, string>;
};

// ── Mermaid diagram component ──────────────────────────────────────────────
let mermaidLoaded = false;
let mermaidLoading: Promise<void> | null = null;

async function loadMermaid() {
  if (mermaidLoaded) return;
  if (mermaidLoading) return mermaidLoading;
  mermaidLoading = import('mermaid').then((mod) => {
    const mermaid = mod.default;
    mermaid.initialize({
      startOnLoad: false,
      theme: 'dark',
      themeVariables: {
        darkMode: true,
        background: '#18181b',
        mainBkg: '#27272a',
        nodeBorder: '#52525b',
        lineColor: '#a1a1aa',
        textColor: '#e4e4e7',
        clusterBkg: '#1c1c1f',
        titleColor: '#e4e4e7',
      },
    });
    mermaidLoaded = true;
  });
  return mermaidLoading;
}

function MermaidBlock({ code }: { code: string }) {
  const [svg, setSvg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setSvg(null);
    setError(null);
    void loadMermaid().then(async () => {
      if (cancelled) return;
      const { default: mermaid } = await import('mermaid');
      const id = `mermaid-${Math.random().toString(36).slice(2)}`;
      try {
        const result = await mermaid.render(id, code);
        if (!cancelled) {
          setSvg(result.svg);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Failed to render diagram.');
        }
      }
    });
    return () => { cancelled = true; };
  }, [code]);

  if (error) {
    return (
      <div className="my-4 rounded-lg border border-amber-500/40 bg-amber-950/20 p-3 text-xs text-amber-300">
        <p className="font-medium">Could not render Mermaid diagram: {error}</p>
        <pre className="mt-2 overflow-x-auto rounded bg-zinc-900 p-3 font-mono text-zinc-300">
          <code>{code}</code>
        </pre>
      </div>
    );
  }

  return (
    <div
      className="my-4 overflow-x-auto rounded-lg border border-zinc-700 bg-zinc-900/60 p-4 text-center [&_svg]:mx-auto [&_svg]:h-auto [&_svg]:max-w-full"
      aria-label="Mermaid diagram"
      dangerouslySetInnerHTML={svg ? { __html: svg } : undefined}
    />
  );
}

// ── Copy button for code blocks ────────────────────────────────────────────
function CopyButton({ getText }: { getText: () => string }) {
  const ref = useRef<HTMLButtonElement>(null);

  const copy = useCallback(() => {
    void navigator.clipboard.writeText(getText()).then(() => {
      if (ref.current) {
        ref.current.textContent = 'Copied!';
        setTimeout(() => { if (ref.current) ref.current.textContent = 'Copy'; }, 1800);
      }
    });
  }, [getText]);

  return (
    <button
      ref={ref}
      type="button"
      onClick={copy}
      className="absolute top-2 right-2 rounded bg-zinc-700 px-2 py-0.5 text-[10px] font-medium text-zinc-300 opacity-0 transition-opacity group-hover:opacity-100 hover:bg-zinc-600 hover:text-zinc-100"
    >
      Copy
    </button>
  );
}

// ── Blockquote classifier ──────────────────────────────────────────────────
function classifyBlockquote(children: React.ReactNode): 'ai' | 'warn' | 'plain' {
  const text = extractText(children);
  if (text.includes('✦') || text.includes('Added by AI')) return 'ai';
  if (text.startsWith('⚠') || text.includes('Please check')) return 'warn';
  return 'plain';
}

function extractText(node: React.ReactNode): string {
  if (typeof node === 'string') return node;
  if (Array.isArray(node)) return node.map(extractText).join('');
  if (node !== null && typeof node === 'object' && 'props' in node) {
    const element = node as React.ReactElement<{ children?: React.ReactNode }>;
    return extractText(element.props.children);
  }
  return '';
}

// ── Main component ─────────────────────────────────────────────────────────
export function MarkdownRenderer({ body, onWikiLink, titles, summaries }: MarkdownRendererProps) {
  // Strip frontmatter (--- ... ---) in case it slips through
  const content = body.replace(/^---[\s\S]*?---\s*\n?/, '');

  const components: Components = {
    // ── Headings ──
    h1: ({ children }) => (
      <h1 className="mt-8 mb-3 text-2xl font-bold tracking-tight text-zinc-50 first:mt-0">{children}</h1>
    ),
    h2: ({ children }) => (
      <h2 className="mt-7 mb-2 text-xl font-semibold tracking-tight text-zinc-100 border-b border-zinc-800 pb-1">{children}</h2>
    ),
    h3: ({ children }) => (
      <h3 className="mt-5 mb-1.5 text-base font-semibold text-zinc-200">{children}</h3>
    ),
    h4: ({ children }) => (
      <h4 className="mt-4 mb-1 text-sm font-semibold uppercase tracking-wide text-zinc-400">{children}</h4>
    ),

    // ── Paragraphs ──
    p: ({ children }) => (
      <p className="my-3 text-sm leading-6 text-zinc-300">{children}</p>
    ),

    // ── Lists ──
    ul: ({ children }) => (
      <ul className="my-3 list-disc space-y-1 pl-5 text-sm leading-6 text-zinc-300">{children}</ul>
    ),
    ol: ({ children }) => (
      <ol className="my-3 list-decimal space-y-1 pl-5 text-sm leading-6 text-zinc-300">{children}</ol>
    ),
    li: ({ children }) => <li className="text-zinc-300">{children}</li>,

    // ── Emphasis ──
    strong: ({ children }) => <strong className="font-semibold text-zinc-100">{children}</strong>,
    em: ({ children }) => <em className="italic text-zinc-300">{children}</em>,

    // ── Tables (GFM) ──
    table: ({ children }) => (
      <div className="my-4 overflow-x-auto rounded-lg border border-zinc-700">
        <table className="w-full border-collapse text-sm">{children}</table>
      </div>
    ),
    thead: ({ children }) => <thead className="bg-zinc-800">{children}</thead>,
    tbody: ({ children }) => <tbody className="divide-y divide-zinc-700/60">{children}</tbody>,
    tr: ({ children }) => <tr className="divide-x divide-zinc-700/40">{children}</tr>,
    th: ({ children }) => (
      <th className="px-3 py-2 text-left text-xs font-semibold uppercase tracking-wide text-zinc-400">
        {children}
      </th>
    ),
    td: ({ children }) => (
      <td className="px-3 py-2 text-zinc-300">{children}</td>
    ),

    // ── Blockquotes ──
    blockquote: ({ children }) => {
      const kind = classifyBlockquote(children);
      const cls =
        kind === 'ai'
          ? 'border-l-4 border-violet-500 bg-violet-900/20 pl-4 pr-3 py-2 my-3 rounded-r-md text-violet-300'
          : kind === 'warn'
          ? 'border-l-4 border-amber-500 bg-amber-900/20 pl-4 pr-3 py-2 my-3 rounded-r-md text-amber-300'
          : 'border-l-4 border-zinc-600 bg-zinc-800/40 pl-4 pr-3 py-2 my-3 rounded-r-md text-zinc-400';
      return <blockquote className={cls}>{children}</blockquote>;
    },

    // ── Horizontal rule ──
    hr: () => <hr className="my-6 border-zinc-700" />,

    // ── Images ──
    img: ({ src, alt, title }) => (
      <img
        src={src}
        alt={alt ?? ''}
        title={title}
        className="my-4 mx-auto block max-w-full rounded-lg bg-zinc-100 p-2"
      />
    ),

    // ── Unwrap default <pre> so fenced code & mermaid control their own wrapper ──
    pre: ({ children }) => <>{children}</>,

    // ── Code blocks (fenced) and inline code ──
    // react-markdown v10 uses a single 'code' component for both.
    // Inline code has no className; fenced code has className="language-xxx"
    code: (props) => {
      const { className, children, node } = props as {
        className?: string;
        children?: React.ReactNode;
        node?: { position?: unknown; tagName?: string };
      };

      const isInline = !className && node?.tagName !== 'pre';
      const lang = /language-([a-z0-9-]+)/i.exec(className ?? '')?.[1]?.toLowerCase() ?? '';
      const raw = extractText(children).replace(/\n$/, '');

      if (isInline) {
        return (
          <code className="rounded bg-zinc-800 px-1.5 py-0.5 font-mono text-[12px] text-sky-300">
            {children}
          </code>
        );
      }

      if (lang === 'mermaid') {
        return <MermaidBlock code={raw} />;
      }

      return (
        <div className="group relative my-4">
          <pre className={`overflow-x-auto rounded-lg border border-zinc-700 bg-zinc-900 p-4 text-sm leading-5 ${className ?? ''}`}>
            <code className={className}>{children}</code>
          </pre>
          <CopyButton getText={() => raw} />
        </div>
      );
    },

    // ── Links: intercept #wiki- hrefs ──
    a: ({ href, children, title }) => {
      if (href?.startsWith('#wiki-')) {
        const id = href.slice(6);
        const summary = summaries?.get(id);
        return (
          <span className="group relative inline">
            <button
              type="button"
              onClick={() => onWikiLink?.(id)}
              className="text-sky-400 underline decoration-dotted underline-offset-2 hover:text-sky-300 cursor-pointer"
              title={title ?? undefined}
            >
              {children}
            </button>
            {summary && (
              <span className="pointer-events-none absolute bottom-full left-0 z-50 mb-1 w-56 rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-xs text-zinc-300 shadow-xl opacity-0 transition-opacity group-hover:opacity-100">
                {summary}
              </span>
            )}
          </span>
        );
      }
      return (
        <a
          href={href ?? '#'}
          target="_blank"
          rel="noreferrer"
          className="text-sky-400 underline underline-offset-2 hover:text-sky-300"
        >
          {children}
        </a>
      );
    },
  };

  return (
    <div className="prose-note">
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath, [remarkWikiLinks, { titles }]]}
        rehypePlugins={[
          rehypeKatex,
          [rehypeHighlight, { detect: true, ignoreMissing: true, plainText: ['mermaid'] }],
        ]}
        components={components}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
