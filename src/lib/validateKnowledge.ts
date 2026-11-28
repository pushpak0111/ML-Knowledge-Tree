import { splitFrontmatter } from './frontmatter';
import { extractWikiTargets } from './links';
import { indexTree } from './tree';
import {
  NODE_TYPES,
  type ContentFile,
  type KnowledgeCatalog,
  type NodeType,
  type ParsedNote,
  type TreeNode,
} from '../types/knowledge';

const KEBAB = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function inspectKnowledge(treeInput: unknown, files: ContentFile[]): KnowledgeCatalog {
  const errors: string[] = [];

  if (!Array.isArray(treeInput)) {
    return { ok: false, errors: ['src/data/tree.json must be a JSON array of nodes.'] };
  }

  const nodes: TreeNode[] = [];
  treeInput.forEach((value, index) => {
    const parsed = parseTreeNode(value, index);
    errors.push(...parsed.errors);
    if (parsed.node) nodes.push(parsed.node);
  });

  const seenIds = new Set<string>();
  for (const node of nodes) {
    if (seenIds.has(node.id)) errors.push(`Duplicate id "${node.id}" in src/data/tree.json.`);
    seenIds.add(node.id);
  }

  const uniqueNodes = nodes.filter((node, index) => nodes.findIndex((item) => item.id === node.id) === index);
  const { byId, childrenOf } = indexTree(uniqueNodes);

  const roots = uniqueNodes.filter((node) => node.parentId === null);
  if (roots.length === 0) errors.push('Tree has no root. One node must have "parentId": null.');
  if (roots.length > 1) {
    errors.push(`Tree has ${roots.length} roots (${roots.map((node) => node.id).join(', ')}). Exactly one root is required.`);
  }

  for (const node of uniqueNodes) {
    if (node.parentId === null) continue;
    if (!byId.has(node.parentId)) {
      errors.push(`Orphan "${node.id}": parentId "${node.parentId}" does not exist.`);
    }
  }

  errors.push(...findParentCycles(uniqueNodes));

  for (const [parentId, children] of childrenOf) {
    const orders = new Map<number, string>();
    for (const child of children) {
      const previous = orders.get(child.order);
      if (previous) {
        errors.push(
          `Duplicate order ${child.order} under "${parentId}" for "${previous}" and "${child.id}".`,
        );
      }
      orders.set(child.order, child.id);
    }
  }

  const notes = new Map<string, ParsedNote>();
  for (const file of files) {
    const parsed = parseNoteFile(file);
    errors.push(...parsed.errors);
    if (!parsed.note) continue;
    if (notes.has(parsed.note.id)) {
      errors.push(`Duplicate note id "${parsed.note.id}" in ${notes.get(parsed.note.id)?.filename} and ${parsed.note.filename}.`);
    }
    notes.set(parsed.note.id, parsed.note);
  }

  const filenames = new Set(files.map((file) => file.filename));

  for (const node of uniqueNodes) {
    const note = notes.get(node.id);
    const expectedFile = `${node.id}.md`;
    if (!note) {
      if (!filenames.has(expectedFile)) {
        errors.push(`Missing note file for "${node.id}" (expected src/content/${expectedFile}).`);
      }
      continue;
    }
    if (note.filename !== expectedFile) {
      errors.push(`Note id "${node.id}" is in "${note.filename}". Rename the file to ${expectedFile}.`);
    }
    if (note.title !== node.title) {
      errors.push(`Title mismatch for "${node.id}": tree.json says "${node.title}", note says "${note.title}".`);
    }
    if (note.type !== node.type) {
      errors.push(`Type mismatch for "${node.id}": tree.json says "${node.type}", note says "${note.type}".`);
    }
  }

  for (const note of notes.values()) {
    if (!byId.has(note.id)) {
      errors.push(`Orphan note src/content/${note.filename}: id "${note.id}" is not in tree.json.`);
    }
  }

  const ids = new Set(uniqueNodes.map((node) => node.id));
  for (const note of notes.values()) {
    const fieldRefs: [string, string[]][] = [
      ['prerequisites', note.prerequisites],
      ['related', note.related],
      ['alsoRelevantTo', note.alsoRelevantTo],
    ];
    for (const [field, refs] of fieldRefs) {
      for (const ref of refs) {
        if (!ids.has(ref)) {
          errors.push(`Broken ${field} reference "${ref}" in src/content/${note.filename}.`);
        }
      }
    }
    for (const target of extractWikiTargets(note.body)) {
      if (!ids.has(target)) {
        errors.push(`Broken [[${target}]] in src/content/${note.filename}.`);
      }
    }
  }

  if (errors.length > 0) return { ok: false, errors };
  return { ok: true, nodes: uniqueNodes, notes };
}

