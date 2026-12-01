import { useCallback, useEffect, useRef, useState } from 'react';
import { Navigate, Route, Routes, useParams } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { NotesPanel } from './components/shell/NotesPanel';
import { TreeCanvas } from './components/tree/TreeCanvas';
import { ValidationScreen } from './components/ValidationScreen';
import { ancestorIds, findRoot, indexTree } from './lib/tree';
import {
  clampNotesWidth,
  MAX_NOTES_RATIO,
  MIN_NOTES_WIDTH,
  MIN_TREE_WIDTH,
  useKnowledgeStore,
} from './store/useKnowledgeStore';
import type { ParsedNote, TreeNode } from './types/knowledge';

type ShellProps = {
  nodes: TreeNode[];
  notes: Map<string, ParsedNote>;
};

export function AppRoutes({ nodes, notes }: ShellProps) {
  const root = findRoot(nodes);
  if (!root) return <ValidationScreen errors={['Tree has no root node.']} />;

  return (
    <Routes>
      <Route path="/" element={<Navigate to={`/${root.id}`} replace />} />
      <Route path="/:nodeId" element={<KnowledgeShell nodes={nodes} notes={notes} />} />
    </Routes>
  );
}

function KnowledgeShell({ nodes, notes }: ShellProps) {
  const { nodeId } = useParams();
  const reveal = useKnowledgeStore((state) => state.reveal);
  const keepBranchesOpen = useKnowledgeStore((state) => state.keepBranchesOpen);
  const collapseSubtreeOf = useKnowledgeStore((state) => state.collapseSubtreeOf);
  const notesWidth = useKnowledgeStore((state) => state.notesWidth);
  const setNotesWidth = useKnowledgeStore((state) => state.setNotesWidth);
  const resetNotesWidth = useKnowledgeStore((state) => state.resetNotesWidth);
  const { childrenOf } = indexTree(nodes);

  const [mobileTab, setMobileTab] = useState<'tree' | 'notes'>('tree');
  const [notesCollapsed, setNotesCollapsed] = useState(false);
  const [focusMode, setFocusMode] = useState(false);
  const [notesScrolled, setNotesScrolled] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const workspaceRef = useRef<HTMLDivElement>(null);
  const activePointerIdRef = useRef<number | null>(null);
  const latestWidthRef = useRef<number | null>(null);
  const prevBodyStyleRef = useRef<{ userSelect: string; cursor: string } | null>(null);

  const handleOpenNotes = useCallback(() => {
    setMobileTab('notes');
    setNotesCollapsed(false);
  }, []);

  const handleToggleFocus = useCallback(() => {
    setNotesCollapsed(false);
    setFocusMode((v) => !v);
  }, []);

  const handleExitFocus = useCallback(() => {
    setFocusMode(false);
  }, []);

  const handleCloseMobile = useCallback(() => {
    setMobileTab('tree');
  }, []);

  useEffect(() => {
    if (!nodeId) return;
    const ancestors = ancestorIds(nodes, nodeId);
    reveal(ancestors);

    if (!keepBranchesOpen) {
      const target = nodes.find((n) => n.id === nodeId);
      if (target?.parentId) {
        collapseSubtreeOf(
          target.parentId,
          nodeId,
          childrenOf as Map<string, { id: string }[]>,
        );
      }
    }
  }, [nodeId]); // eslint-disable-line react-hooks/exhaustive-deps

  // Clamp persisted width on viewport resize
  useEffect(() => {
    const onResize = () => {
      if (notesWidth === null) return;
      const wsWidth = workspaceRef.current?.getBoundingClientRect().width ?? window.innerWidth;
      const clamped = clampNotesWidth(notesWidth, wsWidth);
      if (clamped !== notesWidth) {
        setNotesWidth(clamped, false, wsWidth);
      }
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [notesWidth, setNotesWidth]);

  // Restore body styles on unmount if a drag was active
  useEffect(() => {
    return () => {
      if (prevBodyStyleRef.current) {
        document.body.style.userSelect = prevBodyStyleRef.current.userSelect;
        document.body.style.cursor = prevBodyStyleRef.current.cursor;
        prevBodyStyleRef.current = null;
      }
    };
  }, []);

  const handleDividerPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    e.preventDefault();
    e.stopPropagation();
    activePointerIdRef.current = e.pointerId;
    latestWidthRef.current = null;
    e.currentTarget.setPointerCapture(e.pointerId);

    prevBodyStyleRef.current = {
      userSelect: document.body.style.userSelect,
      cursor: document.body.style.cursor,
    };
    document.body.style.userSelect = 'none';
    document.body.style.cursor = 'col-resize';
    setIsDragging(true);
  };

  const handleDividerPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (activePointerIdRef.current !== e.pointerId) return;
    const rect = workspaceRef.current?.getBoundingClientRect();
    const wsWidth = rect?.width ?? window.innerWidth;
    const rightEdge = rect?.right ?? window.innerWidth;
    const rawWidth = rightEdge - e.clientX;
    const clamped = clampNotesWidth(rawWidth, wsWidth);
    latestWidthRef.current = clamped;
    setNotesWidth(clamped, false, wsWidth);
  };

  const finishDrag = (e: React.PointerEvent<HTMLDivElement>, persist: boolean) => {
    if (activePointerIdRef.current !== e.pointerId) return;
    activePointerIdRef.current = null;
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore if pointer capture already released
    }
    if (prevBodyStyleRef.current) {
      document.body.style.userSelect = prevBodyStyleRef.current.userSelect;
      document.body.style.cursor = prevBodyStyleRef.current.cursor;
      prevBodyStyleRef.current = null;
    }
    setIsDragging(false);
    if (persist && latestWidthRef.current !== null) {
      const wsWidth = workspaceRef.current?.getBoundingClientRect().width ?? window.innerWidth;
      setNotesWidth(latestWidthRef.current, true, wsWidth);
    }
    latestWidthRef.current = null;
  };

  const handleDividerKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    const wsWidth = workspaceRef.current?.getBoundingClientRect().width ?? window.innerWidth;
    const step = e.shiftKey ? 48 : 24;
    const current = notesWidth ?? Math.round(wsWidth * 0.4);
    const delta = e.key === 'ArrowLeft' ? step : -step;
    setNotesWidth(current + delta, true, wsWidth);
  };

  const wsWidthForAria =
    workspaceRef.current?.getBoundingClientRect().width ??
    (typeof window !== 'undefined' ? window.innerWidth : 1200);
  const maxNotesAria = Math.max(
    MIN_NOTES_WIDTH,
    Math.min(Math.floor(wsWidthForAria * MAX_NOTES_RATIO), wsWidthForAria - MIN_TREE_WIDTH),
  );
  const currentNotesAria = notesWidth ?? Math.round(wsWidthForAria * 0.4);

  return (
    <div className="flex h-full min-h-0 flex-col overflow-hidden">
      {/* Below 600px: two top tabs ("Tree" / "Notes") */}
      {!focusMode && (
        <div
          role="tablist"
          aria-label="View switch"
          className="flex h-10 shrink-0 border-b border-[var(--border)] bg-[var(--surface)] min-[600px]:hidden"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mobileTab === 'tree'}
            onClick={() => setMobileTab('tree')}
            className={`flex-1 text-xs font-medium transition-colors cursor-pointer ${
              mobileTab === 'tree'
                ? 'border-b-2 border-[var(--accent)] text-[var(--text)]'
                : 'text-[var(--text-muted)] hover:text-[var(--text)]'
            }`}
          >
            Tree
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mobileTab === 'notes'}
            onClick={() => setMobileTab('notes')}
            className={`flex-1 text-xs font-medium transition-colors cursor-pointer ${
              mobileTab === 'notes'
                ? 'border-b-2 border-[var(--accent)] text-[var(--text)]'
                : 'text-[var(--text-muted)] hover:text-[var(--text)]'
            }`}
          >
            Notes
          </button>
        </div>
      )}

      {/* Main horizontal flexbox workspace: Tree | Divider | Notes */}
      <div ref={workspaceRef} className="relative flex min-h-0 flex-1 overflow-hidden">
        {!focusMode && (
          <div
            className={`min-h-0 min-w-0 min-[600px]:min-w-[150px] flex-1 ${
              mobileTab === 'tree' ? 'flex' : 'max-[599px]:hidden min-[600px]:flex'
            }`}
          >
            <TreeCanvas
              nodes={nodes}
              onOpenNotes={handleOpenNotes}
              dimmedByReading={notesScrolled && !notesCollapsed}
            />
          </div>
        )}

        {/* Draggable vertical divider (dedicated flex child, >= 600px) */}
        {!focusMode && !notesCollapsed && (
          <div
            role="separator"
            tabIndex={0}
            aria-orientation="vertical"
            aria-label="Resize notes panel"
            aria-valuemin={MIN_NOTES_WIDTH}
            aria-valuemax={maxNotesAria}
            aria-valuenow={currentNotesAria}
            title="Drag or use Left/Right arrows to resize · Double-click to reset width"
            onPointerDown={handleDividerPointerDown}
            onPointerMove={handleDividerPointerMove}
            onPointerUp={(e) => finishDrag(e, true)}
            onPointerCancel={(e) => finishDrag(e, false)}
            onDoubleClick={resetNotesWidth}
            onKeyDown={handleDividerKeyDown}
            className="hidden min-[600px]:flex relative z-20 w-2 shrink-0 touch-none cursor-col-resize items-center justify-center bg-[var(--bg)] select-none focus:outline-none group"
          >
            {/* Subtle 1px visible line, highlighted on hover/drag/focus */}
            <div
              className={`h-full w-[2px] transition-colors ${
                isDragging
                  ? 'bg-[var(--accent)]'
                  : 'bg-[var(--border)] group-hover:bg-[var(--accent)] group-focus-visible:bg-[var(--accent)]'
              }`}
            />
            <button
              type="button"
              aria-label="Collapse notes panel"
              title="Collapse notes panel"
              onPointerDown={(e) => e.stopPropagation()}
              onDoubleClick={(e) => e.stopPropagation()}
              onClick={() => setNotesCollapsed(true)}
              className="absolute left-1/2 -translate-x-1/2 flex h-8 w-5 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] shadow-sm transition-colors hover:bg-[var(--surface-elevated)] hover:text-[var(--text)] cursor-pointer"
            >
              <ChevronRight className="h-3.5 w-3.5" aria-hidden />
            </button>
          </div>
        )}

        {notesCollapsed && !focusMode && (
          <button
            type="button"
            onClick={() => setNotesCollapsed(false)}
            className="hidden min-[600px]:inline-flex fixed right-3 top-1/2 -translate-y-1/2 z-20 items-center gap-1 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-2.5 py-2 text-xs font-medium text-[var(--text)] shadow-md hover:bg-[var(--surface-elevated)] cursor-pointer"
            title="Open notes panel"
          >
            <ChevronLeft className="h-3.5 w-3.5" aria-hidden />
            <span>Open notes</span>
          </button>
        )}

        <NotesPanel
          nodes={nodes}
          notes={notes}
          mobileOpen={mobileTab === 'notes'}
          collapsed={notesCollapsed}
          notesWidth={notesWidth}
          onClose={handleCloseMobile}
          focusMode={focusMode}
          onToggleFocus={handleToggleFocus}
          onExitFocus={handleExitFocus}
          onScrolledChange={setNotesScrolled}
        />
      </div>
    </div>
  );
}
