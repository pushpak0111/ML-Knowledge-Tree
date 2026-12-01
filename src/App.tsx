import { useCallback, useEffect, useState } from 'react';
import { Navigate, Route, Routes, useParams } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import { NotesPanel } from './components/shell/NotesPanel';
import { TreeCanvas } from './components/tree/TreeCanvas';
import { ValidationScreen } from './components/ValidationScreen';
import { ancestorIds, findRoot, indexTree } from './lib/tree';
import { useKnowledgeStore } from './store/useKnowledgeStore';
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
  const { childrenOf } = indexTree(nodes);
  const [mobileTab, setMobileTab] = useState<'tree' | 'notes'>('tree');
  const [notesCollapsed, setNotesCollapsed] = useState(false);
  const [focusMode, setFocusMode] = useState(false);
  const [notesScrolled, setNotesScrolled] = useState(false);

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

  const handleCollapseNotes = useCallback(() => {
    setNotesCollapsed(true);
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

  return (
    <div className="flex h-full min-h-0 flex-col">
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

      <div className="relative flex min-h-0 flex-1">
        {!focusMode && (
          <div
            className={`min-h-0 min-w-0 flex-1 ${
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
          onCollapse={handleCollapseNotes}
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
