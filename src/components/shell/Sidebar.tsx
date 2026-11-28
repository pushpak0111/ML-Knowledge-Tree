import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ancestorIds, flattenOutline, indexTree } from '../../lib/tree';
import { useKnowledgeStore } from '../../store/useKnowledgeStore';
import type { TreeNode } from '../../types/knowledge';
import { TYPE_STYLE } from '../tree/typeStyle';

type SidebarProps = {
  nodes: TreeNode[];
  onOpenNotes: () => void;
};

export function Sidebar({ nodes, onOpenNotes }: SidebarProps) {
  const { nodeId } = useParams();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const reveal = useKnowledgeStore((s) => s.reveal);
  const keepBranchesOpen = useKnowledgeStore((s) => s.keepBranchesOpen);
  const collapseSubtreeOf = useKnowledgeStore((s) => s.collapseSubtreeOf);
  const { childrenOf } = indexTree(nodes);

  // Which nodes are "expanded" in the sidebar tree = ancestors of current
  const activePath = new Set(nodeId ? ancestorIds(nodes, nodeId) : []);
  if (nodeId) activePath.add(nodeId);

  // Build tree as map of parent → sorted children
  const outline = flattenOutline(nodes);

  // The sidebar shows only root + children of expanded ancestors
  // "expanded" in sidebar = node is in ancestor path of selected
  const sidebarExpanded = new Set(activePath);

  function handleClick(id: string) {
    reveal(ancestorIds(nodes, id));
    if (!keepBranchesOpen) {
      const target = nodes.find((n) => n.id === id);
      if (target?.parentId) {
        collapseSubtreeOf(target.parentId, id, childrenOf as Map<string, { id: string }[]>);
      }
    }
    onOpenNotes();
    void navigate(`/${id}`);
  }

  return (
    <>
      {/* Mobile toggle */}
      <button
        type="button"
        className="fixed top-3 left-3 z-30 md:hidden rounded-md border border-zinc-700 bg-zinc-900 p-2 text-zinc-400 hover:text-zinc-100"
        onClick={() => setSidebarOpen((v) => !v)}
        aria-label="Toggle sidebar"
      >
        <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M3 5h14M3 10h14M3 15h14" strokeLinecap="round" />
        </svg>
      </button>

      {/* Sidebar panel */}
      <aside
        className={`flex h-full w-64 shrink-0 flex-col border-r border-zinc-800 bg-zinc-900 transition-transform md:translate-x-0 ${
          sidebarOpen ? 'fixed inset-y-0 left-0 z-20 translate-x-0' : 'max-md:-translate-x-full max-md:fixed max-md:inset-y-0 max-md:left-0 max-md:z-20'
        } md:static md:flex`}
      >
        <div className="border-b border-zinc-800 px-4 py-4">
          <p className="text-sm font-semibold tracking-tight text-zinc-100">ML Knowledge Tree</p>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto px-2 py-3">
          <p className="px-2 pb-2 text-[11px] font-medium uppercase tracking-wide text-zinc-500">
            Topics
          </p>
          <TreeOutline
            outline={outline}
            activeId={nodeId ?? null}
            expandedInSidebar={sidebarExpanded}
            onSelect={handleClick}
          />
        </div>
      </aside>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-10 bg-black/50 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </>
  );
}

type TreeOutlineProps = {
  outline: { node: TreeNode; depth: number }[];
  activeId: string | null;
  expandedInSidebar: Set<string>;
  onSelect: (id: string) => void;
};

function TreeOutline({ outline, activeId, expandedInSidebar, onSelect }: TreeOutlineProps) {
  // Build parent-children map from outline
  const byDepth: { node: TreeNode; depth: number }[] = outline;

  // Filter: show root-level nodes always; show a child only if its parent is expanded
  // We track visible nodes by walking in order
  const visible: { node: TreeNode; depth: number }[] = [];
  const stack: { id: string; depth: number }[] = []; // stack of (id, depth) of open containers

  for (const item of byDepth) {
    if (item.depth === 0) {
      visible.push(item);
      if (expandedInSidebar.has(item.node.id)) {
        stack.length = 0;
        stack.push({ id: item.node.id, depth: 0 });
      } else {
        stack.length = 0;
      }
      continue;
    }

    // Show if its parent is expanded
    const parentInStack = stack.find((s) => s.depth === item.depth - 1);
    if (parentInStack) {
      visible.push(item);
      if (expandedInSidebar.has(item.node.id)) {
        // Remove any entries deeper than current depth
        while (stack.length > 0 && stack[stack.length - 1]!.depth >= item.depth) {
          stack.pop();
        }
        stack.push({ id: item.node.id, depth: item.depth });
      }
    }
  }

  return (
    <ul className="space-y-0.5">
      {visible.map(({ node, depth }) => {
        const active = node.id === activeId;
        const isExpanded = expandedInSidebar.has(node.id);
        // A node has children if the next item in the outline has depth+1
        const idx = byDepth.findIndex((o) => o.node.id === node.id);
        const hasChildrenActual = byDepth[idx + 1]?.depth === depth + 1;

        return (
          <li key={node.id}>
            <button
              type="button"
              onClick={() => onSelect(node.id)}
              style={{ paddingLeft: 8 + depth * 14 }}
              className={`flex w-full items-center gap-1.5 rounded-md py-1.5 pr-2 text-left text-sm transition-colors ${
                active
                  ? 'bg-zinc-800 text-zinc-100'
                  : 'text-zinc-400 hover:bg-zinc-800/60 hover:text-zinc-100'
              }`}
            >
              {hasChildrenActual ? (
                <svg
                  viewBox="0 0 16 16"
                  className={`h-3 w-3 shrink-0 text-zinc-500 transition-transform ${isExpanded ? 'rotate-90' : ''}`}
                  aria-hidden
                >
                  <path d="M5 3l6 5-6 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ) : (
                <span className="h-3 w-3 shrink-0" />
              )}
              {(() => {
                const style = TYPE_STYLE[node.type];
                const Icon = style.icon;
                return <Icon className={`h-3.5 w-3.5 shrink-0 ${style.text}`} aria-hidden />;
              })()}
              <span className="truncate">{node.title}</span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
