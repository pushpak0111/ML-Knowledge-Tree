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
import { edgesForVisible, indexTree, visibleNodes, ancestorIds } from '../../lib/tree';
import { layoutTopics, NODE_HEIGHT, NODE_WIDTH, toFlowEdges, toFlowNode, type TopicFlowNode } from '../../lib/layout';
import { useKnowledgeStore } from '../../store/useKnowledgeStore';
import { NODE_TYPES, type NodeType, type TreeNode } from '../../types/knowledge';
import { TopicNode } from './TopicNode';
import { TYPE_STYLE } from './typeStyle';

const nodeTypes = { topic: TopicNode };

type TreeCanvasProps = {
  nodes: TreeNode[];
  onOpenNotes: () => void;
};

export function TreeCanvas(props: TreeCanvasProps) {
  return (
    <div className="relative h-full min-w-0 flex-1 bg-zinc-950">
      <ReactFlowProvider>
        <TreeFlow {...props} />
      </ReactFlowProvider>
    </div>
  );
}

function TreeFlow({ nodes, onOpenNotes }: TreeCanvasProps) {
  const navigate = useNavigate();
  const { nodeId } = useParams();
  const { fitView, setCenter } = useReactFlow();
  const fitViewRef = useRef(fitView);
  const setCenterRef = useRef(setCenter);
  fitViewRef.current = fitView;
  setCenterRef.current = setCenter;

  const expandedIds = useKnowledgeStore((state) => state.expandedIds);
  const toggleExpanded = useKnowledgeStore((state) => state.toggleExpanded);
  const keepBranchesOpen = useKnowledgeStore((state) => state.keepBranchesOpen);
  const collapseSubtreeOf = useKnowledgeStore((state) => state.collapseSubtreeOf);
  const reveal = useKnowledgeStore((state) => state.reveal);
  const expanded = useMemo(() => new Set(expandedIds), [expandedIds]);
  const { childrenOf } = useMemo(() => indexTree(nodes), [nodes]);
  const [typeFilter, setTypeFilter] = useState<NodeType | null>(null);

  const flow = useMemo(() => {
    const visible = visibleNodes(nodes, expanded);
    const drafts: TopicFlowNode[] = visible.map((node) =>
      toFlowNode(node, {
        hasChildren: (childrenOf.get(node.id)?.length ?? 0) > 0,
        expanded: expanded.has(node.id),
        active: node.id === nodeId,
        dimmed: typeFilter !== null && node.type !== typeFilter,
      }),
    );
    const edges: Edge[] = toFlowEdges(edgesForVisible(visible));
    return { nodes: layoutTopics(drafts, edges), edges, visibleKey: visible.map((node) => node.id).join('|') };
  }, [nodes, expanded, childrenOf, nodeId, typeFilter]);

  // Centre on selected node at zoom ~1.0 after layout (not fit-to-all)
  const prevSelectedRef = useRef<string | null>(null);
  useEffect(() => {
    if (!nodeId || nodeId === prevSelectedRef.current) return;
    prevSelectedRef.current = nodeId;
    const timer = window.setTimeout(() => {
      const target = flow.nodes.find((n) => n.id === nodeId);
      if (!target) return;
      const { x, y } = target.position;
      void setCenterRef.current(x + NODE_WIDTH / 2, y + NODE_HEIGHT / 2, { zoom: 1.1, duration: 320 });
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
        <span className="rounded-md border border-zinc-800 bg-zinc-900/90 px-3 py-1.5 text-xs font-semibold tracking-tight text-zinc-100 backdrop-blur-sm">
          ML Knowledge Tree
        </span>
        <button
          type="button"
          onClick={() => void fitViewRef.current({ padding: 0.28, duration: 280 })}
          className="rounded-md border border-zinc-700 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-100 hover:bg-zinc-800"
        >
          Fit view
        </button>
      </div>
      <ReactFlow
        nodes={flow.nodes}
        edges={flow.edges}
        nodeTypes={nodeTypes}
        forceColorMode="dark"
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
        <Background gap={20} color="#3f3f46" />
        <Controls showInteractive={false} position="bottom-left" />
      </ReactFlow>
      <div
        className="absolute right-3 bottom-3 z-10 flex flex-wrap items-center gap-1 rounded-lg border border-zinc-800 bg-zinc-900/90 px-2 py-1.5 backdrop-blur-sm"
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
                  ? `${style.badgeBg} ${style.text} ring-1 ring-zinc-400/50`
                  : 'border-transparent text-zinc-300 hover:bg-zinc-800'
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
