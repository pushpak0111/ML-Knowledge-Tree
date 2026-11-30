import { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ancestorIds, findRoot, indexTree, pathTo } from '../../lib/tree';
import { buildBacklinks } from '../../lib/backlinks';
import { useKnowledgeStore } from '../../store/useKnowledgeStore';
import { MarkdownRenderer } from './MarkdownRenderer';
import { TYPE_STYLE } from '../tree/typeStyle';
import type { ParsedNote, TreeNode } from '../../types/knowledge';
import { Link } from 'react-router-dom';

type NotesPanelProps = {
  nodes: TreeNode[];
  notes: Map<string, ParsedNote>;
  mobileOpen: boolean;
  onClose: () => void;
};

export function NotesPanel({ nodes, notes, mobileOpen, onClose }: NotesPanelProps) {
  const { nodeId } = useParams();
  const navigate = useNavigate();
  const node = nodeId ? nodes.find((item) => item.id === nodeId) : undefined;
  const note = nodeId ? notes.get(nodeId) : undefined;
  const root = findRoot(nodes);
  const titles = new Map(nodes.map((item) => [item.id, item.title]));
  const summaries = new Map(nodes.map((item) => [item.id, item.summary]));
  const panelRef = useRef<HTMLDivElement>(null);
  const [panelWidth, setPanelWidth] = useState<number | null>(null);

  function startResize(e: React.PointerEvent<HTMLDivElement>) {
    e.preventDefault();
    const prevUserSelect = document.body.style.userSelect;
    const prevCursor = document.body.style.cursor;
    document.body.style.userSelect = 'none';
    document.body.style.cursor = 'col-resize';

    const onMove = (moveEvent: PointerEvent) => {
      const minW = 320;
      const maxW = Math.max(minW, Math.floor(window.innerWidth * 0.6));
      const next = Math.min(maxW, Math.max(minW, window.innerWidth - moveEvent.clientX));
      setPanelWidth(next);
    };

    const onUp = () => {
      document.body.style.userSelect = prevUserSelect;
      document.body.style.cursor = prevCursor;
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  }

  const { childrenOf } = indexTree(nodes);
  const keepBranchesOpen = useKnowledgeStore((s) => s.keepBranchesOpen);
  const setKeepBranchesOpen = useKnowledgeStore((s) => s.setKeepBranchesOpen);
  const history = useKnowledgeStore((s) => s.history);
  const historyIndex = useKnowledgeStore((s) => s.historyIndex);
  const goBack = useKnowledgeStore((s) => s.goBack);
  const goForward = useKnowledgeStore((s) => s.goForward);
  const storeNavigate = useKnowledgeStore((s) => s.navigate);
  const reveal = useKnowledgeStore((s) => s.reveal);
  const collapseSubtreeOf = useKnowledgeStore((s) => s.collapseSubtreeOf);

  // Sync URL-driven selection into store history
  useEffect(() => {
    if (!nodeId) return;
    // Only push if different from current
    if (history[historyIndex] !== nodeId) {
      storeNavigate(nodeId, childrenOf as Map<string, { id: string }[]>);
    }
  }, [nodeId]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    document.title = node ? `${node.title} · ML Knowledge Tree` : 'ML Knowledge Tree';
  }, [node]);

  // Scroll to top when note changes
  useEffect(() => {
    if (panelRef.current) panelRef.current.scrollTop = 0;
  }, [nodeId]);

  // Backlinks
  const backlinks = buildBacklinks(notes);
  const mentionedIn = nodeId ? (backlinks.get(nodeId) ?? []) : [];

  function handleWikiLink(id: string) {
    // Reveal ancestor path
    const ancestors = ancestorIds(nodes, id);
    reveal(ancestors);
    // Accordion: collapse siblings unless keepBranchesOpen
    if (!keepBranchesOpen) {
      // Find parent of target node
      const target = nodes.find((n) => n.id === id);
      if (target?.parentId) {
        collapseSubtreeOf(target.parentId, id, childrenOf as Map<string, { id: string }[]>);
      }
    }
    void navigate(`/${id}`);
    onClose();
  }

  function handleBack() {
    const prevId = goBack();
    if (prevId) {
      reveal(ancestorIds(nodes, prevId));
      void navigate(`/${prevId}`);
    }
  }

  function handleForward() {
    const nextId = goForward();
    if (nextId) {
      reveal(ancestorIds(nodes, nextId));
      void navigate(`/${nextId}`);
    }
  }

  const canBack = historyIndex > 0;
  const canForward = historyIndex < history.length - 1;

  return (
    <aside
      style={{ '--notes-w': panelWidth !== null ? `${panelWidth}px` : '40vw' } as React.CSSProperties}
      className={`relative flex h-full flex-col border-l border-zinc-800 bg-zinc-900 md:static md:w-[var(--notes-w)] md:min-w-[320px] md:max-w-[60vw] md:shrink-0 ${
        mobileOpen ? 'fixed inset-0 z-20' : 'max-md:hidden'
      }`}
    >
      {/* Left-edge drag handle for resizing on desktop */}
      <div
        role="separator"
        aria-orientation="vertical"
        aria-label="Resize notes panel"
        onPointerDown={startResize}
        className="hidden md:block absolute inset-y-0 -left-0.5 z-10 w-1.5 cursor-col-resize transition-colors hover:bg-sky-500/40 active:bg-sky-500/60"
      />
      {/* Mobile header */}
      <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-3 md:hidden">
        <p className="text-sm font-medium text-zinc-200">Notes</p>
        <button type="button" onClick={onClose} className="text-sm text-zinc-400 hover:text-zinc-100">
          Close
        </button>
      </div>

      {/* Top bar: back/forward + branch toggle */}
      <div className="flex items-center gap-2 border-b border-zinc-800 px-4 py-2">
        <button
          type="button"
          disabled={!canBack}
          onClick={handleBack}
          className="rounded px-2 py-1 text-xs text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100 disabled:opacity-30 disabled:cursor-not-allowed"
          title="Go back"
        >
          ← Back
        </button>
        <button
          type="button"
          disabled={!canForward}
          onClick={handleForward}
          className="rounded px-2 py-1 text-xs text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100 disabled:opacity-30 disabled:cursor-not-allowed"
          title="Go forward"
        >
          Forward →
        </button>
        <div className="flex-1" />
        <label className="flex cursor-pointer items-center gap-1.5 text-[11px] text-zinc-500 select-none">
          <input
            type="checkbox"
            className="h-3 w-3 accent-sky-400"
            checked={keepBranchesOpen}
            onChange={(e) => setKeepBranchesOpen(e.target.checked)}
          />
          Keep other branches open
        </label>
      </div>

      <div ref={panelRef} className="min-h-0 flex-1 overflow-y-auto px-5 py-5">
        {!node || !note ? (
          <div className="space-y-3">
            <p className="text-sm text-zinc-300">No topic for "{nodeId ?? ''}".</p>
            {root ? (
              <Link to={`/${root.id}`} className="text-sm text-sky-300 hover:text-sky-200">
                Back to {root.title}
              </Link>
            ) : null}
          </div>
        ) : (
          <article className="space-y-5">
            {/* Breadcrumbs */}
            <nav className="text-xs leading-5 text-zinc-500" aria-label="Breadcrumb">
              {pathTo(nodes, node.id).map((crumb, index) => (
                <span key={crumb.id}>
                  {index > 0 ? <span className="px-1">›</span> : null}
                  <Link to={`/${crumb.id}`} className="hover:text-zinc-200">
                    {crumb.title}
                  </Link>
                </span>
              ))}
            </nav>

            {/* Header */}
            <header>
              <h1 className="text-xl font-semibold tracking-tight text-zinc-50">{node.title}</h1>
              {(() => {
                const style = TYPE_STYLE[node.type];
                const Icon = style.icon;
                return (
                  <div className="mt-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${style.badgeBg} ${style.text}`}
                    >
                      <Icon className="h-3.5 w-3.5" aria-hidden />
                      {style.label}
                    </span>
                  </div>
                );
              })()}
              <p className="mt-2 text-sm text-zinc-300">{node.summary}</p>
              <p className="mt-2 font-mono text-[11px] text-zinc-500">#{node.id}</p>
              {node.tags.length > 0 ? (
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {node.tags.map((tag) => (
                    <li key={tag} className="rounded bg-zinc-800 px-2 py-0.5 text-[11px] text-zinc-400">
                      {tag}
                    </li>
                  ))}
                </ul>
              ) : null}
            </header>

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
                />
              ) : (
                <p className="mt-2 text-sm text-zinc-500">This note has no body yet.</p>
              )}
            </section>

            {/* Related (from frontmatter) */}
            <LinkList title="Related" ids={note.related} titles={titles} />
            <LinkList title="Also relevant" ids={note.alsoRelevantTo} titles={titles} />

            {/* Backlinks */}
            {mentionedIn.length > 0 && (
              <section>
                <h2 className="text-[11px] font-medium uppercase tracking-wide text-zinc-500">
                  Mentioned in
                </h2>
                <ul className="mt-2 space-y-1">
                  {mentionedIn.map((id) => (
                    <li key={id}>
                      <Link to={`/${id}`} className="text-sm text-sky-300 hover:text-sky-200">
                        {titles.get(id) ?? id}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </article>
        )}
      </div>
    </aside>
  );
}

function LinkList({ title, ids, titles }: { title: string; ids: string[]; titles: Map<string, string> }) {
  if (ids.length === 0) return null;
  return (
    <section>
      <h2 className="text-[11px] font-medium uppercase tracking-wide text-zinc-500">{title}</h2>
      <ul className="mt-2 space-y-1">
        {ids.map((id) => (
          <li key={id}>
            <Link to={`/${id}`} className="text-sm text-sky-300 hover:text-sky-200">
              {titles.get(id) ?? id}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
