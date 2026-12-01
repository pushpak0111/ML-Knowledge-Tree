import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useNavigationType, useParams } from 'react-router-dom';
import { ChevronDown, ChevronRight, HelpCircle, Maximize2, Minimize2, Moon, Sun, X } from 'lucide-react';
import { ancestorIds, findRoot, flattenOutline, indexTree, pathTo } from '../../lib/tree';
import { buildBacklinks } from '../../lib/backlinks';
import { estimateReadingMinutes, extractH2Headings } from '../../lib/reading';
import { useKnowledgeStore } from '../../store/useKnowledgeStore';
import { useThemeStore } from '../../store/useThemeStore';
import { MarkdownRenderer, type FontSizeKey, type ZoomMedia } from './MarkdownRenderer';
import { TYPE_STYLE } from '../tree/typeStyle';
import type { ParsedNote, TreeNode } from '../../types/knowledge';

const FONT_SIZE_KEY = 'ml-knowledge-tree-font-size';
const NOTES_WIDTH_KEY = 'ml-knowledge-tree-notes-width';
const MIN_NOTES_WIDTH = 300;
const MAX_NOTES_RATIO = 0.7;

function clampNotesWidth(raw: number): number {
  const maxW = Math.max(MIN_NOTES_WIDTH, Math.floor(window.innerWidth * MAX_NOTES_RATIO));
  return Math.min(maxW, Math.max(MIN_NOTES_WIDTH, raw));
}

function getInitialNotesWidth(): number | null {
  try {
    const saved = window.localStorage.getItem(NOTES_WIDTH_KEY);
    if (!saved) return null;
    const parsed = Number(saved);
    if (Number.isFinite(parsed) && parsed > 0) {
      return clampNotesWidth(parsed);
    }
  } catch {
    // Ignore storage errors
  }
  return null;
}

function getInitialFontSize(): FontSizeKey {
  try {
    const saved = window.localStorage.getItem(FONT_SIZE_KEY);
    if (saved === 'sm' || saved === 'md' || saved === 'lg') return saved;
  } catch {
    // Ignore storage errors
  }
  return 'md';
}

type NotesPanelProps = {
  nodes: TreeNode[];
  notes: Map<string, ParsedNote>;
  mobileOpen: boolean;
  collapsed: boolean;
  onCollapse: () => void;
  onClose: () => void;
  focusMode: boolean;
  onToggleFocus: () => void;
  onExitFocus: () => void;
  onScrolledChange: (scrolled: boolean) => void;
};

