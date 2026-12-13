import type { MetadataRoute } from 'next';
import { business } from '@/data/business';
import { posts } from '@/data/blog';
import { resources } from '@/data/resources';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (p: string) => `${business.url}${p}`;
  const pages: MetadataRoute.Sitemap = [
    { url: u('/'), changeFrequency: 'weekly', priority: 1 },
    { url: u('/services/'), changeFrequency: 'monthly', priority: 0.8 },
    { url: u('/pricing/'), changeFrequency: 'monthly', priority: 0.8 },
    { url: u('/resources/'), changeFrequency: 'monthly', priority: 0.8 },
    { url: u('/blog/'), changeFrequency: 'weekly', priority: 0.8 },
    { url: u('/about/'), changeFrequency: 'monthly', priority: 0.7 },
    { url: u('/contact/'), changeFrequency: 'monthly', priority: 0.6 },
    { url: u('/privacy/'), changeFrequency: 'yearly', priority: 0.3 },
    { url: u('/terms/'), changeFrequency: 'yearly', priority: 0.3 },
  ];
  const res = resources.map((r) => ({ url: u(`/resources/${r.slug}/`), lastModified: r.date, changeFrequency: 'monthly' as const, priority: 0.7 }));
  return [...pages, ...res, ...posts.map((p) => ({ url: u(`/blog/${p.slug}/`), lastModified: p.date, changeFrequency: 'yearly' as const, priority: 0.6 }))];
}
