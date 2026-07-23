'use client';

import Link from 'next/link';
import { ArrowRight, Clock, User } from 'lucide-react';
import { blogPosts } from '@/lib/blog-data';
import { formatDate } from '@/lib/utils';

export default function LatestBlogs() {
  const latestPosts = blogPosts.slice(0, 3);

  return (
    <section id="blog-preview" className="section-padding bg-[#0D0D0D]">
      <div className="container-max">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
          <div>
            <span className="section-label mb-4 inline-flex">SEO Insights</span>
            <h2 className="heading-lg text-white">
              Latest from the <span className="gold-text">Blog</span>
            </h2>
          </div>
          <Link href="/blog" className="btn-secondary shrink-0">
            View All Articles <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {latestPosts.map((post) => (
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
                    {post.readingTime} min read
                  </div>
                </div>

                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-gold transition-colors leading-tight">
                  {post.title}
                </h3>
                
                <p className="text-muted text-sm leading-relaxed mb-6 flex-grow">
                  {post.excerpt}
                </p>

                <div className="flex items-center gap-2 text-gold text-sm font-semibold mt-auto opacity-80 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300">
                  Read Full Article <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
