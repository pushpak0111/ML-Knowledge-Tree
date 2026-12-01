import { useEffect, useMemo, useRef, useCallback, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Background,
  Controls,
  ReactFlow,
  ReactFlowProvider,
  useReactFlow,
  type Edge,
} from '@xyflow/react';
import { Moon, Sun } from 'lucide-react';
import { edgesForVisible, indexTree, visibleNodes, ancestorIds } from '../../lib/tree';
import { layoutTopics, NODE_HEIGHT, NODE_WIDTH, toFlowEdges, toFlowNode, type TopicFlowNode } from '../../lib/layout';
import { useKnowledgeStore } from '../../store/useKnowledgeStore';
import { useThemeStore } from '../../store/useThemeStore';
import { NODE_TYPES, type NodeType, type TreeNode } from '../../types/knowledge';
import { TopicNode } from './TopicNode';
import { TYPE_STYLE } from './typeStyle';

const nodeTypes = { topic: TopicNode };

type TreeCanvasProps = {
  nodes: TreeNode[];
  onOpenNotes: () => void;
  dimmedByReading?: boolean;
};

export function TreeCanvas(props: TreeCanvasProps) {
  return (
    <div
      className={`relative h-full min-w-0 flex-1 bg-[var(--bg)] transition-opacity duration-200 ${
        props.dimmedByReading ? 'opacity-60' : 'opacity-100'
      }`}
    >
      <ReactFlowProvider>
        <TreeFlow {...props} />
      </ReactFlowProvider>
    </div>
  );
}

function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
}

