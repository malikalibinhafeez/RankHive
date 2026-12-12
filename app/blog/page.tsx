import type { Metadata } from 'next';
import Link from 'next/link';
import { blogPosts } from '@/lib/blog-data';
import { breadcrumbSchema, faqSchema } from '@/lib/schema';
import { createPageMetadata, siteConfig } from '@/lib/metadata';
import Breadcrumb from '@/components/layout/Breadcrumb';
import FinalCTA from '@/components/home/FinalCTA';
import StructuredGuide, { type StructuredGuideProps } from '@/components/seo/StructuredGuide';
import { ArrowRight } from 'lucide-react';

export async function generateMetadata({
  searchParams,
}: {
  searchParams: { tag?: string };
}): Promise<Metadata> {
  const tag = searchParams?.tag;

  if (tag) {
    return {
      title: `Guides: ${tag}`,
      robots: { index: false, follow: false },
      alternates: { canonical: `${siteConfig.url}/blog` },
    };
  }

  return createPageMetadata(
    'SEO Blog | Tips & Guides for Businesses | RankHive',
    'Practical SEO tips and guides for businesses: local SEO, Google Business Profile, Google Maps ranking, technical SEO, content strategy and more.',
    '/blog',
    ['seo blog', 'seo tips', 'local seo guides', 'google business profile tips']
  );
}

const blogGuide: StructuredGuideProps = {
  introH2: 'Practical SEO Guides for Business Owners',
  introParagraph:
    'The RankHive blog is written for business owners, not SEO specialists. Our guides explain local SEO, Google Business Profile optimization, Google Maps ranking, technical SEO, and content strategy in plain English, with checklists you can apply to your own website.',
  introH3: 'How to use these guides',
  introSecondParagraph:
    'Start with the topic closest to your current problem — getting found on Google Maps, fixing website issues, or planning content — then follow the internal links to related guides and services. Filter by tag above to narrow the list.',
  shortAnswer:
    'This blog collects practical SEO guides for businesses in Lahore, Pakistan, and worldwide: local SEO, Google Business Profile and Maps ranking, technical SEO, keyword research, content strategy, and measuring SEO results — all explained without jargon or invented statistics.',
  inThisGuide: [
    'Practical SEO Guides for Business Owners',
    'Topics We Cover',
    'Guide Categories at a Glance',
    'Everyday Example: A Shop Owner Fixes Her Google Profile',
    'How to Apply What You Read',
    'SEO Blog: Frequently Asked Questions',
  ],
  sections: [
    {
      id: 'blog-topics',
      h2: 'Topics We Cover',
      answer:
        'Most of our articles answer the questions clients ask us every week: why a business does not appear on Google Maps, how long SEO takes, what a Google Business Profile needs, and which fixes matter first. Each guide focuses on one topic and ends with a checklist.',
      details: [
        {
          h3: 'Local SEO and Google Business Profile',
          body: 'Guides on local SEO strategies, citation building, Maps ranking factors, and profile optimization for businesses that depend on nearby customers in Lahore and across Pakistan.',
          links: [
            { label: 'Local SEO services in Lahore', href: '/services/local-seo-services-lahore' },
            { label: 'Google Business Profile optimization', href: '/services/google-business-profile-optimization' },
          ],
        },
        {
          h3: 'Technical SEO, content, and strategy',
          body: 'Articles on technical SEO, keyword research, content strategy, link building, and measuring SEO ROI, so you can plan your marketing with realistic expectations.',
          links: [
            { label: 'View our services', href: '/services' },
            { label: 'About RankHive', href: '/about' },
          ],
        },
      ],
    },
  ],
  table: {
    h2: 'Guide Categories at a Glance',
    answer:
      'Use this table to match your current question with the right group of articles.',
    headers: ['Category', 'Core Question', 'Start With'],
    rows: [
      ['Local SEO & Maps', 'Why do nearby customers not find us?', 'Google Business Profile and Maps guides'],
      ['Technical & On-Page SEO', 'Is our website holding us back?', 'Technical SEO and on-page checklists'],
      ['Content & Strategy', 'What should we publish, and for whom?', 'Keyword research and content strategy guides'],
    ],
  },
  story: {
    h2: 'Everyday Example: A Shop Owner Fixes Her Google Profile',
    answer:
      'Small, correct changes often matter more than big campaigns. Our guides are built around that idea.',
    h3: 'One afternoon of fixes',
    story:
      'A Lahore shop owner noticed competitors appearing above her business on Google Maps even though her shop was closer to most customers. Following our Google Business Profile guide, she corrected her opening hours, added clear photos, chose more accurate categories, and started replying to reviews. Within a few weeks her profile was easier to find, and customers stopped calling to ask whether the shop was open.',
  },
  checklist: {
    h2: 'How to Apply What You Read',
    answer:
      'Turn reading into action with this simple checklist after finishing any guide.',
    h3: 'Reader action checklist',
    items: [
      'Pick one guide that matches your current goal.',
      'Work through its checklist on your own website or profile.',
      'Note anything you cannot fix yourself and ask us about it.',
      'Re-check your Google Business Profile details every few months.',
      'Measure enquiries and calls, not just rankings.',
    ],
  },
  faqs: [
    {
      question: 'What topics does the RankHive blog cover?',
      answer:
        'Local SEO, Google Business Profile optimization, Google Maps ranking, technical SEO, keyword research, content strategy, link building, and measuring SEO results — written for business owners.',
    },
    {
      question: 'Are these guides suitable for beginners?',
      answer:
        'Yes. We write in plain English, explain terms when we use them, and include checklists so you can apply each guide step by step.',
    },
    {
      question: 'Do the guides apply outside Lahore?',
      answer:
        'Yes. The principles apply to businesses anywhere; examples often use Lahore and Pakistan because that is where we are based.',
    },
    {
      question: 'How often should I review my SEO?',
      answer:
        'A quick review every few months keeps your Google Business Profile, hours, and website content accurate. A fuller SEO audit once or twice a year is a good habit.',
    },
    {
      question: 'Can RankHive help implement what I read here?',
      answer:
        'Yes. Request a free SEO audit through our contact page and we will tell you which fixes matter most for your business.',
    },
  ],
};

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

  const allTags = Array.from(new Set(blogPosts.flatMap((p) => p.tags ?? [])));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema(breadcrumbs)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(blogGuide.faqs)) }}
      />

      <section className="pt-32 pb-12 bg-[#0A0A0A] border-b border-white/5">
        <div className="container-max max-w-5xl">
          <div className="mb-6">
            <Breadcrumb items={breadcrumbs} />
          </div>
          <h1 className="heading-lg text-white mb-6">
            SEO Tips &amp; Guides for <span className="gold-text">Businesses</span>
          </h1>

          <div className="flex flex-wrap gap-2 mt-4">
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
        <div className="container-max max-w-5xl space-y-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredPosts.map((post) => (
              <Link
                key={post.id}
                href={`/blog/${post.slug}`}
                className="glass-card p-5 flex flex-col justify-between hover:border-gold/30 transition-all group"
              >
                <div>
                  <span className="text-xs font-semibold text-gold uppercase tracking-wider">
                    {post.category}
                  </span>
                  <h2 className="text-base font-bold text-white mt-2 mb-3 group-hover:text-gold transition-colors leading-snug">
                    {post.title}
                  </h2>
                </div>
                <div className="flex items-center gap-1.5 text-gold text-xs font-semibold">
                  Read Guide <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Link>
            ))}
          </div>

          <div className="max-w-4xl">
            <StructuredGuide {...blogGuide} />
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
