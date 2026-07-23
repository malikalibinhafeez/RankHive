import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { blogPosts, getBlogPostBySlug, getRelatedPosts } from '@/lib/blog-data';
import { createPageMetadata } from '@/lib/metadata';
import { blogPostingSchema, breadcrumbSchema, faqSchema } from '@/lib/schema';
import { formatDate } from '@/lib/utils';
import Breadcrumb from '@/components/layout/Breadcrumb';
import FinalCTA from '@/components/home/FinalCTA';
import { Clock, User, Calendar, ArrowRight, Tag } from 'lucide-react';
import Script from 'next/script';
import ReactMarkdown from 'react-markdown';

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const post = getBlogPostBySlug(params.slug);
  if (!post) return {};

  return createPageMetadata(
    post.metaTitle,
    post.metaDescription,
    `/blog/${post.slug}`,
    post.tags,
    post.featuredImage
  );
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getBlogPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = getRelatedPosts(post.slug, 3);

  const breadcrumbs = [
    { name: 'Blog', href: '/blog' },
    { name: post.title, href: `/blog/${post.slug}` },
  ];

  return (
    <>
      <Script
        id="blog-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(blogPostingSchema({
            title: post.title,
            description: post.excerpt,
            slug: post.slug,
            publishedAt: post.publishedAt,
            updatedAt: post.updatedAt,
            author: post.author,
            image: post.featuredImage,
            readingTime: post.readingTime,
          }))
        }}
      />
      <Script
        id="breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema(breadcrumbs)) }}
      />
      {post.faqs.length > 0 && (
        <Script
          id="faq-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(post.faqs)) }}
        />
      )}

      {/* Article Header */}
      <section className="pt-32 pb-12 bg-[#0A0A0A]">
        <div className="container-max max-w-4xl">
          <div className="mb-8">
            <Breadcrumb items={breadcrumbs} />
          </div>
          
          <div className="mb-8 flex flex-wrap items-center gap-4 text-sm text-muted">
            <span className="px-3 py-1 bg-gold/10 border border-gold/20 text-gold rounded-full font-semibold">
              {post.category}
            </span>
            <div className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4" />
              {formatDate(post.publishedAt)}
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              {post.readingTime} min read
            </div>
          </div>

          <h1 className="heading-md lg:heading-lg text-white mb-8">
            {post.title}
          </h1>

          <div className="flex items-center gap-4 border-t border-b border-white/5 py-4 mb-12">
            <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center text-gold font-bold text-lg">
              {post.author.charAt(0)}
            </div>
            <div>
              <div className="text-white font-semibold">{post.author}</div>
              <div className="text-muted text-sm">{post.authorRole}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Image */}
      <section className="bg-[#0A0A0A] pb-12">
        <div className="container-max max-w-5xl">
          <div className="relative aspect-[21/9] w-full rounded-2xl overflow-hidden border border-white/10">
            <div className="absolute inset-0 bg-[#1A1A1A]">
              <div 
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${post.featuredImage})` }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Article Body */}
      <section className="pb-24 bg-[#0A0A0A]">
        <div className="container-max max-w-4xl">
          <div className="grid lg:grid-cols-12 gap-12">
            
            {/* Main Content */}
            <div className="lg:col-span-8">
              <div className="prose-dark max-w-none mb-16">
                <ReactMarkdown>{post.content}</ReactMarkdown>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap items-center gap-3 pt-8 border-t border-white/5 mb-16">
                <Tag className="w-4 h-4 text-muted" />
                {post.tags.map((tag) => (
                  <Link
                    key={tag}
                    href={`/blog?tag=${encodeURIComponent(tag)}`}
                    className="px-3 py-1 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-sm text-muted transition-colors"
                  >
                    {tag}
                  </Link>
                ))}
              </div>

              {/* Post FAQs */}
              {post.faqs.length > 0 && (
                <div className="mb-16">
                  <h2 className="text-2xl font-bold text-white mb-6">Frequently Asked Questions</h2>
                  <div className="space-y-4">
                    {post.faqs.map((faq, idx) => (
                      <div key={idx} className="glass-card p-6">
                        <h3 className="text-white font-bold mb-3 text-lg">{faq.question}</h3>
                        <p className="text-muted text-sm leading-relaxed">{faq.answer}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-4">
              <div className="sticky top-28 space-y-8">
                {/* Audit CTA */}
                <div className="glass-card p-8 border-gold/30 relative overflow-hidden text-center">
                  <div className="absolute inset-0 bg-gold/5" />
                  <div className="relative z-10">
                    <h4 className="text-xl font-bold text-white mb-3">Improve Your SEO Today</h4>
                    <p className="text-muted text-sm mb-6">Let Pakistan's top SEO agency audit your website for free.</p>
                    <Link href="/contact" className="btn-primary w-full justify-center py-3 text-sm">
                      Get Free Audit
                    </Link>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="section-padding bg-[#0D0D0D] border-t border-white/5">
          <div className="container-max">
            <h2 className="heading-md text-white mb-10 text-center">Related Articles</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {relatedPosts.map((related) => (
                <Link
                  key={related.id}
                  href={`/blog/${related.slug}`}
                  className="glass-card group flex flex-col h-full overflow-hidden hover:border-gold/30 hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="p-6 flex flex-col flex-grow">
                    <span className="text-xs font-semibold text-gold mb-3 uppercase tracking-wider">
                      {related.category}
                    </span>
                    <h3 className="text-lg font-bold text-white mb-3 group-hover:text-gold transition-colors leading-tight">
                      {related.title}
                    </h3>
                    <p className="text-muted text-sm leading-relaxed mb-6 flex-grow line-clamp-3">
                      {related.excerpt}
                    </p>
                    <div className="flex items-center gap-2 text-gold text-sm font-semibold mt-auto opacity-80 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300">
                      Read Article <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <FinalCTA />
    </>
  );
}