function TreeFlow({ nodes, onOpenNotes, dimmedByReading = false }: TreeCanvasProps) {
  const navigate = useNavigate();
  const { nodeId } = useParams();
  const { fitView, setCenter } = useReactFlow();
  const fitViewRef = useRef(fitView);
  const setCenterRef = useRef(setCenter);
  fitViewRef.current = fitView;
  setCenterRef.current = setCenter;

  const theme = useThemeStore((s) => s.theme);
  const toggleTheme = useThemeStore((s) => s.toggleTheme);

  const expandedIds = useKnowledgeStore((state) => state.expandedIds);
  const toggleExpanded = useKnowledgeStore((state) => state.toggleExpanded);
  const keepBranchesOpen = useKnowledgeStore((state) => state.keepBranchesOpen);
  const collapseSubtreeOf = useKnowledgeStore((state) => state.collapseSubtreeOf);
  const reveal = useKnowledgeStore((state) => state.reveal);
  const expanded = useMemo(() => new Set(expandedIds), [expandedIds]);
  const { childrenOf } = useMemo(() => indexTree(nodes), [nodes]);
  const [typeFilter, setTypeFilter] = useState<NodeType | null>(null);

  const activePathIds = useMemo(() => {
    if (!nodeId) return new Set<string>();
    return new Set([...ancestorIds(nodes, nodeId), nodeId]);
  }, [nodes, nodeId]);

  const flow = useMemo(() => {
    const visible = visibleNodes(nodes, expanded);
    const drafts: TopicFlowNode[] = visible.map((node) => {
      const filteredOut = typeFilter !== null && node.type !== typeFilter;
      const readingDimmed = dimmedByReading && activePathIds.size > 0 && !activePathIds.has(node.id);
      return toFlowNode(node, {
        hasChildren: (childrenOf.get(node.id)?.length ?? 0) > 0,
        expanded: expanded.has(node.id),
        active: node.id === nodeId,
        dimmed: filteredOut || readingDimmed,
      });
    });
    const edges: Edge[] = toFlowEdges(edgesForVisible(visible)).map((edge) => {
      const onPath = activePathIds.has(edge.source) && activePathIds.has(edge.target);
      return dimmedByReading && activePathIds.size > 0 && !onPath
        ? { ...edge, style: { ...edge.style, opacity: 0.2 } }
        : edge;
    });
    return { nodes: layoutTopics(drafts, edges), edges, visibleKey: visible.map((node) => node.id).join('|') };
  }, [nodes, expanded, childrenOf, nodeId, typeFilter, dimmedByReading, activePathIds]);

  // Centre on selected node at zoom ~1.1 after layout (not fit-to-all)
  const prevSelectedRef = useRef<string | null>(null);
  useEffect(() => {
    if (!nodeId || nodeId === prevSelectedRef.current) return;
    prevSelectedRef.current = nodeId;
    const timer = window.setTimeout(() => {
      const target = flow.nodes.find((n) => n.id === nodeId);
      if (!target) return;
      const { x, y } = target.position;
      void setCenterRef.current(x + NODE_WIDTH / 2, y + NODE_HEIGHT / 2, {
        zoom: 1.1,
        duration: prefersReducedMotion() ? 0 : 320,
      });
    }, 50);
    return () => window.clearTimeout(timer);
  }, [nodeId, flow.nodes]);

  const handleNodeClick = useCallback(
    (_: React.MouseEvent, node: { id: string }) => {
      const id = node.id;

      // Accordion: collapse siblings if not keepBranchesOpen
      if (!keepBranchesOpen) {
        const treeNode = nodes.find((n) => n.id === id);
        if (treeNode?.parentId) {
          collapseSubtreeOf(treeNode.parentId, id, childrenOf as Map<string, { id: string }[]>);
        }
      }

      toggleExpanded(id);
      reveal(ancestorIds(nodes, id));
      onOpenNotes();
      void navigate(`/${id}`);
    },
    [keepBranchesOpen, nodes, childrenOf, toggleExpanded, collapseSubtreeOf, reveal, ancestorIds, onOpenNotes, navigate],
  );

  return (
    <>
      <div className="absolute top-3 left-3 z-10 flex items-center gap-2">
        <span className="rounded-md border border-[var(--border)] bg-[var(--surface)]/90 px-3 py-1.5 text-xs font-semibold tracking-tight text-[var(--text)] backdrop-blur-sm">
          ML Knowledge Tree
        </span>
        <button
          type="button"
          onClick={() =>
            void fitViewRef.current({ padding: 0.28, duration: prefersReducedMotion() ? 0 : 280 })
          }
          className="rounded-md border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium text-[var(--text)] hover:bg-[var(--surface-elevated)] cursor-pointer"
        >
          Fit view
        </button>
      </div>

      {/* Mobile top-right theme toggle (desktop toggle is in NotesPanel top-right) */}
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
        title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
        className="min-[600px]:hidden absolute top-3 right-3 z-10 rounded-md border border-[var(--border-strong)] bg-[var(--surface)] p-1.5 text-[var(--text-muted)] hover:bg-[var(--surface-elevated)] hover:text-[var(--text)] cursor-pointer"
      >
        {theme === 'dark' ? <Sun className="h-4 w-4" aria-hidden /> : <Moon className="h-4 w-4" aria-hidden />}
      </button>

      <ReactFlow
        nodes={flow.nodes}
        edges={flow.edges}
        nodeTypes={nodeTypes}
        forceColorMode={theme}
        minZoom={0.2}
        maxZoom={2.0}
        nodesDraggable={false}
        nodesConnectable={false}
        elementsSelectable
        panOnDrag
        zoomOnScroll
        proOptions={{ hideAttribution: false }}
        onNodeClick={handleNodeClick}
      >
        <Background gap={20} color={theme === 'dark' ? '#3f3f46' : '#d4d4d8'} />
        <Controls showInteractive={false} position="bottom-left" />
      </ReactFlow>

      <div
        className="absolute right-3 bottom-3 z-10 flex flex-wrap items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface)]/90 px-2 py-1.5 backdrop-blur-sm"
        aria-label="Node type filter"
      >
        {NODE_TYPES.map((type) => {
          const style = TYPE_STYLE[type];
          const Icon = style.icon;
          const active = typeFilter === type;
          const dimmed = typeFilter !== null && !active;
          return (
            <button
              key={type}
              type="button"
              onClick={() => setTypeFilter((prev) => (prev === type ? null : type))}
              className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-1 text-[11px] font-medium transition-opacity cursor-pointer ${
                active
                  ? `${style.badgeBg} ${style.text} ring-1 ring-[var(--border-strong)]`
                  : 'border-transparent text-[var(--text-muted)] hover:bg-[var(--surface-elevated)] hover:text-[var(--text)]'
              } ${dimmed ? 'opacity-45' : 'opacity-100'}`}
              title={active ? `Clear ${style.label} filter` : `Filter by ${style.label}`}
            >
              <Icon className={`h-3.5 w-3.5 shrink-0 ${style.text}`} aria-hidden />
              <span>{style.label}</span>
            </button>
          );
        })}
      </div>
    </>
  );
}
