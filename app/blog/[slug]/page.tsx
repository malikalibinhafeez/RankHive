import { notFound } from 'next/navigation';
import Link from 'next/link';
import { blogPosts, getBlogPostBySlug, getRelatedPosts } from '@/lib/blog-data';
import { createPageMetadata } from '@/lib/metadata';
import { blogPostingSchema, breadcrumbSchema, faqSchema } from '@/lib/schema';
import { formatDate } from '@/lib/utils';
import Breadcrumb from '@/components/layout/Breadcrumb';
import FinalCTA from '@/components/home/FinalCTA';
import MarkdownRenderer from '@/components/blog/MarkdownRenderer';
import { Clock, Calendar, ArrowRight, Tag } from 'lucide-react';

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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            blogPostingSchema({
              title: post.title,
              description: post.excerpt,
              slug: post.slug,
              publishedAt: post.publishedAt,
              updatedAt: post.updatedAt,
              author: post.author,
              image: post.featuredImage,
              readingTime: post.readingTime,
            })
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema(breadcrumbs)) }}
      />
      {post.faqs.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(post.faqs)) }}
        />
      )}

      <section className="pt-32 pb-10 bg-[#0A0A0A]">
        <div className="container-max max-w-4xl">
          <div className="mb-8">
            <Breadcrumb items={breadcrumbs} />
          </div>

          <div className="mb-6 flex flex-wrap items-center gap-4 text-sm text-muted">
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

          <h1 className="heading-md lg:heading-lg text-white mb-6">{post.title}</h1>

          <div className="flex items-center gap-4 border-t border-b border-white/5 py-4 mb-6">
            <div className="w-11 h-11 rounded-full bg-gold/20 flex items-center justify-center text-gold font-bold text-base">
              {post.author.charAt(0)}
            </div>
            <div>
              <div className="text-white font-semibold">{post.author}</div>
              <div className="text-muted text-sm">{post.authorRole}</div>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-20 bg-[#0A0A0A]">
        <div className="container-max max-w-4xl">
          <div className="grid lg:grid-cols-12 gap-12">
            <article className="lg:col-span-8">
              <div className="mb-12">
                <MarkdownRenderer content={post.content} />
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-6 border-t border-white/5 mb-12">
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

              {post.faqs.length > 0 && (
                <div className="mb-12">
                  <h2 className="text-2xl font-bold text-white mb-6">Frequently Asked Questions</h2>
                  <div className="space-y-4">
                    {post.faqs.map((faq) => (
                      <div key={faq.question} className="glass-card p-6">
                        <h3 className="text-white font-bold mb-2 text-lg">{faq.question}</h3>
                        <p className="text-muted text-sm leading-relaxed">{faq.answer}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </article>

            <div className="lg:col-span-4">
              <div className="sticky top-28 space-y-6">
                <div className="glass-card p-6 border-gold/30 text-center space-y-4">
                  <h3 className="text-lg font-bold text-white">Need a Technical Review?</h3>
                  <Link href="/contact" className="btn-primary w-full justify-center py-3 text-sm">
                    Ask a Question
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {relatedPosts.length > 0 && (
        <section className="section-padding bg-[#0D0D0D] border-t border-white/5">
          <div className="container-max">
            <h2 className="heading-md text-white mb-8 text-center">Related Guides</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {relatedPosts.map((related) => (
                <Link
                  key={related.id}
                  href={`/blog/${related.slug}`}
                  className="glass-card group flex flex-col justify-between p-6 hover:border-gold/30 transition-all"
                >
                  <div>
                    <span className="text-xs font-semibold text-gold uppercase tracking-wider">
                      {related.category}
                    </span>
                    <h3 className="text-base font-bold text-white mt-2 mb-3 group-hover:text-gold transition-colors leading-snug">
                      {related.title}
                    </h3>
                  </div>
                  <div className="flex items-center gap-2 text-gold text-sm font-semibold">
                    Read Guide <ArrowRight className="w-4 h-4" />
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
