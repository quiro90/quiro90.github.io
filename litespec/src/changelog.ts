import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import type { Lang } from './i18n';

// The changelog lives in the LiteSpec repo and is read once per language at build time.
// LITESPEC_CHANGELOG_DIR points to a local checkout to preview unpublished edits.
const RAW = 'https://raw.githubusercontent.com/quiro90/liteSpec/main';
const FILES: Record<Lang, string> = { en: 'CHANGELOG.md', es: 'CHANGELOG.ES.md' };

export interface Release {
  version: string;
  date: string;
  // A standalone paragraph can appear before, between or after lists.
  blocks: (string | { title: string; items: string[] })[];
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
    if (head) {
      // Skip drafts such as [Unreleased] and pre-releases on the stable download page.
      if (!/^\d+\.\d+\.\d+$/.test(head[1])) {
        current = undefined;
        continue;
      }
      current = { version: head[1], date: head[2] ?? '', blocks: [] };
      releases.push(current);
      continue;
    }
    if (!current || !line) continue;
    if (line.startsWith('### ')) {
      current.blocks.push({ title: line.slice(4).trim(), items: [] });
    } else if (/^[-*]\s+/.test(line)) {
      const item = inline(line.replace(/^[-*]\s+/, ''));
      const last = current.blocks.at(-1);
      if (typeof last === 'object') last.items.push(item);
      else current.blocks.push({ title: '', items: [item] });
    } else {
      current.blocks.push(inline(line));
    }
  }
  return releases;
}

async function source(lang: Lang, dir?: string): Promise<string> {
  if (dir) return readFile(join(dir, FILES[lang]), 'utf8');
  const res = await fetch(`${RAW}/${FILES[lang]}`, { signal: AbortSignal.timeout(10000) });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
  return res.text();
}

// Tags can have changelog entries without a corresponding GitHub Release.
async function publishedVersions(): Promise<Set<string>> {
  try {
    const res = await fetch('https://api.github.com/repos/quiro90/liteSpec/releases?per_page=100', {
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
    const releases: { tag_name: string; draft: boolean; prerelease: boolean }[] = await res.json();
    return new Set(releases.filter(r => !r.draft && !r.prerelease).map(r => r.tag_name.replace(/^v/, '')));
  } catch (err) {
    console.warn(`[changelog] Release links unavailable: ${(err as Error).message}`);
    return new Set();
  }
}

let published: Promise<Set<string>> | undefined;

// Returns null when the changelog cannot be read, so the page can link to GitHub instead.
async function readChangelog(lang: Lang) {
  try {
    const dir = process.env.LITESPEC_CHANGELOG_DIR;
    const [md, downloads] = await Promise.all([
      source(lang, dir),
      dir ? new Set<string>() : (published ??= publishedVersions()),
    ]);
    const releases = parseChangelog(md);
    if (!releases.length) return null;
    const latest = releases.find(r => downloads.has(r.version)) ?? releases[0];
    return { releases, latest, downloads };
  } catch (err) {
    console.warn(`[changelog] ${FILES[lang]} could not be read: ${(err as Error).message}`);
    return null;
  }
}

// Share one snapshot between the home page and the changelog during a build.
const cache: Partial<Record<Lang, ReturnType<typeof readChangelog>>> = {};
export function loadChangelog(lang: Lang) {
  if (import.meta.env.DEV) return readChangelog(lang);
  return cache[lang] ??= readChangelog(lang);
}
