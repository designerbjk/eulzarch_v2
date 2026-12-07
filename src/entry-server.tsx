import { StrictMode } from 'react';
import { prerender } from 'react-dom/static';
import { StaticRouter } from 'react-router';
import App from './App';

export { getPrerenderRoutes, getRouteMeta, notFoundMeta, renderHeadTags } from './seo/routeMeta';

/**
 * Renders one route to static HTML. Unlike renderToString, prerender waits for
 * the lazy-loaded pages to resolve, so the page body is in the HTML itself.
 */
export async function render(url: string): Promise<string> {
  const { prelude } = await prerender(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );

  return new Response(prelude).text();
}
