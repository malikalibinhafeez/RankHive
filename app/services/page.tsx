import Link from 'next/link';
import { servicesData } from '@/lib/services-data';
import { createPageMetadata } from '@/lib/metadata';
import { breadcrumbSchema, faqSchema } from '@/lib/schema';
import Breadcrumb from '@/components/layout/Breadcrumb';
import FinalCTA from '@/components/home/FinalCTA';
import StructuredGuide, { type StructuredGuideProps } from '@/components/seo/StructuredGuide';
import { ArrowRight } from 'lucide-react';

export const metadata = createPageMetadata(
  '9 Services Software Houses in Lahore Offer (2026)',
  'Explore core digital, technical SEO, and web visibility services delivered by software houses in Lahore for homes, startups, and companies.',
  '/services',
  ['software houses in lahore', 'Lahore software companies', 'local SEO services Lahore']
);

const servicesGuide: StructuredGuideProps = {
  introH2: 'Services Delivered by Software Houses in Lahore',
  introParagraph:
    'Software houses in Lahore offer more than custom coding because businesses also need speed, search visibility, and dependable content structure. From local map optimization to technical website audits, organized services help small shops, residential providers, and commercial teams connect with real users without guesswork.',
  introH3: 'Matching the right service to your stage',
  introSecondParagraph:
    'A neighborhood clinic rarely needs complex enterprise software on day one. Starting with clean on-page structure, verified business listings, and fast mobile pages lets teams solve immediate visibility problems before expanding.',
  shortAnswer:
    'Software houses in Lahore organize digital work into technical audits, Core Web Vitals fixes, local map optimization, citation cleanup, keyword mapping, and content clarity. Choosing one focused track at a time keeps projects manageable and verifiable.',
  inThisGuide: [
    'Services Delivered by Software Houses in Lahore',
    'How Teams Group Technical and Local Services',
    'Comparing Service Tracks in Lahore',
    'Everyday Example: Fixing a Slow Service Site',
    'Checklist Before Selecting a Service Plan',
    'Software Houses in Lahore: Frequently Asked Questions',
  ],
  sections: [
    {
      id: 'service-tracks',
      h2: 'How Teams Group Technical and Local Services',
      answer:
        'Most Lahore software houses separate work into foundational technical health, local directory accuracy, and helpful content. Fixing crawl errors and page speed first ensures that new articles, service descriptions, and map profiles can be indexed reliably by modern search engines.',
      details: [
        {
          h3: 'Combining web engineering with search documentation',
          body: 'Clean HTML headings, structured schema, and fast mobile layouts follow guidelines published directly by Google and Schema.org. Teams like RankHive use these open standards to keep every site straightforward.',
          links: [
            { label: 'Schema.org standards', href: 'https://schema.org/', external: true },
            { label: 'Read Lahore guides', href: '/blog' },
          ],
        },
        {
          h3: 'Supporting SMEs, students, and local families',
          body: 'Clear navigation and readable pages benefit everyone, from parents checking school portals to shop owners managing local orders. Good digital hygiene avoids pop-up clutter and confusing jargon.',
          links: [{ label: 'Contact our team', href: '/contact' }],
        },
      ],
    },
  ],
  table: {
    h2: 'Comparing Core Service Tracks in Lahore',
    answer:
      'Reviewing what each service solves helps business owners avoid paying for overlapping work. This quick overview compares technical, local, and content-focused tracks offered across IT companies in Lahore.',
    headers: ['Service Area', 'Main Problem Solved', 'Best Starting Point'],
    rows: [
      ['Technical SEO & Audits', 'Slow loading, broken links, crawl blocks', 'Established websites losing traffic'],
      ['Local SEO & GBP', 'Missing map hours, weak neighborhood reach', 'Shops, clinics, and offices'],
      ['Citations & On-Page', 'Mismatched phone numbers and thin pages', 'Multi-service local brands'],
      ['Keyword & Content Guides', 'Unclear answers and low topic coverage', 'Growing educational or B2B sites'],
    ],
  },
  story: {
    h2: 'Everyday Example: Fixing a Slow Service Site',
    answer:
      'A practical example illustrates how technical cleanup works alongside local visibility so small organizations save time and avoid rebuilding everything from scratch.',
    h3: 'Turning an unclear brochure site into a helpful resource',
    story:
      'Bilal runs a home-appliance repair workshop near Johar Town whose website took too long to open on mobile data. Rather than ordering a brand-new portal, he worked with a Lahore software house to compress heavy photos, fix broken service links, and publish clear neighborhood hours. Customers began calling with exact model numbers instead of asking where the shop was located.',
  },
  checklist: {
    h2: 'Checklist Before Choosing a Digital Service',
    answer:
      'Before agreeing to any monthly package from software companies in Lahore, check that the proposal matches your actual business bottlenecks rather than a generic bundle.',
    h3: 'Service readiness checklist for software houses in lahore',
    items: [
      'Identify whether your main bottleneck is site speed, map accuracy, or unclear copy.',
      'Confirm who owns website hosting, analytics, and Google Business Profile access.',
      'Ask for plain-English explanations of every technical change.',
      'Verify that deliverables exclude spam links or automated directory blasts.',
      'Keep one primary topic per service page so visitors find answers immediately.',
    ],
  },
  faqs: [
    {
      question: 'What services do software houses in Lahore commonly bundle?',
      answer: 'Many software houses in Lahore combine web development, technical SEO, UI design, and Google Business Profile optimization so websites work smoothly from launch.',
    },
    {
      question: 'How do I know whether I need an audit before a full redesign?',
      answer: 'A technical audit checks speed, indexing, and mobile layout first, often showing that targeted fixes cost less than a complete rebuild.',
    },
    {
      question: 'Why do local businesses pair software builds with citation cleanup?',
      answer: 'Consistent name, address, and phone details across directories help search engines and local maps display accurate contact information.',
    },
    {
      question: 'What makes AI-ready content structure important for service pages?',
      answer: 'Short direct answers under clear headings help both human readers and AI search tools quote accurate service details without confusion.',
    },
    {
      question: 'How can I request a custom scope from RankHive?',
      answer: 'Visit the contact page and share your website link and goals so the team can review what fits your current stage.',
    },
  ],
};

export default function ServicesIndexPage() {
  const breadcrumbs = [{ name: 'Services', href: '/services' }];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema(breadcrumbs)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(servicesGuide.faqs)) }}
      />

      <section className="pt-32 pb-12 bg-[#0A0A0A] border-b border-white/5">
        <div className="container-max max-w-5xl">
          <div className="mb-6">
            <Breadcrumb items={breadcrumbs} />
          </div>
          <h1 className="heading-lg text-white mb-6">
            9 Services <span className="gold-text">Software Houses in Lahore</span> Offer
          </h1>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
            {servicesData.map((service) => (
              <Link
                key={service.id}
                href={`/services/${service.slug}`}
                className="glass-card p-5 flex items-center justify-between hover:border-gold/40 transition-all group"
              >
                <span className="text-sm font-semibold text-white group-hover:text-gold transition-colors">
                  {service.shortTitle}
                </span>
                <ArrowRight className="w-4 h-4 text-gold shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-[#0D0D0D]">
        <div className="container-max max-w-4xl">
          <StructuredGuide {...servicesGuide} />
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