function parseTreeNode(value: unknown, index: number): { node?: TreeNode; errors: string[] } {
  const where = `tree.json[${index}]`;
  if (!isRecord(value)) return { errors: [`${where} must be an object.`] };

  const errors: string[] = [];
  const id = expectString(value.id, `${where}.id`, errors);
  if (id && !KEBAB.test(id)) errors.push(`${where}.id "${id}" must be kebab-case.`);

  const title = expectString(value.title, `${where}.title`, errors);
  if (title !== undefined && title.trim() === '') errors.push(`${where}.title must not be empty.`);

  const type = expectType(value.type, `${where}.type`, errors);
  const parentId = expectParentId(value.parentId, `${where}.parentId`, errors);
  const order = expectOrder(value.order, `${where}.order`, errors);
  const summary = expectString(value.summary, `${where}.summary`, errors);
  const tags = expectStringArray(value.tags, `${where}.tags`, errors);

  if (id === undefined || title === undefined || type === undefined || parentId === undefined || order === undefined || summary === undefined || tags === undefined) {
    return { errors };
  }
  if (errors.length > 0) return { errors };

  return {
    node: { id, title, type, parentId, order, summary, tags },
    errors: [],
  };
}

function parseNoteFile(file: ContentFile): { note?: ParsedNote; errors: string[] } {
  const where = `src/content/${file.filename}`;
  const split = splitFrontmatter(file.raw);
  if ('error' in split) return { errors: [`${where}: ${split.error}`] };

  const errors: string[] = [];
  const id = expectString(split.data.id, `${where} frontmatter id`, errors);
  if (id && !KEBAB.test(id)) errors.push(`${where} frontmatter id "${id}" must be kebab-case.`);
  const title = expectString(split.data.title, `${where} frontmatter title`, errors);
  const type = expectType(split.data.type, `${where} frontmatter type`, errors);
  const prerequisites = expectStringArray(split.data.prerequisites ?? [], `${where} prerequisites`, errors);
  const related = expectStringArray(split.data.related ?? [], `${where} related`, errors);
  const alsoRelevantTo = expectStringArray(split.data.alsoRelevantTo ?? [], `${where} alsoRelevantTo`, errors);

  if (!file.filename.endsWith('.md')) errors.push(`${where} must use a .md extension.`);

  if (id === undefined || title === undefined || type === undefined || prerequisites === undefined || related === undefined || alsoRelevantTo === undefined) {
    return { errors };
  }
  if (errors.length > 0) return { errors };

  return {
    note: {
      filename: file.filename,
      id,
      title,
      type,
      prerequisites,
      related,
      alsoRelevantTo,
      body: split.body.trim(),
    },
    errors: [],
  };
}

function findParentCycles(nodes: TreeNode[]): string[] {
  const byId = new Map(nodes.map((node) => [node.id, node]));
  const reported = new Set<string>();
  const errors: string[] = [];

  for (const start of nodes) {
    const chain: string[] = [];
    const seen = new Set<string>();
    let current: TreeNode | undefined = start;

    while (current) {
      if (seen.has(current.id)) {
        const startIndex = chain.indexOf(current.id);
        const cycle = [...chain.slice(startIndex), current.id];
        const key = [...cycle].sort().join('|');
        if (!reported.has(key)) {
          reported.add(key);
          errors.push(`Cycle in parent chain: ${cycle.join(' → ')}.`);
        }
        break;
      }
      seen.add(current.id);
      chain.push(current.id);
      current = current.parentId ? byId.get(current.parentId) : undefined;
    }
  }

  return errors;
}

function expectString(value: unknown, label: string, errors: string[]): string | undefined {
  if (typeof value !== 'string') {
    errors.push(`${label} must be a string.`);
    return undefined;
  }
  return value;
}

function expectType(value: unknown, label: string, errors: string[]): NodeType | undefined {
  if (typeof value !== 'string' || !NODE_TYPES.includes(value as NodeType)) {
    errors.push(`${label} must be one of: ${NODE_TYPES.join(', ')}.`);
    return undefined;
  }
  return value as NodeType;
}

function expectParentId(value: unknown, label: string, errors: string[]): string | null | undefined {
  if (value === null) return null;
  if (typeof value !== 'string' || !KEBAB.test(value)) {
    errors.push(`${label} must be null or a kebab-case id.`);
    return undefined;
  }
  return value;
}

function expectOrder(value: unknown, label: string, errors: string[]): number | undefined {
  if (typeof value !== 'number' || !Number.isInteger(value) || value < 0) {
    errors.push(`${label} must be a non-negative integer.`);
    return undefined;
  }
  return value;
}

function expectStringArray(value: unknown, label: string, errors: string[]): string[] | undefined {
  if (!Array.isArray(value) || value.some((item) => typeof item !== 'string')) {
    errors.push(`${label} must be an array of strings.`);
    return undefined;
  }
  for (const item of value) {
    if (!KEBAB.test(item)) errors.push(`${label} entry "${item}" must be a kebab-case id.`);
  }
  if (errors.some((error) => error.startsWith(label))) return undefined;
  return value;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}
