import { mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

// Writes one static HTML file per page (own title, description, canonical and
// body) so search engines that do not run JavaScript still see the content,
// then adds 404.html and sitemap.xml.

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const distDir = join(rootDir, 'dist');
const ssrDir = join(rootDir, '.prerender-dist');
const indexHtmlPath = join(distDir, 'index.html');
const spaHtmlPath = join(distDir, 'spa.html');

const HEAD_MARKER = /<!--app-head:[^>]*-->/;
const ROOT_TEMPLATE = '<div id="root" data-prerender-path=""></div>';

const assertTemplate = (html, name) => {
  if (!HEAD_MARKER.test(html)) {
    throw new Error(`Expected the <!--app-head--> marker in dist/${name}.`);
  }
  if ((html.match(/<div id="root"/g) ?? []).length !== 1 || !html.includes(ROOT_TEMPLATE)) {
    throw new Error(`Expected exactly one empty #root prerender template in dist/${name}.`);
  }
};

// Function replacers keep "$" sequences in the markup (React uses <!--$-->) literal.
const fillTemplate = (template, { head, route, body }) =>
  template
    .replace(HEAD_MARKER, () => head)
    .replace(ROOT_TEMPLATE, () => `<div id="root" data-prerender-path="${route}">${body}</div>`);

const outputPathFor = (route) =>
  join(distDir, route === '/' ? 'index.html' : `${route.slice(1)}.html`);

const renderSitemap = (urls) =>
  [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map(({ loc, lastModified }) => {
      const lastmod = lastModified ? `<lastmod>${lastModified}</lastmod>` : '';
      return `  <url><loc>${loc.replace(/&/g, '&amp;')}</loc>${lastmod}</url>`;
    }),
    '</urlset>',
    '',
  ].join('\n');

try {
  const [indexTemplate, spaTemplate] = await Promise.all([
    readFile(indexHtmlPath, 'utf8'),
    readFile(spaHtmlPath, 'utf8'),
  ]);
  assertTemplate(indexTemplate, 'index.html');
  assertTemplate(spaTemplate, 'spa.html');

  const serverEntry = await import(pathToFileURL(join(ssrDir, 'entry-server.js')).href);
  const routes = serverEntry.getPrerenderRoutes();
  if (routes[0] !== '/' || !routes.some((route) => route.startsWith('/project/gallery/'))) {
    throw new Error('The prerender route list is missing the homepage or project pages.');
  }

  const sitemapUrls = [];
  for (const route of routes) {
    const meta = serverEntry.getRouteMeta(route);
    if (!meta.canonicalUrl) {
      throw new Error(`No page metadata found for ${route}.`);
    }

    const body = await serverEntry.render(route);
    if (!body.includes('id="header"') || !body.includes('id="footer"')) {
      throw new Error(`Server render of ${route} did not contain the page shell.`);
    }
    if (body.includes('<div hidden id="S:')) {
      throw new Error(`Server render of ${route} left page content in a hidden block.`);
    }
    if (route === '/' && !body.includes('id="main-visual"')) {
      throw new Error('Server render of the homepage did not contain the hero.');
    }

    // The homepage template preloads the hero image; other pages use the lighter shell.
    const template = route === '/' ? indexTemplate : spaTemplate;
    const outputPath = outputPathFor(route);
    await mkdir(dirname(outputPath), { recursive: true });
    await writeFile(
      outputPath,
      fillTemplate(template, { head: serverEntry.renderHeadTags(meta), route, body }),
      'utf8',
    );
    sitemapUrls.push({ loc: meta.canonicalUrl, lastModified: serverEntry.getLastModified(route) });
  }

  // Unknown addresses get an empty app shell (served with HTTP 404) marked noindex.
  await writeFile(
    join(distDir, '404.html'),
    fillTemplate(spaTemplate, {
      head: serverEntry.renderHeadTags(serverEntry.notFoundMeta),
      route: '',
      body: '',
    }),
    'utf8',
  );
  await writeFile(join(distDir, 'sitemap.xml'), renderSitemap(sitemapUrls), 'utf8');
  await writeFile(join(distDir, 'rss.xml'), serverEntry.renderRssXml(), 'utf8');
  await writeFile(join(distDir, 'llms.txt'), serverEntry.renderLlmsTxt(), 'utf8');
  await writeFile(join(distDir, 'llms-full.txt'), serverEntry.renderLlmsFullTxt(), 'utf8');
  await rm(spaHtmlPath, { force: true });

  const copiedOriginalThumbnails = (await readdir(join(distDir, 'project_img')))
    .filter((fileName) => fileName.endsWith('.jpg'));
  await Promise.all(
    copiedOriginalThumbnails.map((fileName) =>
      rm(join(distDir, 'project_img', fileName), { force: true }),
    ),
  );

  console.log(`Prerendered ${routes.length} pages, 404.html, sitemap.xml, rss.xml, llms.txt and llms-full.txt.`);
} finally {
  await rm(ssrDir, { recursive: true, force: true });
}
