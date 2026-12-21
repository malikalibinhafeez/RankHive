import { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/metadata';
import { servicesData } from '@/lib/services-data';
import { blogPosts } from '@/lib/blog-data';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    '',
    '/about',
    '/services',
    '/seo-services-lahore',
    '/products',
    '/products/ridedistance',
    '/tools/meta-title-description-preview',
    '/tools/llms-txt-generator',
    '/tools/google-review-link-generator',
    '/tools/pdf-to-word-converter',
    '/blog',
    '/contact',
    '/privacy-policy',
    '/terms-and-conditions',
  ].map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date().toISOString(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  const services = servicesData.map((service) => ({
    url: `${siteConfig.url}/services/${service.slug}`,
    lastModified: new Date().toISOString(),
    changeFrequency: 'weekly' as const,
    priority: 0.9,
  }));

  const blogs = blogPosts.map((post) => ({
    url: `${siteConfig.url}/blog/${post.slug}`,
    lastModified: new Date(post.updatedAt).toISOString(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [...routes, ...services, ...blogs];
}
