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

const STYLESHEET_LINK_RE = /<link\s+rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/;
const LEADING_IMAGE_PRELOADS_RE = /^(?:<link\s+rel="preload"\s+as="image"[^>]*\/>)+/;
const LOGO_PRELOAD_RE = /<link\s+rel="preload"\s+as="image"\s+href="\/logo\/logo\.svg"\s*\/>/;

/** Inlines the small main stylesheet into <head> to eliminate a render-blocking round-trip. */
const inlineMainStylesheet = async (template) => {
  const match = STYLESHEET_LINK_RE.exec(template);
  if (!match) return template;
  const cssPath = join(distDir, match[1].replace(/^\/+/, ''));
  const css = (await readFile(cssPath, 'utf8')).replace(/<\/style/gi, '<\\/style');
  return template.replace(match[0], () => `<style>${css}</style>`);
};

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
  const [rawIndexTemplate, rawSpaTemplate] = await Promise.all([
    readFile(indexHtmlPath, 'utf8'),
    readFile(spaHtmlPath, 'utf8'),
  ]);
  assertTemplate(rawIndexTemplate, 'index.html');
  assertTemplate(rawSpaTemplate, 'spa.html');

  const [indexTemplate, spaTemplate] = await Promise.all([
    inlineMainStylesheet(rawIndexTemplate),
    inlineMainStylesheet(rawSpaTemplate),
  ]);

  const serverEntry = await import(pathToFileURL(join(ssrDir, 'entry-server.js')).href);
  serverEntry.assertDataCounts();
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

    const rawBody = await serverEntry.render(route);
    // On /, index.html already declares the exact AVIF hero preload so drop React 19's
    // duplicate leading image preloads. On other routes, keep React 19's fetchPriority="high"
    // hero/cover preloads and only drop logo.svg so it does not compete as an Early Hint.
    const body =
      route === '/'
        ? rawBody.replace(LEADING_IMAGE_PRELOADS_RE, '')
        : rawBody.replace(LOGO_PRELOAD_RE, '');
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
    if (!meta.noindex) {
      sitemapUrls.push({ loc: meta.canonicalUrl, lastModified: serverEntry.getLastModified(route) });
    }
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
