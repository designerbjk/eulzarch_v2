import { mkdir, readFile, readdir, rename, rm, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const distDir = join(rootDir, 'dist');
const ssrDir = join(rootDir, '.prerender-dist');
const htmlPath = join(distDir, 'index.html');
const spaHtmlPath = join(distDir, 'spa.html');
const tempHtmlPath = join(distDir, '.index.html.prerender.tmp');
const routeSourcePath = join(rootDir, 'src', 'data', 'Projects_Data.ts');

const staticRoutes = [
  'company',
  'business',
  'news',
  'contact',
  'project/gallery',
  'project/movie',
];

const writeRouteShell = async (route, spaHtml) => {
  const outputPath = join(distDir, `${route}.html`);
  await mkdir(dirname(outputPath), { recursive: true });
  await writeFile(outputPath, spaHtml, 'utf8');
};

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

  const [spaHtml, routeSource] = await Promise.all([
    readFile(spaHtmlPath, 'utf8'),
    readFile(routeSourcePath, 'utf8'),
  ]);
  const projectRoutes = Array.from(
    routeSource.matchAll(/\bslug:\s*['"]([^'"]+)['"]/g),
    (match) => `project/gallery/${match[1]}`,
  );

  if (projectRoutes.length === 0) {
    throw new Error('No project routes were found while creating direct-entry app shells.');
  }

  await Promise.all([
    ...staticRoutes.map((route) => writeRouteShell(route, spaHtml)),
    ...projectRoutes.map((route) => writeRouteShell(route, spaHtml)),
    writeFile(join(distDir, '404.html'), spaHtml, 'utf8'),
  ]);
  await rm(spaHtmlPath, { force: true });

  const copiedOriginalThumbnails = (await readdir(join(distDir, 'project_img')))
    .filter((fileName) => fileName.endsWith('.jpg'));
  await Promise.all(
    copiedOriginalThumbnails.map((fileName) =>
      rm(join(distDir, 'project_img', fileName), { force: true }),
    ),
  );
} finally {
  await rm(tempHtmlPath, { force: true });
  await rm(ssrDir, { recursive: true, force: true });
}
