import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { blogPosts } from '@/lib/blog-data';

export default function LatestBlogs() {
  const latestPosts = blogPosts.slice(0, 3);

  return (
    <section id="blog-preview" className="section-padding bg-[#0D0D0D]">
      <div className="container-max max-w-5xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2 className="heading-md text-white">
            Recent <span className="gold-text">Lahore Tech Guides</span>
          </h2>
          <Link href="/blog" className="text-gold text-sm font-semibold inline-flex items-center gap-1 hover:underline">
            View All Guides <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {latestPosts.map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className="glass-card p-6 hover:border-gold/30 transition-all flex flex-col justify-between space-y-3"
            >
              <h3 className="text-base font-bold text-white leading-snug">{post.title}</h3>
              <span className="text-gold text-xs font-semibold inline-flex items-center gap-1">
                Read Guide <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
