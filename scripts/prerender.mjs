// Puts the server-rendered app into #root of dist/index.html
import { existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(fileURLToPath(import.meta.url), '../..');
const dist = resolve(root, 'dist');
const ssrDir = resolve(root, 'dist-ssr');
const indexFile = resolve(dist, 'index.html');

try {
  process.env.NODE_ENV = 'production';
  const { render } = await import(pathToFileURL(resolve(ssrDir, 'entry-server.js')));
  const appHtml = render();
  if (!appHtml.includes('<h1')) throw new Error('Prerender: rendered HTML is empty');

  const template = readFileSync(indexFile, 'utf8');
  const marker = '<div id="root"></div>';
  if (!template.includes(marker)) throw new Error(`Prerender: ${marker} not found`);
  const html = template.replace(marker, () => `<div id="root">${appHtml}</div>`);

  const urls = new Set(html.match(/\/assets\/[^\s"'(),<>?#]+/g));
  const missing = [...urls].filter((url) => !existsSync(resolve(dist, `.${url}`)));
  if (missing.length) throw new Error(`Prerender: missing from dist: ${missing.join(', ')}`);

  writeFileSync(indexFile, html);
  console.log(`Prerendered ${appHtml.length} characters, checked ${urls.size} asset URLs`);
} finally {
  rmSync(ssrDir, { recursive: true, force: true });
}
