import type { TreeNode } from '../types/knowledge';

export type TreeIndex = {
  byId: Map<string, TreeNode>;
  childrenOf: Map<string, TreeNode[]>;
};

export function indexTree(nodes: TreeNode[]): TreeIndex {
  const byId = new Map<string, TreeNode>();
  const childrenOf = new Map<string, TreeNode[]>();

  for (const node of nodes) byId.set(node.id, node);

  for (const node of nodes) {
    if (node.parentId === null) continue;
    const siblings = childrenOf.get(node.parentId) ?? [];
    siblings.push(node);
    childrenOf.set(node.parentId, siblings);
  }

  for (const siblings of childrenOf.values()) {
    siblings.sort((a, b) => a.order - b.order || a.id.localeCompare(b.id));
  }

  return { byId, childrenOf };
}

export function findRoot(nodes: TreeNode[]): TreeNode | undefined {
  return nodes.find((node) => node.parentId === null);
}

/** Parent ids from the immediate parent up to the root. Empty when `id` is unknown or is the root. */
export function ancestorIds(nodes: TreeNode[], id: string): string[] {
  const { byId } = indexTree(nodes);
  if (!byId.has(id)) return [];

  const ids: string[] = [];
  const seen = new Set<string>();
  let parentId = byId.get(id)?.parentId ?? null;

  while (parentId) {
    if (seen.has(parentId)) break;
    seen.add(parentId);
    ids.push(parentId);
    parentId = byId.get(parentId)?.parentId ?? null;
  }

  return ids;
}

/** Root-to-node chain. Empty when `id` is not in the tree. */
export function pathTo(nodes: TreeNode[], id: string): TreeNode[] {
  const { byId } = indexTree(nodes);
  const node = byId.get(id);
  if (!node) return [];

  const ancestors = ancestorIds(nodes, id)
    .map((ancestorId) => byId.get(ancestorId))
    .filter((item): item is TreeNode => item !== undefined)
    .reverse();

  return [...ancestors, node];
}

export function visibleNodes(nodes: TreeNode[], expanded: ReadonlySet<string>): TreeNode[] {
  const { byId, childrenOf } = indexTree(nodes);
  const root = findRoot(nodes);
  if (!root) return [];

  const visible: TreeNode[] = [];

  const visit = (id: string, stack: ReadonlySet<string>) => {
    if (stack.has(id)) return;
    const node = byId.get(id);
    if (!node) return;
    visible.push(node);
    if (!expanded.has(id)) return;
    const next = new Set(stack);
    next.add(id);
    for (const child of childrenOf.get(id) ?? []) visit(child.id, next);
  };

  visit(root.id, new Set());
  return visible;
}

export function edgesForVisible(visible: TreeNode[]): { source: string; target: string }[] {
  const ids = new Set(visible.map((node) => node.id));
  const edges: { source: string; target: string }[] = [];
  for (const node of visible) {
    if (node.parentId && ids.has(node.parentId)) {
      edges.push({ source: node.parentId, target: node.id });
    }
  }
  return edges;
}

export function flattenOutline(nodes: TreeNode[]): { node: TreeNode; depth: number }[] {
  const { byId, childrenOf } = indexTree(nodes);
  const roots = nodes
    .filter((node) => node.parentId === null)
    .sort((a, b) => a.order - b.order || a.id.localeCompare(b.id));
  const outline: { node: TreeNode; depth: number }[] = [];

  const visit = (id: string, depth: number, stack: ReadonlySet<string>) => {
    if (stack.has(id)) return;
    const node = byId.get(id);
    if (!node) return;
    outline.push({ node, depth });
    const next = new Set(stack);
    next.add(id);
    for (const child of childrenOf.get(id) ?? []) visit(child.id, depth + 1, next);
  };

  for (const root of roots) visit(root.id, 0, new Set());
  return outline;
}
