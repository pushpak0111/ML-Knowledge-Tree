import dagre from 'dagre';
import { Position, type Edge, type Node } from '@xyflow/react';
import type { NodeType, TreeNode } from '../types/knowledge';

export const NODE_WIDTH = 276;
export const NODE_HEIGHT = 92;

export type TopicNodeData = {
  title: string;
  nodeType: NodeType;
  summary: string;
  hasChildren: boolean;
  expanded: boolean;
  active: boolean;
  dimmed: boolean;
};

export type TopicFlowNode = Node<TopicNodeData, 'topic'>;

export function layoutTopics(nodes: TopicFlowNode[], edges: Edge[]): TopicFlowNode[] {
  const graph = new dagre.graphlib.Graph();
  graph.setDefaultEdgeLabel(() => ({}));
  graph.setGraph({ rankdir: 'LR', nodesep: 32, ranksep: 100, marginx: 24, marginy: 24 });

  for (const node of nodes) {
    graph.setNode(node.id, { width: NODE_WIDTH, height: NODE_HEIGHT });
  }
  for (const edge of edges) {
    graph.setEdge(edge.source, edge.target);
  }

  dagre.layout(graph);

  return nodes.map((node) => {
    const position = graph.node(node.id);
    return {
      ...node,
      position: {
        x: position.x - NODE_WIDTH / 2,
        y: position.y - NODE_HEIGHT / 2,
      },
    };
  });
}

export function toFlowNode(
  node: TreeNode,
  options: { hasChildren: boolean; expanded: boolean; active: boolean; dimmed?: boolean },
): TopicFlowNode {
  return {
    id: node.id,
    type: 'topic',
    position: { x: 0, y: 0 },
    data: {
      title: node.title,
      nodeType: node.type,
      summary: node.summary,
      hasChildren: options.hasChildren,
      expanded: options.expanded,
      active: options.active,
      dimmed: options.dimmed ?? false,
    },
    sourcePosition: Position.Right,
    targetPosition: Position.Left,
    draggable: false,
    connectable: false,
    selectable: true,
  };
}

export function toFlowEdges(pairs: { source: string; target: string }[]): Edge[] {
  return pairs.map((pair) => ({
    id: `${pair.source}->${pair.target}`,
    source: pair.source,
    target: pair.target,
    type: 'default',
    style: { stroke: 'var(--edge-stroke)', strokeWidth: 1.5 },
  }));
}
