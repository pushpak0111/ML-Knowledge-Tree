import { extractWikiTargets } from './links';
import type { ParsedNote } from '../types/knowledge';

/** Returns a map from target-id → list of note-ids that mention it. */
export function buildBacklinks(notes: Map<string, ParsedNote>): Map<string, string[]> {
  const backlinks = new Map<string, string[]>();

  for (const note of notes.values()) {
    const targets = new Set(extractWikiTargets(note.body));
    // Also include prerequisites + related + alsoRelevantTo as backlinks
    for (const ref of [...note.prerequisites, ...note.related, ...note.alsoRelevantTo]) {
      targets.add(ref);
    }
    for (const target of targets) {
      if (target === note.id) continue; // skip self-references
      const list = backlinks.get(target) ?? [];
      list.push(note.id);
      backlinks.set(target, list);
    }
  }

  return backlinks;
}
