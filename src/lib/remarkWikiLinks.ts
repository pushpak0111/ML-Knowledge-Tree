/**
 * Remark plugin: transforms [[id]] and [[id|label]] wiki-links
 * into mdast link nodes. Code blocks (fenced + inline) are skipped.
 *
 * The href is set to `#wiki-<id>` so the renderer can intercept it
 * without conflicting with real anchor links.
 */
import { visit } from 'unist-util-visit';
import type { Root, Text, Link, PhrasingContent } from 'mdast';

const WIKI = /\[\[([^\]\n]+)\]\]/g;

type WikiLinksOptions = {
  titles?: Map<string, string>;
};

export function remarkWikiLinks(options?: WikiLinksOptions) {
  const titles = options?.titles;
  return (tree: Root) => {
    visit(tree, 'text', (node: Text, index, parent) => {
      if (!parent || index === undefined) return;
      // Skip nodes inside code (inlineCode handled by remark, fenced by code)
      const parentType = (parent as { type: string }).type;
      if (parentType === 'code' || parentType === 'inlineCode') return;

      const matches: { match: RegExpExecArray; inner: string }[] = [];
      let m: RegExpExecArray | null;
      WIKI.lastIndex = 0;
      while ((m = WIKI.exec(node.value)) !== null) {
        matches.push({ match: m, inner: m[1].trim() });
      }
      if (matches.length === 0) return;

      // Build replacement array of Text and Link nodes
      const children: PhrasingContent[] = [];
      let last = 0;
      for (const { match, inner } of matches) {
        const start = match.index;
        if (start > last) {
          children.push({ type: 'text', value: node.value.slice(last, start) });
        }
        const [idPart, labelPart] = inner.split('|');
        const id = (idPart ?? '').split('#')[0]?.trim() ?? '';
        const explicitLabel = labelPart?.trim();
        const label = explicitLabel && explicitLabel.length > 0 ? explicitLabel : (titles?.get(id) ?? id);
        const link: Link = {
          type: 'link',
          url: `#wiki-${id}`,
          title: null,
          children: [{ type: 'text', value: label }],
        };
        children.push(link);
        last = start + match[0].length;
      }
      if (last < node.value.length) {
        children.push({ type: 'text', value: node.value.slice(last) });
      }

      (parent as { children: PhrasingContent[] }).children.splice(index, 1, ...children);
      // Don't visit the new nodes
      return index + children.length;
    });
  };
}
