import type { Metadata } from 'next';
import Link from 'next/link';
import { blogPosts } from '@/lib/blog-data';
import { breadcrumbSchema } from '@/lib/schema';
import { siteConfig } from '@/lib/metadata';
import Breadcrumb from '@/components/layout/Breadcrumb';
import FinalCTA from '@/components/home/FinalCTA';
import { ArrowRight, Clock, User } from 'lucide-react';
import Script from 'next/script';

// Generate metadata — tag pages get noindex to prevent duplicate content
export async function generateMetadata({
  searchParams,
}: {
  searchParams: { tag?: string };
}): Promise<Metadata> {
  const tag = searchParams?.tag;

  if (tag) {
    // Tag-filtered pages: noindex + canonical pointing to /blog
    return {
      title: `Blog — ${tag}`,
      robots: { index: false, follow: false },
      alternates: { canonical: `${siteConfig.url}/blog` },
    };
  }

  return {
    title: 'SEO Blog — Insights from Lahore\'s Top Local SEO Agency',
    description:
      'Read the latest SEO strategies, Google Maps ranking tips, and digital marketing guides for businesses in Lahore.',
    alternates: { canonical: `${siteConfig.url}/blog` },
    openGraph: {
      title: 'SEO Blog — Insights from Lahore\'s Top Local SEO Agency',
      description:
        'Read the latest SEO strategies, Google Maps ranking tips, and digital marketing guides for businesses in Lahore.',
      url: `${siteConfig.url}/blog`,
    },
  };
}

export default function BlogIndexPage({
  searchParams,
}: {
  searchParams: { tag?: string };
}) {
  const activeTag = searchParams?.tag;

  const breadcrumbs = [{ name: 'Blog', href: '/blog' }];

  const filteredPosts = activeTag
    ? blogPosts.filter((p) => p.tags?.includes(activeTag))
    : blogPosts;

  const featuredPost = filteredPosts[0];
  const remainingPosts = filteredPosts.slice(1);

  // Collect unique tags
  const allTags = Array.from(new Set(blogPosts.flatMap((p) => p.tags ?? [])));

  return (
    <>
      <Script
        id="breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema(breadcrumbs)) }}
      />

      <section className="pt-32 pb-20 bg-[#0A0A0A] border-b border-white/5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gold/5 blur-[120px] pointer-events-none" />
        <div className="container-max relative z-10">
          <div className="mb-8">
            <Breadcrumb items={breadcrumbs} />
          </div>
          <div className="max-w-3xl">
            <h1 className="heading-xl text-white mb-6">
              RankHive <span className="gold-text">SEO Blog</span>
            </h1>
            <p className="text-xl text-muted leading-relaxed">
              Actionable SEO strategies, Google Business Profile guides, and digital marketing
              insights to help your Lahore business dominate local search.
            </p>
          </div>

          {/* Tag filter bar */}
          <div className="flex flex-wrap gap-2 mt-8">
            <Link
              href="/blog"
              className={`px-4 py-1.5 rounded-full text-sm border transition-all ${
                !activeTag
                  ? 'bg-gold text-black border-gold font-semibold'
                  : 'border-white/10 text-muted hover:border-gold/40 hover:text-gold'
              }`}
            >
              All
            </Link>
            {allTags.map((tag) => (
              <Link
                key={tag}
                href={`/blog?tag=${encodeURIComponent(tag)}`}
                className={`px-4 py-1.5 rounded-full text-sm border transition-all ${
                  activeTag === tag
                    ? 'bg-gold text-black border-gold font-semibold'
                    : 'border-white/10 text-muted hover:border-gold/40 hover:text-gold'
                }`}
              >
                {tag}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-[#0D0D0D]">
        <div className="container-max">
          {featuredPost && (
            <div className="mb-16">
              <h2 className="text-2xl font-bold text-white mb-8">
                {activeTag ? `Articles tagged: ${activeTag}` : 'Featured Article'}
              </h2>
              <Link
                href={`/blog/${featuredPost.slug}`}
                className="glass-card group flex flex-col md:flex-row overflow-hidden hover:border-gold/30 transition-all duration-300"
              >
                <div className="md:w-1/2 relative min-h-[300px] bg-[#1A1A1A] overflow-hidden">
                  <div
                    className="absolute inset-0 bg-cover bg-center opacity-70 group-hover:opacity-80 group-hover:scale-105 transition-all duration-500"
                    style={{ backgroundImage: `url(${featuredPost.featuredImage})` }}
                  />
                </div>
                <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                  <span className="px-3 py-1 bg-gold/10 border border-gold/20 text-gold rounded-full text-xs font-semibold w-fit mb-6">
                    {featuredPost.category}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 group-hover:text-gold transition-colors leading-tight">
                    {featuredPost.title}
                  </h3>
                  <p className="text-muted text-base leading-relaxed mb-6">{featuredPost.excerpt}</p>
                  <div className="flex items-center gap-6 text-sm text-muted mb-8">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-gold" />
                      {featuredPost.author}
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-gold" />
                      {featuredPost.readingTime} min read
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-gold text-sm font-semibold opacity-80 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300">
                    Read Full Article <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            </div>
          )}

          {remainingPosts.length > 0 && (
            <>
              <h2 className="text-2xl font-bold text-white mb-8">Latest Articles</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {remainingPosts.map((post) => (
                  <Link
                    key={post.id}
                    href={`/blog/${post.slug}`}
                    className="glass-card group flex flex-col h-full overflow-hidden hover:border-gold/30 hover:-translate-y-1 transition-all duration-300"
                  >
                    <div className="relative h-48 bg-[#1A1A1A] overflow-hidden">
                      <div className="absolute inset-0 bg-gold/5 group-hover:bg-gold/10 transition-colors z-10" />
                      <div
                        className="absolute inset-0 bg-cover bg-center opacity-40 group-hover:opacity-50 group-hover:scale-105 transition-all duration-500"
                        style={{ backgroundImage: `url(${post.featuredImage})` }}
                      />
                      <div className="absolute top-4 left-4 z-20">
                        <span className="px-3 py-1 bg-black/80 backdrop-blur-md border border-white/10 rounded-full text-xs font-semibold text-gold">
                          {post.category}
                        </span>
                      </div>
                    </div>
                    <div className="p-6 flex flex-col flex-grow">
                      <div className="flex items-center gap-4 text-xs text-muted mb-4">
                        <div className="flex items-center gap-1.5">
                          <User className="w-3.5 h-3.5 text-gold" />
                          {post.author}
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-gold" />
                          {post.readingTime} min
                        </div>
                      </div>
                      <h3 className="text-xl font-bold text-white mb-3 group-hover:text-gold transition-colors leading-tight">
                        {post.title}
                      </h3>
                      <p className="text-muted text-sm leading-relaxed mb-6 flex-grow">
                        {post.excerpt}
                      </p>
                      <div className="flex items-center gap-2 text-gold text-sm font-semibold mt-auto opacity-80 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300">
                        Read Article <ArrowRight className="w-4 h-4" />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </>
          )}

          {filteredPosts.length === 0 && (
            <div className="text-center py-16">
              <p className="text-muted text-lg">No articles found for this tag.</p>
              <Link href="/blog" className="btn-secondary inline-flex mt-6">
                View All Articles
              </Link>
            </div>
          )}
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