export function NotesPanel({
  nodes,
  notes,
  mobileOpen,
  collapsed,
  onCollapse,
  onClose,
  focusMode,
  onToggleFocus,
  onExitFocus,
  onScrolledChange,
}: NotesPanelProps) {
  const { nodeId } = useParams();
  const navigate = useNavigate();
  const navigationType = useNavigationType();
  const node = nodeId ? nodes.find((item) => item.id === nodeId) : undefined;
  const note = nodeId ? notes.get(nodeId) : undefined;
  const root = findRoot(nodes);
  const titles = useMemo(() => new Map(nodes.map((item) => [item.id, item.title])), [nodes]);
  const summaries = useMemo(() => new Map(nodes.map((item) => [item.id, item.summary])), [nodes]);
  const panelRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const rafIdRef = useRef<number | null>(null);
  const lastScrolledRef = useRef(false);
  const scrollPositionsRef = useRef<Map<string, number>>(new Map());
  const isHistoryNavRef = useRef(false);

  const [panelWidth, setPanelWidth] = useState<number | null>(getInitialNotesWidth);
  const [tocOpen, setTocOpen] = useState(true);
  const [activeHeadingId, setActiveHeadingId] = useState<string | null>(null);
  const [fontSize, setFontSize] = useState<FontSizeKey>(getInitialFontSize);
  const [zoomMedia, setZoomMedia] = useState<ZoomMedia | null>(null);
  const [helpOpen, setHelpOpen] = useState(false);

  const theme = useThemeStore((s) => s.theme);
  const toggleTheme = useThemeStore((s) => s.toggleTheme);

  const { childrenOf } = useMemo(() => indexTree(nodes), [nodes]);
  const outline = useMemo(() => flattenOutline(nodes), [nodes]);
  const currentOutlineIndex = nodeId ? outline.findIndex((item) => item.node.id === nodeId) : -1;
  const prevTopic = currentOutlineIndex > 0 ? outline[currentOutlineIndex - 1]?.node : undefined;
  const nextTopic =
    currentOutlineIndex >= 0 && currentOutlineIndex < outline.length - 1
      ? outline[currentOutlineIndex + 1]?.node
      : undefined;

  const headings = useMemo(() => (note?.body ? extractH2Headings(note.body) : []), [note?.body]);
  const readMinutes = useMemo(() => (note?.body ? estimateReadingMinutes(note.body) : 1), [note?.body]);

  const keepBranchesOpen = useKnowledgeStore((s) => s.keepBranchesOpen);
  const setKeepBranchesOpen = useKnowledgeStore((s) => s.setKeepBranchesOpen);
  const selectedId = useKnowledgeStore((s) => s.selectedId);
  const history = useKnowledgeStore((s) => s.history);
  const historyIndex = useKnowledgeStore((s) => s.historyIndex);
  const goBack = useKnowledgeStore((s) => s.goBack);
  const goForward = useKnowledgeStore((s) => s.goForward);
  const storeNavigate = useKnowledgeStore((s) => s.navigate);
  const reveal = useKnowledgeStore((s) => s.reveal);
  const collapseSubtreeOf = useKnowledgeStore((s) => s.collapseSubtreeOf);

  const navigateToTopic = useCallback(
    (id: string) => {
      reveal(ancestorIds(nodes, id));
      if (!keepBranchesOpen) {
        const target = nodes.find((n) => n.id === id);
        if (target?.parentId) {
          collapseSubtreeOf(target.parentId, id, childrenOf as Map<string, { id: string }[]>);
        }
      }
      void navigate(`/${id}`);
    },
    [nodes, keepBranchesOpen, childrenOf, reveal, collapseSubtreeOf, navigate],
  );

  // Persist font size choice
  function stepFontSize(delta: -1 | 1) {
    const order: FontSizeKey[] = ['sm', 'md', 'lg'];
    const idx = order.indexOf(fontSize);
    const next = order[Math.min(order.length - 1, Math.max(0, idx + delta))]!;
    setFontSize(next);
    try {
      window.localStorage.setItem(FONT_SIZE_KEY, next);
    } catch {
      // Ignore storage errors
    }
  }

  // Drag-resize divider
  function startResize(e: React.PointerEvent<HTMLDivElement>) {
    e.preventDefault();
    const prevUserSelect = document.body.style.userSelect;
    const prevCursor = document.body.style.cursor;
    document.body.style.userSelect = 'none';
    document.body.style.cursor = 'col-resize';
    let latestWidth: number | null = null;

    const onMove = (moveEvent: PointerEvent) => {
      const next = clampNotesWidth(window.innerWidth - moveEvent.clientX);
      latestWidth = next;
      setPanelWidth(next);
    };

    const onUp = () => {
      document.body.style.userSelect = prevUserSelect;
      document.body.style.cursor = prevCursor;
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      if (latestWidth !== null) {
        try {
          window.localStorage.setItem(NOTES_WIDTH_KEY, String(latestWidth));
        } catch {
          // Ignore storage errors
        }
      }
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  }

  function resetWidth() {
    setPanelWidth(null);
    try {
      window.localStorage.removeItem(NOTES_WIDTH_KEY);
    } catch {
      // Ignore storage errors
    }
  }

  // Sync URL-driven selection into store history
  useEffect(() => {
    if (!nodeId) return;
    if (history[historyIndex] !== nodeId) {
      storeNavigate(nodeId, childrenOf as Map<string, { id: string }[]>);
    }
  }, [nodeId]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    document.title = node ? `${node.title} · ML Knowledge Tree` : 'ML Knowledge Tree';
  }, [node]);

  const setProgressWidth = useCallback((ratio: number) => {
    if (progressBarRef.current) {
      progressBarRef.current.style.width = `${Math.round(ratio * 100)}%`;
    }
  }, []);

  // Reset scroll & progress on note change (restore saved scroll only on Back/Forward)
  useEffect(() => {
    const activeId = selectedId ?? nodeId;
    if (!activeId) return;

    const el = panelRef.current;
    const isBackOrForward = isHistoryNavRef.current || navigationType === 'POP';
    isHistoryNavRef.current = false;

    const targetTop = isBackOrForward ? (scrollPositionsRef.current.get(activeId) ?? 0) : 0;

    if (!isBackOrForward) {
      scrollPositionsRef.current.set(activeId, 0);
      setProgressWidth(0);
      lastScrolledRef.current = false;
      onScrolledChange(false);
    }

    setActiveHeadingId(headings[0]?.id ?? null);

    if (el) {
      if (targetTop === 0) {
        el.scrollTo({ top: 0 });
      } else {
        requestAnimationFrame(() => {
          el.scrollTo({ top: targetTop });
          const maxScroll = el.scrollHeight - el.clientHeight;
          const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, targetTop / maxScroll)) : 0;
          setProgressWidth(ratio);
          const nextScrolled = targetTop > 32;
          lastScrolledRef.current = nextScrolled;
          onScrolledChange(nextScrolled);
        });
      }
    }
  }, [selectedId, historyIndex]); // eslint-disable-line react-hooks/exhaustive-deps

  // Throttled scroll handler: updates progress bar via ref and only updates state when values change
  const handleScroll = useCallback(() => {
    if (rafIdRef.current !== null) return;
    rafIdRef.current = requestAnimationFrame(() => {
      rafIdRef.current = null;
      const el = panelRef.current;
      if (!el) return;
      const activeId = selectedId ?? nodeId;
      if (activeId) {
        scrollPositionsRef.current.set(activeId, el.scrollTop);
      }
      const maxScroll = el.scrollHeight - el.clientHeight;
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, el.scrollTop / maxScroll)) : 0;
      setProgressWidth(ratio);

      const nextScrolled = el.scrollTop > 32;
      if (nextScrolled !== lastScrolledRef.current) {
        lastScrolledRef.current = nextScrolled;
        onScrolledChange(nextScrolled);
      }

      if (headings.length > 0) {
        const containerTop = el.getBoundingClientRect().top;
        let current = headings[0]!.id;
        for (const h of headings) {
          const headingEl = document.getElementById(h.id);
          if (!headingEl) continue;
          if (headingEl.getBoundingClientRect().top - containerTop <= 72) {
            current = h.id;
          }
        }
        setActiveHeadingId((prev) => (prev === current ? prev : current));
      }
    });
  }, [headings, onScrolledChange, selectedId, nodeId, setProgressWidth]);

  useEffect(() => {
    return () => {
      if (rafIdRef.current !== null) cancelAnimationFrame(rafIdRef.current);
    };
  }, []);

  // Keyboard shortcuts: [ ] f t ? Esc
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key === 'Escape') {
        if (zoomMedia) {
          setZoomMedia(null);
          return;
        }
        if (helpOpen) {
          setHelpOpen(false);
          return;
        }
        if (focusMode) {
          onExitFocus();
          return;
        }
      }

      if (e.metaKey || e.ctrlKey || e.altKey) return;

      if (e.key === '[') {
        if (prevTopic) {
          e.preventDefault();
          navigateToTopic(prevTopic.id);
        }
      } else if (e.key === ']') {
        if (nextTopic) {
          e.preventDefault();
          navigateToTopic(nextTopic.id);
        }
      } else if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        onToggleFocus();
      } else if (e.key === 't' || e.key === 'T') {
        e.preventDefault();
        toggleTheme();
      } else if (e.key === '?') {
        e.preventDefault();
        setHelpOpen((v) => !v);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [zoomMedia, helpOpen, focusMode, prevTopic, nextTopic, navigateToTopic, onExitFocus, onToggleFocus, toggleTheme]);

  // Backlinks
  const backlinks = useMemo(() => buildBacklinks(notes), [notes]);
  const mentionedIn = nodeId ? (backlinks.get(nodeId) ?? []) : [];

  const handleWikiLink = useCallback(
    (id: string) => {
      navigateToTopic(id);
      onClose();
    },
    [navigateToTopic, onClose],
  );

  function handleBack() {
    const prevId = goBack();
    if (prevId) {
      isHistoryNavRef.current = true;
      reveal(ancestorIds(nodes, prevId));
      void navigate(`/${prevId}`);
    }
  }

  function handleForward() {
    const nextId = goForward();
    if (nextId) {
      isHistoryNavRef.current = true;
      reveal(ancestorIds(nodes, nextId));
      void navigate(`/${nextId}`);
    }
  }

  function scrollToHeading(id: string) {
    const el = document.getElementById(id);
    if (!el) return;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  }

  const canBack = historyIndex > 0;
  const canForward = historyIndex < history.length - 1;

  const panelSizeClass = focusMode
    ? 'w-full'
    : collapsed
    ? 'min-[600px]:hidden'
    : 'min-[600px]:static min-[600px]:w-[var(--notes-w)] min-[600px]:min-w-[300px] min-[600px]:max-w-[70vw] min-[600px]:shrink-0';

  return (
    <>
      <aside
        style={
          focusMode || collapsed
            ? undefined
            : ({ '--notes-w': panelWidth !== null ? `${panelWidth}px` : '40vw' } as React.CSSProperties)
        }
        className={`relative flex h-full flex-col border-l border-[var(--border)] bg-[var(--surface)] text-[var(--text)] ${panelSizeClass} ${
          mobileOpen || focusMode ? 'max-[599px]:flex max-[599px]:w-full' : 'max-[599px]:hidden'
        }`}
      >
        {/* Left-edge drag handle + collapse chevron on >= 600px (hidden in focus mode) */}
        {!focusMode && !collapsed && (
          <div
            role="separator"
            aria-orientation="vertical"
            aria-label="Resize notes panel"
            title="Drag to resize · Double-click to reset width"
            onPointerDown={startResize}
            onDoubleClick={resetWidth}
            className="hidden min-[600px]:flex absolute inset-y-0 -left-[3px] z-10 w-[6px] cursor-col-resize items-center justify-center transition-colors hover:bg-[var(--accent)]/40 active:bg-[var(--accent)]/60"
          >
            <button
              type="button"
              aria-label="Collapse notes panel"
              title="Collapse notes panel"
              onPointerDown={(e) => e.stopPropagation()}
              onDoubleClick={(e) => e.stopPropagation()}
              onClick={onCollapse}
              className="flex h-8 w-5 -translate-x-1 items-center justify-center rounded-l-md border border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] shadow-sm transition-colors hover:bg-[var(--surface-elevated)] hover:text-[var(--text)] cursor-pointer"
            >
              <ChevronRight className="h-3.5 w-3.5" aria-hidden />
            </button>
          </div>
        )}

        {/* Slim 44px single-row sticky header */}
        <div className="flex h-11 shrink-0 items-center gap-1.5 overflow-x-auto border-b border-[var(--border)] px-3 whitespace-nowrap">
          <button
            type="button"
            disabled={!canBack}
            onClick={handleBack}
            className="rounded px-2 py-1 text-xs text-[var(--text-muted)] hover:bg-[var(--surface-elevated)] hover:text-[var(--text)] disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
            title="Go back"
          >
            ← Back
          </button>
          <button
            type="button"
            disabled={!canForward}
            onClick={handleForward}
            className="rounded px-2 py-1 text-xs text-[var(--text-muted)] hover:bg-[var(--surface-elevated)] hover:text-[var(--text)] disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
            title="Go forward"
          >
            Forward →
          </button>

          <div className="flex-1" />

          {!focusMode && (
            <label
              className="hidden min-[720px]:flex cursor-pointer items-center gap-1.5 text-[11px] text-[var(--text-muted)] select-none mr-1"
              title="Keep other branches open"
            >
              <input
                type="checkbox"
                className="h-3 w-3 accent-[var(--accent)]"
                checked={keepBranchesOpen}
                onChange={(e) => setKeepBranchesOpen(e.target.checked)}
              />
              <span>Keep open</span>
            </label>
          )}

          {/* A− / A+ text size */}
          <div className="inline-flex items-center rounded-md border border-[var(--border)] overflow-hidden">
            <button
              type="button"
              onClick={() => stepFontSize(-1)}
              disabled={fontSize === 'sm'}
              aria-label="Decrease text size"
              title="Smaller text"
              className="px-2 py-1 text-[11px] font-medium text-[var(--text-muted)] hover:bg-[var(--surface-elevated)] hover:text-[var(--text)] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
            >
              A−
            </button>
            <button
              type="button"
              onClick={() => stepFontSize(1)}
              disabled={fontSize === 'lg'}
              aria-label="Increase text size"
              title="Larger text"
              className="border-l border-[var(--border)] px-2 py-1 text-[11px] font-medium text-[var(--text-muted)] hover:bg-[var(--surface-elevated)] hover:text-[var(--text)] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
            >
              A+
            </button>
          </div>

          {/* Focus reading mode toggle */}
          <button
            type="button"
            onClick={onToggleFocus}
            title={focusMode ? 'Exit focus mode (Esc or f)' : 'Focus reading mode (f)'}
            className={`inline-flex items-center gap-1 rounded-md border px-2 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
              focusMode
                ? 'border-[var(--accent)] bg-[var(--accent)]/15 text-[var(--text)]'
                : 'border-[var(--border)] text-[var(--text-muted)] hover:bg-[var(--surface-elevated)] hover:text-[var(--text)]'
            }`}
          >
            {focusMode ? (
              <>
                <Minimize2 className="h-3 w-3" aria-hidden />
                <span>Exit Focus</span>
              </>
            ) : (
              <>
                <Maximize2 className="h-3 w-3" aria-hidden />
                <span>Focus</span>
              </>
            )}
          </button>

          {/* Keyboard shortcuts help */}
          <button
            type="button"
            onClick={() => setHelpOpen(true)}
            aria-label="Keyboard shortcuts"
            title="Keyboard shortcuts (?)"
            className="rounded-md border border-[var(--border)] p-1.5 text-[var(--text-muted)] transition-colors hover:bg-[var(--surface-elevated)] hover:text-[var(--text)] cursor-pointer"
          >
            <HelpCircle className="h-3.5 w-3.5" aria-hidden />
          </button>

          {/* Theme toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Switch to light theme (t)' : 'Switch to dark theme (t)'}
            className="rounded-md border border-[var(--border)] p-1.5 text-[var(--text-muted)] transition-colors hover:bg-[var(--surface-elevated)] hover:text-[var(--text)] cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="h-3.5 w-3.5" aria-hidden /> : <Moon className="h-3.5 w-3.5" aria-hidden />}
          </button>
        </div>

        {/* Reading progress bar */}
        <div className="h-[2px] w-full shrink-0 bg-[var(--border)]" aria-hidden>
          <div
            ref={progressBarRef}
            className="h-full bg-[var(--accent)]"
            style={{ width: '0%' }}
          />
        </div>

        <div
          ref={panelRef}
          onScroll={handleScroll}
          style={{ overflowAnchor: 'auto' }}
          className="min-h-0 flex-1 overflow-y-auto scroll-pt-11 px-6 py-6"
        >
          {!node || !note ? (
            <div className="mx-auto max-w-[70ch] space-y-3">
              <p className="text-sm text-[var(--text-muted)]">No topic for "{nodeId ?? ''}".</p>
              {root ? (
                <Link
                  to={`/${root.id}`}
                  className="text-sm text-[var(--link)] no-underline hover:text-[var(--link-hover)] hover:underline"
                >
                  Back to {root.title}
                </Link>
              ) : null}
            </div>
          ) : (
            <article
              key={selectedId ?? node.id}
              className={`mx-auto space-y-6 ${focusMode ? 'max-w-[760px]' : 'max-w-[70ch]'}`}
            >
              {/* Breadcrumbs */}
              <nav className="text-xs leading-5 text-[var(--text-subtle)]" aria-label="Breadcrumb">
                {pathTo(nodes, node.id).map((crumb, index) => (
                  <span key={crumb.id}>
                    {index > 0 ? <span className="px-1">›</span> : null}
                    <Link
                      to={`/${crumb.id}`}
                      className="no-underline hover:text-[var(--text)] hover:underline"
                    >
                      {crumb.title}
                    </Link>
                  </span>
                ))}
              </nav>

              {/* Header */}
              <header>
                <h1 className="text-2xl sm:text-[1.75rem] font-bold tracking-tight text-[var(--text)]">
                  {node.title}
                </h1>
                <div className="mt-2.5 flex flex-wrap items-center gap-2.5">
                  {(() => {
                    const style = TYPE_STYLE[node.type];
                    const Icon = style.icon;
                    return (
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${style.badgeBg} ${style.text}`}
                      >
                        <Icon className="h-3.5 w-3.5" aria-hidden />
                        {style.label}
                      </span>
                    );
                  })()}
                  <span className="text-xs text-[var(--text-subtle)]">{readMinutes} min read</span>
                  <span className="font-mono text-[11px] text-[var(--text-subtle)]">#{node.id}</span>
                </div>
                {node.tags.length > 0 ? (
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {node.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded bg-[var(--surface-elevated)] px-2 py-0.5 text-[11px] text-[var(--text-muted)]"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </header>

              {/* IN SHORT box */}
              {node.summary && (
                <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] px-4 py-3">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-[var(--text-subtle)]">
                    In short
                  </p>
                  <p className="mt-1 text-[15px] leading-relaxed text-[var(--text)]">{node.summary}</p>
                </div>
              )}

              {/* ON THIS PAGE (collapsible H2 TOC) */}
              {headings.length > 1 && (
                <nav
                  aria-label="On this page"
                  className="rounded-lg border border-[var(--border)] bg-[var(--bg)]/50 px-3.5 py-2.5"
                >
                  <button
                    type="button"
                    onClick={() => setTocOpen((v) => !v)}
                    className="flex w-full items-center justify-between text-left text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)] cursor-pointer"
                  >
                    <span>On this page</span>
                    {tocOpen ? (
                      <ChevronDown className="h-3.5 w-3.5" aria-hidden />
                    ) : (
                      <ChevronRight className="h-3.5 w-3.5" aria-hidden />
                    )}
                  </button>
                  {tocOpen && (
                    <ul className="mt-2 space-y-1 border-l border-[var(--border)] pl-3">
                      {headings.map((h) => {
                        const isActive = activeHeadingId === h.id;
                        return (
                          <li key={h.id}>
                            <button
                              type="button"
                              onClick={() => scrollToHeading(h.id)}
                              className={`block w-full text-left text-[13px] leading-5 transition-colors cursor-pointer ${
                                isActive
                                  ? 'font-semibold text-[var(--link)]'
                                  : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                              }`}
                            >
                              {h.text}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </nav>
              )}

              {/* Prerequisites */}
              <LinkList title="Prerequisites" ids={note.prerequisites} titles={titles} />

              {/* Markdown body */}
              <section>
                {note.body ? (
                  <MarkdownRenderer
                    body={note.body}
                    onWikiLink={handleWikiLink}
                    titles={titles}
                    summaries={summaries}
                    fontSize={fontSize}
                    onZoomMedia={setZoomMedia}
                  />
                ) : (
                  <p className="mt-2 text-sm text-[var(--text-subtle)]">This note has no body yet.</p>
                )}
              </section>

              {/* Related (from frontmatter) */}
              <LinkList title="Related" ids={note.related} titles={titles} />
              <LinkList title="Also relevant" ids={note.alsoRelevantTo} titles={titles} />

              {/* Backlinks */}
              {mentionedIn.length > 0 && (
                <section>
                  <h2 className="text-[11px] font-medium uppercase tracking-wide text-[var(--text-subtle)]">
                    Mentioned in
                  </h2>
                  <ul className="mt-2 space-y-1.5">
                    {mentionedIn.map((id) => (
                      <li key={id}>
                        <Link
                          to={`/${id}`}
                          className="text-[15px] text-[var(--link)] no-underline hover:text-[var(--link-hover)] hover:underline underline-offset-2"
                        >
                          {titles.get(id) ?? id}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* Previous / Next topic in tree order */}
              {(prevTopic || nextTopic) && (
                <nav
                  aria-label="Topic navigation"
                  className="grid grid-cols-2 gap-3 border-t border-[var(--border)] pt-5"
                >
                  <div>
                    {prevTopic && (
                      <button
                        type="button"
                        onClick={() => navigateToTopic(prevTopic.id)}
                        className="group flex w-full flex-col rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] px-3.5 py-2.5 text-left transition-colors hover:border-[var(--border-strong)] cursor-pointer"
                      >
                        <span className="text-[11px] text-[var(--text-subtle)]">← Previous topic</span>
                        <span className="mt-0.5 truncate text-sm font-medium text-[var(--link)] group-hover:underline">
                          {prevTopic.title}
                        </span>
                      </button>
                    )}
                  </div>
                  <div>
                    {nextTopic && (
                      <button
                        type="button"
                        onClick={() => navigateToTopic(nextTopic.id)}
                        className="group flex w-full flex-col items-end rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] px-3.5 py-2.5 text-right transition-colors hover:border-[var(--border-strong)] cursor-pointer"
                      >
                        <span className="text-[11px] text-[var(--text-subtle)]">Next topic →</span>
                        <span className="mt-0.5 w-full truncate text-sm font-medium text-[var(--link)] group-hover:underline">
                          {nextTopic.title}
                        </span>
                      </button>
                    )}
                  </div>
                </nav>
              )}
            </article>
          )}
        </div>
      </aside>

      {/* Image / Diagram zoom overlay */}
      {zoomMedia && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Enlarged diagram"
          onClick={() => setZoomMedia(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-6 backdrop-blur-xs"
        >
          <button
            type="button"
            onClick={() => setZoomMedia(null)}
            aria-label="Close zoom overlay"
            className="absolute top-4 right-4 rounded-lg border border-zinc-700 bg-zinc-900 p-2 text-zinc-200 hover:bg-zinc-800 cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden />
          </button>
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] max-w-[92vw] overflow-auto rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-2xl"
          >
            {zoomMedia.kind === 'image' ? (
              <img
                src={zoomMedia.src}
                alt={zoomMedia.alt}
                className="max-h-[82vh] max-w-full rounded-lg dark:bg-zinc-100 dark:p-2"
              />
            ) : (
              <div
                className="min-w-[320px] [&_svg]:mx-auto [&_svg]:h-auto [&_svg]:max-h-[80vh] [&_svg]:max-w-full"
                dangerouslySetInnerHTML={{ __html: zoomMedia.svg }}
              />
            )}
          </div>
        </div>
      )}

      {/* Keyboard shortcuts "?" popup */}
      {helpOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Keyboard shortcuts"
          onClick={() => setHelpOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 text-[var(--text)] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[var(--border)] pb-2.5">
              <h2 className="text-sm font-semibold">Keyboard shortcuts</h2>
              <button
                type="button"
                onClick={() => setHelpOpen(false)}
                aria-label="Close shortcuts"
                className="rounded p-1 text-[var(--text-muted)] hover:bg-[var(--surface-elevated)] hover:text-[var(--text)] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden />
              </button>
            </div>
            <dl className="mt-3 space-y-2.5 text-sm">
              <ShortcutRow keys="[" label="Previous topic" />
              <ShortcutRow keys="]" label="Next topic" />
              <ShortcutRow keys="f" label="Toggle Focus reading mode" />
              <ShortcutRow keys="t" label="Toggle Light / Dark theme" />
              <ShortcutRow keys="?" label="Toggle this help popup" />
              <ShortcutRow keys="Esc" label="Close overlay or exit Focus" />
            </dl>
          </div>
        </div>
      )}
    </>
  );
}

function ShortcutRow({ keys, label }: { keys: string; label: string }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <dt className="text-[var(--text-muted)]">{label}</dt>
      <dd>
        <kbd className="rounded border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-2 py-0.5 font-mono text-xs text-[var(--text)]">
          {keys}
        </kbd>
      </dd>
    </div>
  );
}

function LinkList({ title, ids, titles }: { title: string; ids: string[]; titles: Map<string, string> }) {
  if (ids.length === 0) return null;
  return (
    <section>
      <h2 className="text-[11px] font-medium uppercase tracking-wide text-[var(--text-subtle)]">{title}</h2>
      <ul className="mt-2 space-y-1.5">
        {ids.map((id) => (
          <li key={id}>
            <Link
              to={`/${id}`}
              className="text-[15px] text-[var(--link)] no-underline hover:text-[var(--link-hover)] hover:underline underline-offset-2"
            >
              {titles.get(id) ?? id}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
