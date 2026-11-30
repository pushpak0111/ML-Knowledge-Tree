import { useEffect, useState } from 'react';
import { Navigate, Route, Routes, useParams } from 'react-router-dom';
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
  const [mobileNotes, setMobileNotes] = useState(false);
  const [focusMode, setFocusMode] = useState(false);
  const [notesScrolled, setNotesScrolled] = useState(false);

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
    <div className="flex h-full min-h-0">
      {!focusMode && (
        <TreeCanvas
          nodes={nodes}
          onOpenNotes={() => setMobileNotes(true)}
          dimmedByReading={notesScrolled}
        />
      )}
      <NotesPanel
        nodes={nodes}
        notes={notes}
        mobileOpen={mobileNotes}
        onClose={() => setMobileNotes(false)}
        focusMode={focusMode}
        onToggleFocus={() => setFocusMode((v) => !v)}
        onExitFocus={() => setFocusMode(false)}
        onScrolledChange={setNotesScrolled}
      />
    </div>
  );
}
