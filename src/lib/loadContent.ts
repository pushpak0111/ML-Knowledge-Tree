import type { ContentFile } from '../types/knowledge';

/**
 * Every markdown file under src/content is a note.
 * `import: 'default'` unwraps Vite's raw-string module so callers receive the file text.
 */
export function loadContentFiles(): ContentFile[] {
  const modules = import.meta.glob('/src/content/*.md', {
    query: '?raw',
    import: 'default',
    eager: true,
  });

  return Object.entries(modules).map(([path, mod]) => ({
    filename: path.slice(path.lastIndexOf('/') + 1),
    raw: asRaw(mod, path),
  }));
}

function asRaw(mod: unknown, path: string): string {
  if (typeof mod === 'string') return mod;
  if (isModuleWithDefault(mod)) return mod.default;
  throw new Error(`Could not read note file ${path} as text.`);
}

function isModuleWithDefault(mod: unknown): mod is { default: string } {
  return (
    typeof mod === 'object' &&
    mod !== null &&
    'default' in mod &&
    typeof mod.default === 'string'
  );
}
