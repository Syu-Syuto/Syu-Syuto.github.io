import { readdir, readFile, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { articles } from '../src/data/articles.ts';

const root = fileURLToPath(new URL('../', import.meta.url));
const articleDir = path.join(root, 'src/pages/articles');
const built = process.argv.includes('--built');
const failures = [];
let count = 0;
const files = new Set(await readdir(articleDir));
const registered = new Set();
for (const item of articles) {
  const file = item.slug + '.astro';
  if (registered.has(file)) failures.push(file + ': slug が重複しています。');
  registered.add(file);
  if (!files.has(file)) failures.push(file + ': 記事本文がありません。');
  if (!item.title?.trim() || !item.imageAlt?.trim()) failures.push(file + ': タイトルと画像の代替テキストが必要です。');
  if (!item.tags?.length || item.tags.some(tag => !tag.trim()) || new Set(item.tags).size !== item.tags.length)
    failures.push(file + ': タグが空または重複しています。');
  const date = new Date(item.publishedAt);
  if (!Number.isFinite(+date) || date.toISOString().slice(0, 10) !== item.publishedAt)
    failures.push(file + ': 公開日を実在する日付 YYYY-MM-DD で指定してください。');
  const thumbnail = path.join(root, 'public', item.image || '');
  if (!(await stat(thumbnail).catch(() => null))?.isFile())
    failures.push(file + ': サムネイルがありません ' + item.image);
}
for (const file of files) {
  if (!file.endsWith('.astro') || file === 'index.astro') continue;
  const source = await readFile(path.join(articleDir, file), 'utf8');
  // レシピは一覧に載せない独立ページ。タグの検査は行う。
  if (!registered.has(file) && file !== 'photo-recipes.astro') failures.push(file + ': src/data/articles.ts に未登録です。');
  count++;
  if (!source.includes('<ArticleTags tags={article.tags} />') || !source.includes("import ArticleTags from '../../components/ArticleTags.astro'")) {
    failures.push(`${file}: 記事タグには共通のArticleTagsを使用してください。`);
  }
  if (source.includes('article.tags.map')) failures.push(`${file}: 個別のタグ実装が残っています。`);
  if (!built) continue;
  const html = await readFile(path.join(root, 'dist/articles', file.replace(/\.astro$/, ''), 'index.html'), 'utf8');
  const tags = html.match(/<div\b[^>]*aria-label="記事のタグ"[^>]*>([\s\S]*?)<\/div>/)?.[1];
  if (!tags) { failures.push(`${file}: 生成された記事にタグがありません。`); continue; }
  if (/<span\b/.test(tags)) failures.push(`${file}: クリックできないタグがあります。`);
  const links = [...tags.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>([^<]+)<\/a>/g)];
  const expectedCount = Number(html.match(/aria-label="記事のタグ"[^>]*data-tag-count="(\d+)"/)?.[1]);
  if (!Number.isInteger(expectedCount) || links.length !== expectedCount) failures.push(`${file}: タグ件数とリンク数が一致しません。`);
  for (const [, encodedHref, encodedLabel] of links) {
    const decodeHtml = (text) => text.replace(/&#38;|&amp;/g, '&').replace(/&#39;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
    const url = new URL(decodeHtml(encodedHref), 'https://syu-syuto.github.io');
    if (url.pathname !== '/search/' || url.searchParams.get('type') !== 'article' || url.searchParams.get('tag') !== decodeHtml(encodedLabel)) failures.push(`${file}: 不正なタグURL ${encodedHref}`);
  }
}
if (!count) failures.push('検査対象の記事がありません。');
if (failures.length) { console.error(failures.join('\n')); process.exit(1); }
console.log(`${count}記事のタグ${built ? '（生成HTML）' : '（作成時ソース）'}を確認しました。`);
