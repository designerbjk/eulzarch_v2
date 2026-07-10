import { readFile, rename, rm, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const distDir = join(rootDir, 'dist');
const ssrDir = join(rootDir, '.prerender-dist');
const htmlPath = join(distDir, 'index.html');
const tempHtmlPath = join(distDir, '.index.html.prerender.tmp');

try {
  const html = await readFile(htmlPath, 'utf8');
  const rootTemplate = '<div id="root" data-prerender-path=""></div>';
  if ((html.match(/<div id="root"/g) ?? []).length !== 1 || !html.includes(rootTemplate)) {
    throw new Error('Expected exactly one empty #root prerender template in dist/index.html.');
  }
  const serverEntry = await import(pathToFileURL(join(ssrDir, 'entry-server.js')).href);
  const markup = serverEntry.render('/');
  if (!markup || !markup.includes('id="header"') || !markup.includes('id="main-visual"')) {
    throw new Error('Server render did not contain the expected homepage shell and hero.');
  }
  const prerenderedHtml = html.replace(rootTemplate, '<div id="root" data-prerender-path="/">' + markup + '</div>');
  await writeFile(tempHtmlPath, prerenderedHtml, 'utf8');
  await rename(tempHtmlPath, htmlPath);
} finally {
  await rm(tempHtmlPath, { force: true });
  await rm(ssrDir, { recursive: true, force: true });
}
