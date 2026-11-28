import { RenderMode, ServerRoute } from '@angular/ssr';
import { EVENT_SEO } from './seo/seo.config';

/** Every route is prerendered to static HTML at build time. */
export const serverRoutes: ServerRoute[] = [
  {
    path: 'events/:id',
    renderMode: RenderMode.Prerender,
    // One page per event that has SEO metadata (single source of truth: seo.config.ts)
    getPrerenderParams: async () => Object.keys(EVENT_SEO).map((id) => ({ id })),
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender,
  },
];
