import type { BlogPost } from './blog-types';
import { blogPostsPart1 } from './blog-data-part1';
import { blogPostsPart2 } from './blog-data-part2';

export type { BlogPost };

export const blogPosts: BlogPost[] = [...blogPostsPart1, ...blogPostsPart2];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function getRelatedPosts(currentSlug: string, limit: number = 3): BlogPost[] {
  return blogPosts.filter((post) => post.slug !== currentSlug).slice(0, limit);
}

export function getBlogPostsByCategory(category: string): BlogPost[] {
  return blogPosts.filter((post) => post.category === category);
}
