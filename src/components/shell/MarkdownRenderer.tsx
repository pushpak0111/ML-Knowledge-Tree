/**
 * MarkdownRenderer
 * - GFM tables (zebra rows, sticky header)
 * - KaTeX math ($$ and $)
 * - Syntax-highlighted code blocks with language label + Copy button (rehype-highlight)
 * - Mermaid diagrams: lazy-loaded, follows Light/Dark theme, clickable to zoom
 * - [[id]] and [[id|label]] wiki-links (via remarkWikiLinks plugin)
 * - "✦ Added by AI" blockquotes → purple tint + Info icon
 * - "⚠ Please check" blockquotes → amber tint + AlertTriangle icon
 */
import { memo, useEffect, useRef, useCallback, useMemo, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import rehypeHighlight from 'rehype-highlight';
import 'katex/dist/katex.min.css';
import { AlertTriangle, Info } from 'lucide-react';
import { remarkWikiLinks } from '../../lib/remarkWikiLinks';
import { slugifyHeading } from '../../lib/reading';
import { useThemeStore, type Theme } from '../../store/useThemeStore';
import type { Components } from 'react-markdown';

export type ZoomMedia =
  | { kind: 'image'; src: string; alt: string }
  | { kind: 'svg'; svg: string };

export type FontSizeKey = 'sm' | 'md' | 'lg';

const FONT_SIZE_CLASS: Record<FontSizeKey, string> = {
  sm: 'text-[15px]',
  md: 'text-[17px]',
  lg: 'text-[19px]',
};

type MarkdownRendererProps = {
  body: string;
  /** Called when a [[wiki-link]] is clicked. */
  onWikiLink?: (id: string) => void;
  /** Title map for [[id]] links without an explicit label: id → title */
  titles?: Map<string, string>;
  /** Summary map for hover previews: id → summary text */
  summaries?: Map<string, string>;
  /** Body text size */
  fontSize?: FontSizeKey;
  /** Called when an image or Mermaid diagram is clicked for zoom */
  onZoomMedia?: (media: ZoomMedia) => void;
};

// ── Mermaid theme loader ──────────────────────────────────────────────────
let initializedTheme: Theme | null = null;

async function ensureMermaid(theme: Theme) {
  const { default: mermaid } = await import('mermaid');
  if (initializedTheme !== theme) {
    mermaid.initialize({
      startOnLoad: false,
      theme: theme === 'dark' ? 'dark' : 'default',
      themeVariables:
        theme === 'dark'
          ? {
              darkMode: true,
              background: '#18181b',
              mainBkg: '#27272a',
              nodeBorder: '#52525b',
              lineColor: '#a1a1aa',
              textColor: '#e8e8ea',
              clusterBkg: '#1c1c1f',
              titleColor: '#e8e8ea',
            }
          : {
              darkMode: false,
              background: '#ffffff',
              mainBkg: '#f4f4f2',
              nodeBorder: '#d4d4ce',
              lineColor: '#52525b',
              textColor: '#1c1c1e',
              clusterBkg: '#fafaf9',
              titleColor: '#1c1c1e',
            },
    });
    initializedTheme = theme;
  }
  return mermaid;
}

const MermaidBlock = memo(function MermaidBlock({
  code,
  theme,
  onZoomMedia,
}: {
  code: string;
  theme: Theme;
  onZoomMedia?: (media: ZoomMedia) => void;
}) {
  const [svg, setSvg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setError(null);
    void ensureMermaid(theme).then(async (mermaid) => {
      if (cancelled) return;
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
  }, [code, theme]);

  if (error) {
    return (
      <div className="my-5 rounded-lg border border-amber-500/40 bg-amber-500/10 p-3.5 text-sm text-amber-800 dark:text-amber-300">
        <p className="font-medium">Could not render Mermaid diagram: {error}</p>
        <pre className="mt-2 overflow-x-auto rounded bg-[var(--code-bg)] p-3 font-mono text-xs text-[var(--text)]">
          <code>{code}</code>
        </pre>
      </div>
    );
  }

  return (
    <div
      role={svg && onZoomMedia ? 'button' : undefined}
      tabIndex={svg && onZoomMedia ? 0 : undefined}
      onClick={() => {
        if (svg && onZoomMedia) onZoomMedia({ kind: 'svg', svg });
      }}
      onKeyDown={(e) => {
        if ((e.key === 'Enter' || e.key === ' ') && svg && onZoomMedia) {
          e.preventDefault();
          onZoomMedia({ kind: 'svg', svg });
        }
      }}
      title={svg && onZoomMedia ? 'Click to enlarge diagram' : undefined}
      className={`my-5 min-h-[180px] flex items-center justify-center overflow-x-auto rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] p-4 text-center [&_svg]:mx-auto [&_svg]:h-auto [&_svg]:max-w-full ${
        svg && onZoomMedia ? 'cursor-zoom-in transition-colors hover:border-[var(--border-strong)]' : ''
      }`}
      aria-label="Mermaid diagram"
      dangerouslySetInnerHTML={svg ? { __html: svg } : undefined}
    />
  );
});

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
      className="rounded border border-[var(--border-strong)] bg-[var(--surface)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-muted)] transition-colors hover:bg-[var(--surface-elevated)] hover:text-[var(--text)] cursor-pointer"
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
export const MarkdownRenderer = memo(function MarkdownRenderer({
  body,
  onWikiLink,
  titles,
  summaries,
  fontSize = 'md',
  onZoomMedia,
}: MarkdownRendererProps) {
  const theme = useThemeStore((s) => s.theme);
  const content = body.replace(/^---[\s\S]*?---\s*\n?/, '');

  const remarkPlugins = useMemo(
    () => [remarkGfm, remarkMath, [remarkWikiLinks, { titles }] as [typeof remarkWikiLinks, { titles?: Map<string, string> }]],
    [titles],
  );

  const rehypePlugins = useMemo(
    () => [
      rehypeKatex,
      [rehypeHighlight, { detect: true, ignoreMissing: true, plainText: ['mermaid'] }] as [
        typeof rehypeHighlight,
        { detect: boolean; ignoreMissing: boolean; plainText: string[] },
      ],
    ],
    [],
  );

  // Track duplicate H2 slugs per render pass so IDs match extractH2Headings
  const h2Counts = new Map<string, number>();

  const components: Components = {
    // ── Headings ──
    h1: ({ children }) => (
      <h1 className="mt-8 mb-3 text-2xl font-bold tracking-tight text-[var(--text)] first:mt-0">{children}</h1>
    ),
    h2: ({ children }) => {
      const text = extractText(children).trim();
      const base = slugifyHeading(text) || 'section';
      const seen = h2Counts.get(base) ?? 0;
      h2Counts.set(base, seen + 1);
      const id = seen === 0 ? base : `${base}-${seen}`;
      return (
        <h2
          id={id}
          className="mt-9 mb-3 scroll-mt-4 border-b border-[var(--border)] pb-1.5 text-xl font-bold tracking-tight text-[var(--text)]"
        >
          {children}
        </h2>
      );
    },
    h3: ({ children }) => (
      <h3 className="mt-6 mb-2 text-[1.08rem] font-semibold text-[var(--text)]">{children}</h3>
    ),
    h4: ({ children }) => (
      <h4 className="mt-5 mb-1.5 text-sm font-semibold uppercase tracking-wide text-[var(--text-muted)]">{children}</h4>
    ),

    // ── Paragraphs ──
    p: ({ children }) => (
      <p className="my-4 leading-[1.75] text-[var(--text)]">{children}</p>
    ),

    // ── Lists ──
    ul: ({ children }) => (
      <ul className="my-4 list-disc space-y-1.5 pl-6 leading-[1.75] text-[var(--text)]">{children}</ul>
    ),
    ol: ({ children }) => (
      <ol className="my-4 list-decimal space-y-1.5 pl-6 leading-[1.75] text-[var(--text)]">{children}</ol>
    ),
    li: ({ children }) => <li className="text-[var(--text)]">{children}</li>,

    // ── Emphasis ──
    strong: ({ children }) => <strong className="font-semibold text-[var(--text)]">{children}</strong>,
    em: ({ children }) => <em className="italic text-[var(--text)]">{children}</em>,

    // ── Tables (GFM with zebra rows & sticky header) ──
    table: ({ children }) => (
      <div className="my-5 overflow-x-auto rounded-lg border border-[var(--border)]">
        <table className="w-full border-collapse text-[15px] leading-6">{children}</table>
      </div>
    ),
    thead: ({ children }) => (
      <thead className="sticky top-0 z-10 bg-[var(--table-header)]">{children}</thead>
    ),
    tbody: ({ children }) => <tbody className="divide-y divide-[var(--border)]">{children}</tbody>,
    tr: ({ children }) => (
      <tr className="divide-x divide-[var(--border)] even:bg-[var(--table-stripe)]">{children}</tr>
    ),
    th: ({ children }) => (
      <th className="px-3.5 py-2.5 text-left text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)]">
        {children}
      </th>
    ),
    td: ({ children }) => (
      <td className="px-3.5 py-2.5 text-[var(--text)]">{children}</td>
    ),

    // ── Blockquotes / Callouts ──
    blockquote: ({ children }) => {
      const kind = classifyBlockquote(children);
      if (kind === 'ai') {
        return (
          <blockquote className="my-5 flex items-start gap-2.5 rounded-r-lg border-l-4 border-purple-500 bg-purple-500/10 py-2.5 pr-4 pl-3.5 text-[15px] leading-relaxed text-purple-900 dark:text-purple-200 [&>p]:my-0">
            <Info className="mt-1 h-4 w-4 shrink-0 text-purple-600 dark:text-purple-400" aria-hidden />
            <div className="min-w-0 flex-1 [&>p]:my-1 [&>p:first-child]:mt-0 [&>p:last-child]:mb-0">
              {children}
            </div>
          </blockquote>
        );
      }
      if (kind === 'warn') {
        return (
          <blockquote className="my-5 flex items-start gap-2.5 rounded-r-lg border-l-4 border-amber-500 bg-amber-500/10 py-2.5 pr-4 pl-3.5 text-[15px] leading-relaxed text-amber-900 dark:text-amber-200">
            <AlertTriangle className="mt-1 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden />
            <div className="min-w-0 flex-1 [&>p]:my-1 [&>p:first-child]:mt-0 [&>p:last-child]:mb-0">
              {children}
            </div>
          </blockquote>
        );
      }
      return (
        <blockquote className="my-5 rounded-r-lg border-l-4 border-[var(--border-strong)] bg-[var(--surface-elevated)] py-2.5 pr-4 pl-4 text-[15px] leading-relaxed text-[var(--text-muted)] [&>p]:my-1 [&>p:first-child]:mt-0 [&>p:last-child]:mb-0">
          {children}
        </blockquote>
      );
    },

    // ── Horizontal rule ──
    hr: () => <hr className="my-7 border-[var(--border)]" />,

    // ── Images (clickable to zoom) ──
    img: ({ src, alt, title }) => (
      <img
        src={src}
        alt={alt ?? ''}
        title={title ?? (onZoomMedia ? 'Click to enlarge image' : undefined)}
        onClick={() => {
          if (src && onZoomMedia) onZoomMedia({ kind: 'image', src, alt: alt ?? '' });
        }}
        className={`my-5 mx-auto block min-h-[120px] max-w-full rounded-lg dark:bg-zinc-100 dark:p-2 ${
          onZoomMedia ? 'cursor-zoom-in' : ''
        }`}
      />
    ),

    // ── Unwrap default <pre> so fenced code & mermaid control their own wrapper ──
    pre: ({ children }) => <>{children}</>,

    // ── Code blocks (fenced) and inline code ──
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
          <code className="rounded bg-[var(--inline-code-bg)] px-1.5 py-0.5 font-mono text-[0.86em] text-[var(--text)]">
            {children}
          </code>
        );
      }

      if (lang === 'mermaid') {
        return <MermaidBlock code={raw} theme={theme} onZoomMedia={onZoomMedia} />;
      }

      return (
        <div className="my-5 overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--code-bg)]">
          <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--surface-elevated)] px-3.5 py-1.5">
            <span className="font-mono text-[11px] font-medium uppercase tracking-wide text-[var(--text-muted)]">
              {lang || 'code'}
            </span>
            <CopyButton getText={() => raw} />
          </div>
          <pre className={`overflow-x-auto p-4 font-mono text-[13.5px] leading-6 ${className ?? ''}`}>
            <code className={className}>{children}</code>
          </pre>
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
              className="text-[var(--link)] no-underline hover:text-[var(--link-hover)] hover:underline underline-offset-2 cursor-pointer"
              title={title ?? undefined}
            >
              {children}
            </button>
            {summary && (
              <span className="pointer-events-none absolute bottom-full left-0 z-50 mb-1.5 w-60 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-2 text-xs leading-5 text-[var(--text-muted)] shadow-xl opacity-0 transition-opacity group-hover:opacity-100">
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
          className="text-[var(--link)] no-underline hover:text-[var(--link-hover)] hover:underline underline-offset-2"
        >
          {children}
        </a>
      );
    },
  };

  return (
    <div className={`prose-note w-full min-w-0 max-w-[70ch] ${FONT_SIZE_CLASS[fontSize]} leading-[1.75] text-[var(--text)]`}>
      <ReactMarkdown
        remarkPlugins={remarkPlugins}
        rehypePlugins={rehypePlugins}
        components={components}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
});
