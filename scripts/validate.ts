import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { inspectKnowledge } from '../src/lib/validateKnowledge';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

function main(): void {
  const treePath = join(root, 'src', 'data', 'tree.json');
  const contentDir = join(root, 'src', 'content');

  let tree: unknown;
  try {
    tree = JSON.parse(readFileSync(treePath, 'utf8'));
  } catch (error) {
    return fail([`Could not read src/data/tree.json. ${errorText(error)}`]);
  }

  let filenames: string[];
  try {
    filenames = readdirSync(contentDir).filter((name: string) => name.endsWith('.md'));
  } catch (error) {
    return fail([`Could not read src/content. ${errorText(error)}`]);
  }

  const files = filenames.map((filename) => ({
    filename,
    raw: readFileSync(join(contentDir, filename), 'utf8'),
  }));

  const result = inspectKnowledge(tree, files);
  if (!result.ok) return fail(result.errors);

  console.log(`Validated ${result.notes.size} notes and ${result.nodes.length} tree nodes.`);
}

function fail(errors: string[]): never {
  console.error(`Knowledge base validation failed (${errors.length}):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

function errorText(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

main();
