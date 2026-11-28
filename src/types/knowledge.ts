export const NODE_TYPES = [
  'concept',
  'algorithm',
  'technique',
  'metric',
  'tool',
  'category',
] as const;

export type NodeType = (typeof NODE_TYPES)[number];

/** One structural parent. Unknown JSON fields are ignored so a future reference-node field can be added. */
export type TreeNode = {
  id: string;
  title: string;
  type: NodeType;
  parentId: string | null;
  order: number;
  summary: string;
  tags: string[];
};

export type ParsedNote = {
  filename: string;
  id: string;
  title: string;
  type: NodeType;
  prerequisites: string[];
  related: string[];
  alsoRelevantTo: string[];
  body: string;
};

export type ContentFile = {
  filename: string;
  raw: string;
};

export type KnowledgeCatalog =
  | { ok: true; nodes: TreeNode[]; notes: Map<string, ParsedNote> }
  | { ok: false; errors: string[] };
