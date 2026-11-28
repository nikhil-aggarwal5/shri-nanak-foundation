import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { SeoService } from './seo.service';
import { EVENT_SEO, PAGE_SEO, SITE_URL } from './seo.config';

@Component({ selector: 'app-dummy', template: '' })
class DummyComponent {}

describe('SeoService', () => {
  let router: Router;

  const meta = (selector: string) => document.head.querySelector<HTMLMetaElement>(selector)?.content;
  const canonical = () => document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([
          { path: '', component: DummyComponent },
          { path: 'about-us', component: DummyComponent },
          { path: 'events/:id', component: DummyComponent },
          { path: 'unknown-page', component: DummyComponent },
        ]),
      ],
    });
    router = TestBed.inject(Router);
    TestBed.inject(SeoService).init();
  });

  it('sets title, description, canonical and social tags for a page', async () => {
    await router.navigateByUrl('/about-us');
    const page = PAGE_SEO['about-us'];
    expect(document.title).toBe(page.title);
    expect(meta('meta[name="description"]')).toBe(page.description);
    expect(canonical()).toBe(`${SITE_URL}/about-us`);
    expect(meta('meta[property="og:title"]')).toBe(page.title);
    expect(meta('meta[property="og:url"]')).toBe(`${SITE_URL}/about-us`);
    expect(meta('meta[name="twitter:card"]')).toBe('summary_large_image');
  });

  it('uses the home metadata and a trailing-slash canonical for the root', async () => {
    await router.navigateByUrl('/about-us');
    await router.navigateByUrl('/');
    expect(document.title).toBe(PAGE_SEO[''].title);
    expect(canonical()).toBe(`${SITE_URL}/`);
  });

  it('uses event specific metadata for /events/:id', async () => {
    await router.navigateByUrl('/events/3');
    expect(document.title).toBe(EVENT_SEO['3'].title);
    expect(canonical()).toBe(`${SITE_URL}/events/3`);
    expect(meta('meta[property="og:image"]')).toBe(EVENT_SEO['3'].image!);
  });

  it('falls back to the default image when a page has none', async () => {
    await router.navigateByUrl('/events/6');
    expect(meta('meta[property="og:image"]')).toContain('/assets/img/');
  });

  it('falls back to home metadata for an unknown route and ignores query strings', async () => {
    await router.navigateByUrl('/unknown-page?x=1#top');
    expect(document.title).toBe(PAGE_SEO[''].title);
    expect(canonical()).toBe(`${SITE_URL}/unknown-page`);
  });

  it('keeps a single canonical link across navigations', async () => {
    await router.navigateByUrl('/about-us');
    await router.navigateByUrl('/events/1');
    expect(document.head.querySelectorAll('link[rel="canonical"]').length).toBe(1);
  });
});

describe('SEO config', () => {
  it('has a title and a description of sensible length for every page', () => {
    for (const [key, page] of [...Object.entries(PAGE_SEO), ...Object.entries(EVENT_SEO)]) {
      expect(page.title.length).withContext(`title of "${key}"`).toBeGreaterThan(10);
      expect(page.title.length).withContext(`title of "${key}"`).toBeLessThanOrEqual(100);
      expect(page.description.length).withContext(`description of "${key}"`).toBeGreaterThan(50);
      expect(page.description.length).withContext(`description of "${key}"`).toBeLessThanOrEqual(200);
    }
  });
});
