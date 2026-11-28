export type Frontmatter = Record<string, unknown>;

export function splitFrontmatter(raw: string): { data: Frontmatter; body: string } | { error: string } {
  const text = raw.replace(/^\uFEFF/, '');
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  if (!match) return { error: 'Missing YAML frontmatter (expected a --- block).' };
  try {
    return { data: parseSimpleYaml(match[1]), body: text.slice(match[0].length).replace(/^\r?\n/, '') };
  } catch (error) {
    return { error: error instanceof Error ? error.message : 'Could not parse frontmatter.' };
  }
}

function parseSimpleYaml(block: string): Frontmatter {
  const result: Frontmatter = {};
  const lines = block.split(/\r?\n/);
  let index = 0;

  while (index < lines.length) {
    const line = lines[index];
    if (!line.trim() || /^\s*#/.test(line)) {
      index += 1;
      continue;
    }
    if (/^\s/.test(line)) {
      throw new Error(`Unsupported frontmatter indentation: "${line.trim()}"`);
    }
    const matched = line.match(/^([A-Za-z0-9_]+):\s*(.*)$/);
    if (!matched) throw new Error(`Cannot parse frontmatter line: "${line}"`);
    const key = matched[1];
    const rest = matched[2].trim();

    if (rest === '' || rest === '|' || rest === '>') {
      const items: string[] = [];
      index += 1;
      while (index < lines.length && /^\s*-\s+/.test(lines[index])) {
        items.push(unquote(lines[index].replace(/^\s*-\s+/, '').trim()));
        index += 1;
      }
      if (rest === '|' || rest === '>') {
        throw new Error(`Multiline string for "${key}" is not supported. Use a single-line value.`);
      }
      result[key] = items;
      continue;
    }

    result[key] = parseScalar(rest);
    index += 1;
  }

  return result;
}

function parseScalar(rest: string): unknown {
  if (rest === '[]') return [];
  if (rest.startsWith('[')) {
    if (!rest.endsWith(']')) throw new Error(`Unclosed list: ${rest}`);
    const inner = rest.slice(1, -1).trim();
    if (!inner) return [];
    return inner.split(',').map((item) => unquote(item.trim()));
  }
  if (rest === 'null') return null;
  if (rest === 'true') return true;
  if (rest === 'false') return false;
  if (/^-?\d+$/.test(rest)) return Number(rest);
  return unquote(rest);
}

function unquote(value: string): string {
  if (
    (value.startsWith('"') && value.endsWith('"')) ||
    (value.startsWith("'") && value.endsWith("'"))
  ) {
    return value.slice(1, -1);
  }
  return value;
}
