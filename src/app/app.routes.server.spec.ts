import { RenderMode } from '@angular/ssr';
import { routes } from './app.routes';
import { serverRoutes } from './app.routes.server';
import { EVENT_SEO } from './seo/seo.config';

describe('prerender routes', () => {
  it('prerenders every route', () => {
    expect(serverRoutes.every((r) => r.renderMode === RenderMode.Prerender)).toBeTrue();
  });

  it('generates one /events/:id page for each event that has SEO metadata', async () => {
    const eventRoute = serverRoutes.find((r) => r.path === 'events/:id') as {
      getPrerenderParams?: () => Promise<Record<string, string>[]>;
    };
    const params = await eventRoute.getPrerenderParams!();
    expect(params.map((p) => p['id']).sort()).toEqual(Object.keys(EVENT_SEO).sort());
  });

  it('has an app route for every prerendered path', () => {
    const appPaths = routes.map((r) => r.path);
    expect(appPaths).toContain('events/:id');
    expect(appPaths).toContain('msme');
  });
});
