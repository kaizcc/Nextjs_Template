/**
 * Markdown content loader (build time only — nothing here ships to the browser).
 *
 *   content/docs/<locale>/01-section/index.md      -> /<locale>/docs/section
 *   content/docs/<locale>/01-section/02-page.md    -> /<locale>/docs/section/page
 *   content/blog/<locale>/my-post.md               -> /<locale>/blog/my-post
 *
 * Numeric prefixes only control ordering and are stripped from URLs.
 */
import fs from 'node:fs';
import path from 'node:path';
import { Marked, type Tokens } from 'marked';
import type { Locale } from '~/i18n/config';

const ROOT = path.join(process.cwd(), 'content');

export type TocItem = { id: string; text: string; depth: number };

export type DocNode = {
  slug: string;
  title: string;
  description: string;
  file: string;
  children: DocNode[];
};

export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string;
  readingTime: number;
  file: string;
};

/* ----------------------------- helpers ----------------------------- */

function parseFrontmatter(source: string) {
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  const data: Record<string, string> = {};
  if (!match) return { data, body: source };
  for (const line of match[1].split(/\r?\n/)) {
    const i = line.indexOf(':');
    if (i > 0) data[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^['"]|['"]$/g, '');
  }
  return { data, body: source.slice(match[0].length) };
}

const stripOrder = (name: string) => name.replace(/\.md$/, '').replace(/^\d+[-_.]/, '');

function slugify(text: string) {
  return (
    text
      .toLowerCase()
      .trim()
      .replace(/<[^>]+>/g, '')
      .replace(/&[a-z]+;|&#\d+;/g, '')
      .replace(/[^\p{L}\p{N}]+/gu, '-')
      .replace(/^-+|-+$/g, '') || 'section'
  );
}

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function readFile(file: string) {
  return parseFrontmatter(fs.readFileSync(file, 'utf8'));
}

/** Render Markdown to HTML, collecting h2/h3 for the table of contents. */
function renderMarkdown(markdown: string, locale: Locale) {
  const toc: TocItem[] = [];
  const used = new Map<string, number>();
  const marked = new Marked({ gfm: true });

  marked.use({
    renderer: {
      heading({ tokens, depth }: Tokens.Heading) {
        const html = this.parser.parseInline(tokens);
        let id = slugify(html);
        const n = used.get(id) ?? 0;
        used.set(id, n + 1);
        if (n) id = `${id}-${n}`;
        if (depth === 2 || depth === 3) toc.push({ id, text: html.replace(/<[^>]+>/g, ''), depth });
        return `<h${depth} id="${id}">${html}<a class="anchor" href="#${id}" aria-hidden="true">#</a></h${depth}>\n`;
      },
      code({ text, lang }: Tokens.Code) {
        const language = (lang ?? '').split(/\s/)[0];
        return `<pre${language ? ` data-lang="${escapeHtml(language)}"` : ''}><code>${escapeHtml(text)}</code></pre>\n`;
      },
      link({ href, title, tokens }: Tokens.Link) {
        const text = this.parser.parseInline(tokens);
        // Internal absolute links get the current locale prefix.
        const url = href.startsWith('/') && !href.startsWith(`/${locale}/`) ? `/${locale}${href}` : href;
        const external = /^https?:\/\//.test(url);
        return `<a href="${escapeHtml(url)}"${title ? ` title="${escapeHtml(title)}"` : ''}${
          external ? ' target="_blank" rel="noopener noreferrer"' : ''
        }>${text}</a>`;
      },
    },
  });

  return { html: marked.parse(markdown, { async: false }), toc };
}

/* ------------------------------- docs ------------------------------ */

function readDocsDir(dir: string, base: string): DocNode[] {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }))
    .flatMap((entry): DocNode[] => {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        const slug = base + stripOrder(entry.name);
        const index = path.join(full, 'index.md');
        const { data } = fs.existsSync(index) ? readFile(index) : { data: {} as Record<string, string> };
        return [
          {
            slug,
            title: data.title ?? stripOrder(entry.name),
            description: data.description ?? '',
            file: fs.existsSync(index) ? index : '',
            children: readDocsDir(full, `${slug}/`),
          },
        ];
      }
      if (!entry.name.endsWith('.md') || entry.name === 'index.md') return [];
      const { data } = readFile(full);
      return [
        {
          slug: base + stripOrder(entry.name),
          title: data.title ?? stripOrder(entry.name),
          description: data.description ?? '',
          file: full,
          children: [],
        },
      ];
    });
}

const treeCache = new Map<Locale, DocNode[]>();

export function getDocsTree(locale: Locale) {
  if (!treeCache.has(locale)) treeCache.set(locale, readDocsDir(path.join(ROOT, 'docs', locale), ''));
  return treeCache.get(locale)!;
}

function flatten(nodes: DocNode[]): DocNode[] {
  return nodes.flatMap((n) => [n, ...flatten(n.children)]);
}

export function getAllDocs(locale: Locale) {
  return flatten(getDocsTree(locale)).filter((n) => n.file);
}

export function getDoc(locale: Locale, slug: string) {
  const all = getAllDocs(locale);
  const index = all.findIndex((n) => n.slug === slug);
  if (index < 0) return null;
  const node = all[index];
  const { body } = readFile(node.file);
  return {
    node,
    ...renderMarkdown(body, locale),
    prev: all[index - 1] ?? null,
    next: all[index + 1] ?? null,
    sourcePath: path.relative(process.cwd(), node.file).split(path.sep).join('/'),
  };
}

/* ------------------------------- blog ------------------------------ */

function readingTime(text: string) {
  const cjk = (text.match(/[一-鿿]/g) ?? []).length;
  const words = text.replace(/[一-鿿]/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200 + cjk / 400));
}

export function getPosts(locale: Locale): Post[] {
  const dir = path.join(ROOT, 'blog', locale);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.md'))
    .map((f) => {
      const file = path.join(dir, f);
      const { data, body } = readFile(file);
      return {
        slug: stripOrder(f),
        title: data.title ?? stripOrder(f),
        description: data.description ?? '',
        date: data.date ?? '',
        readingTime: readingTime(body),
        file,
      };
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getPost(locale: Locale, slug: string) {
  const post = getPosts(locale).find((p) => p.slug === slug);
  if (!post) return null;
  return { post, ...renderMarkdown(readFile(post.file).body, locale) };
}

export function formatDate(date: string, locale: Locale) {
  if (!date) return '';
  return new Intl.DateTimeFormat(locale, { dateStyle: 'long' }).format(new Date(date));
}
