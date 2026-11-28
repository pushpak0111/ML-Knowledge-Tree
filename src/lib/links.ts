const FENCED_CODE = /```[\s\S]*?```/g;
const INLINE_CODE = /`[^`\n]*`/g;
const WIKI_LINK = /\[\[([^\]\n]+)\]\]/g;

/** Targets of [[id]], [[id|label]], and [[id#anchor]] outside code spans. */
export function extractWikiTargets(markdown: string): string[] {
  const source = markdown.replace(FENCED_CODE, '').replace(INLINE_CODE, '');
  const targets: string[] = [];
  for (const match of source.matchAll(WIKI_LINK)) {
    const inner = match[1].trim();
    const target = inner.split('|')[0]?.split('#')[0]?.trim() ?? '';
    if (target) targets.push(target);
  }
  return targets;
}
