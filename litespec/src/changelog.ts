import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import type { Lang } from './i18n';

// The changelog lives in the LiteSpec repo and is read once, at build time.
// LITESPEC_CHANGELOG_DIR points to a local checkout to preview unpublished edits.
const RAW = 'https://raw.githubusercontent.com/quiro90/liteSpec/main';
const FILES: Record<Lang, string> = { en: 'CHANGELOG.md', es: 'CHANGELOG.ES.md' };

export interface Release {
  version: string;
  date: string;
  notes: string[];
  sections: { title: string; items: string[] }[];
}

const escape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Inline Markdown subset used by the changelog: `code`, **bold** and [links](url).
const inline = (s: string) =>
  escape(s)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');

export function parseChangelog(md: string): Release[] {
  const releases: Release[] = [];
  let current: Release | undefined;
  for (const raw of md.split(/\r?\n/)) {
    const line = raw.trim();
    const head = line.match(/^##\s+\[?([^\]\s]+)\]?(?:\s+-\s+(\S+))?/);
    if (head && !line.startsWith('###')) {
      current = { version: head[1], date: head[2] ?? '', notes: [], sections: [] };
      releases.push(current);
      continue;
    }
    if (!current || !line) continue;
    if (line.startsWith('### ')) {
      current.sections.push({ title: line.slice(4).trim(), items: [] });
    } else if (/^[-*]\s+/.test(line)) {
      const item = inline(line.replace(/^[-*]\s+/, ''));
      if (!current.sections.length) current.sections.push({ title: '', items: [] });
      current.sections.at(-1)!.items.push(item);
    } else if (!current.sections.length) {
      current.notes.push(inline(line));
    }
  }
  return releases;
}

async function source(lang: Lang): Promise<string> {
  const dir = process.env.LITESPEC_CHANGELOG_DIR;
  if (dir) return readFile(join(dir, FILES[lang]), 'utf8');
  const res = await fetch(`${RAW}/${FILES[lang]}`);
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
  return res.text();
}

// Returns null when the changelog cannot be read, so the page can link to GitHub instead.
export async function loadChangelog(lang: Lang): Promise<Release[] | null> {
  try {
    const releases = parseChangelog(await source(lang));
    return releases.length ? releases : null;
  } catch (err) {
    console.warn(`[changelog] ${FILES[lang]} could not be read: ${(err as Error).message}`);
    return null;
  }
}
