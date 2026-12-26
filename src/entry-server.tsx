import { StrictMode } from 'react';
import { prerender } from 'react-dom/static';
import { StaticRouter } from 'react-router';
import App from './App';
import { legalization } from './data/legalization';
import { postPath, posts } from './data/posts';

export { getPrerenderRoutes, getRouteMeta, notFoundMeta, renderHeadTags } from './seo/routeMeta';

/** Sitemap dates, only for pages whose edit date is actually recorded. */
export const getLastModified = (route: string): string | undefined => {
  if (route === '/news') return legalization.updatedAt;
  if (route === '/blog') return posts.map((post) => post.updatedAt).sort().at(-1);
  return posts.find((post) => postPath(post) === route)?.updatedAt;
};

/**
 * Renders one route to static HTML. Unlike renderToString, prerender waits for
 * the lazy-loaded pages to resolve, so the page body is in the HTML itself.
 *
 * React moves Suspense content above progressiveChunkSize into a hidden block that
 * a script swaps in later. Readers that skip JavaScript would only see the loading
 * message, so the limit is lifted to keep every page body in place.
 */
export async function render(url: string): Promise<string> {
  const { prelude } = await prerender(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
    { progressiveChunkSize: Number.MAX_SAFE_INTEGER },
  );

  return new Response(prelude).text();
}
