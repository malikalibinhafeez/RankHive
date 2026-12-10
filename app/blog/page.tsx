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
    'What Software Houses in Lahore Teach Online',
    'Browse plain-language guides covering software houses in Lahore, local SEO, AI stacks, internships, and technical web visibility.',
    '/blog',
    ['software houses in lahore', 'Lahore tech guides', 'Local SEO blog']
  );
}

const blogGuide: StructuredGuideProps = {
  introH2: 'What Software Houses in Lahore Cover in These Guides',
  introParagraph:
    'Software houses in Lahore face distinct local questions from business owners, university students, and families building projects. Our editorial library breaks down neighborhood hubs, AI engineering stacks, ERP planning, internships, and local search visibility in simple English without hype or invented statistics.',
  introH3: 'Using this resource library effectively',
  introSecondParagraph:
    'Filter articles by topic tag or scan the featured guides below to jump straight to your question. Each post stays concise, practical, and grounded in verifiable industry references.',
  shortAnswer:
    'This blog gathers practical guides on software houses in Lahore, covering local SEO, Google Maps accuracy, tech hubs like Arfa Software Technology Park, modern stacks, and career prep. Every article stays focused, jargon-free, and suitable for students and business teams.',
  inThisGuide: [
    'What Software Houses in Lahore Cover in These Guides',
    'Key Topics Across Lahore Tech and Search',
    'Topic Categories at a Glance',
    'Everyday Example: Student Research Before Applying',
    'Reader Checklist for Software Houses in Lahore',
    'Software Houses in Lahore: Frequently Asked Questions',
  ],
  sections: [
    {
      id: 'blog-topics',
      h2: 'Key Topics Across Lahore Tech and Search',
      answer:
        'Rising search interest around Lahore software houses spans neighborhood comparisons, AI workflows, small-business ERP needs, and search visibility. Organizing articles around these real questions helps readers save hours of scattered searching across forums.',
      details: [
        {
          h3: 'Verified local ecosystem context',
          body: 'Articles cite primary institutions including Wikipedia summaries of Pakistan technology parks, PSEB, and PITB alongside Google Search Central documentation so readers can double-check facts independently.',
          links: [
            { label: 'IT in Pakistan (Wikipedia)', href: 'https://en.wikipedia.org/wiki/Information_technology_in_Pakistan', external: true },
            { label: 'View our services', href: '/services' },
          ],
        },
        {
          h3: 'Practical guidance for RankHive readers',
          body: 'RankHive publishes these notes to help residential providers, fresh graduates, and commercial managers make informed technical decisions before hiring or applying.',
          links: [{ label: 'About RankHive', href: '/about' }],
        },
      ],
    },
  ],
  table: {
    h2: 'Topic Categories Inside This Library',
    answer:
      'Use this quick guide to match your current question with the right category of articles written around software companies in Lahore.',
    headers: ['Category', 'Core Reader Question', 'Recommended Action'],
    rows: [
      ['Tech Hubs & Careers', 'Where do teams operate and hire interns?', 'Compare Gulberg, Johar Town, and ASTP'],
      ['Local SEO & Maps', 'How do Lahore shops appear on maps?', 'Audit business hours, NAP, and categories'],
      ['Technical & AI Stacks', 'What tools power modern web builds?', 'Check Core Web Vitals and stack fit'],
    ],
  },
  story: {
    h2: 'Everyday Example: Student Research Before Applying',
    answer:
      'Reading focused local guides helps students and small founders prepare smarter questions before approaching IT companies in Lahore.',
    h3: 'Turning scattered searches into a focused shortlist',
    story:
      'Amina was finishing her computer science degree and felt overwhelmed by lists of software houses in Lahore. After reading two guides on Johar Town hubs and technical SEO basics, she built a cleaner portfolio page and targeted five companies matching her Python skills.',
  },
  checklist: {
    h2: 'How to Apply What You Read',
    answer:
      'Turn reading into action with this quick checklist tailored to guides about software houses in Lahore.',
    h3: 'Action checklist for software houses in lahore',
    items: [
      'Pick one guide matching your current goal—business visibility or career prep.',
      'Check the comparison table and checklist inside the post.',
      'Follow one internal link to review related service details if needed.',
      'Verify any official registration or technical standard via linked sources.',
    ],
  },
  faqs: [
    {
      question: 'What topics are covered in this software houses in Lahore blog?',
      answer: 'Articles cover local tech hubs, AI and web stacks, SME ERP planning, internships, technical SEO, and Google Business Profile optimization.',
    },
    {
      question: 'How often should small businesses review local SEO guides?',
      answer: 'Checking core guides quarterly helps keep business hours, mobile speed, and search metadata aligned with current standards.',
    },
    {
      question: 'Why do these articles avoid made-up case study percentages?',
      answer: 'Authentic guidance relies on verifiable documentation and realistic examples rather than invented metrics or unverified claims.',
    },
    {
      question: 'How can students use these resources when job hunting?',
      answer: 'Students can learn which neighborhoods match their stack, how teams structure work, and what technical habits employers value.',
    },
    {
      question: 'What should I do if I want feedback on my own website?',
      answer: 'Visit the contact page to share your site link and ask specific questions about structure or visibility.',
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
            What <span className="gold-text">Software Houses in Lahore</span> Teach Online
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
