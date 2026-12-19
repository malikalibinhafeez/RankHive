import Link from 'next/link';
import { servicesData } from '@/lib/services-data';
import { createPageMetadata } from '@/lib/metadata';
import { breadcrumbSchema, faqSchema } from '@/lib/schema';
import Breadcrumb from '@/components/layout/Breadcrumb';
import FinalCTA from '@/components/home/FinalCTA';
import StructuredGuide, { type StructuredGuideProps } from '@/components/seo/StructuredGuide';
import { ArrowRight } from 'lucide-react';

export const metadata = createPageMetadata(
  'SEO Agency in Lahore — Affordable SEO Services',
  'RankHive is an affordable SEO agency in Lahore offering local SEO, Google Business Profile, Maps ranking, technical SEO, audits, website design, and content writing. Free SEO audit, no long-term contracts.',
  '/services',
  ['seo agency in lahore', 'seo in lahore', 'seo services in lahore', 'affordable seo services in lahore', 'best seo services in lahore', 'local seo services in lahore', 'seo company in lahore']
);

const servicesGuide: StructuredGuideProps = {
  introH2: 'Affordable SEO Services in Lahore — and Worldwide',
  introParagraph:
    'RankHive is a Lahore-based SEO agency helping local and international businesses rank higher on Google without big-agency prices. Our services cover the full journey: local SEO and Google Maps visibility for nearby customers, technical SEO and audits for a healthy website, and website design and content writing when you need pages worth ranking.',
  introH3: 'Matching the right service to your stage',
  introSecondParagraph:
    'A neighborhood clinic rarely needs everything at once. Most clients start with a free SEO audit, fix the biggest visibility problem first — often their Google Business Profile or a slow website — and then build steady rankings month by month, with no long-term contract locking them in.',
  shortAnswer:
    'RankHive offers 11 services: local SEO, Google Business Profile optimization, Google Maps ranking, citation building, SEO audits, technical SEO, keyword research, on-page SEO, content optimization, website design, and content writing. Start with a free audit and we will recommend the smallest affordable scope that solves your problem.',
  inThisGuide: [
    'Affordable SEO Services in Lahore — and Worldwide',
    'How Our SEO Services Work Together',
    'Comparing Our Service Areas',
    'Everyday Example: Fixing a Slow Service Site',
    'Checklist Before Choosing an SEO Service',
    'Frequently Asked Questions',
  ],
  sections: [
    {
      id: 'service-tracks',
      h2: 'How Our SEO Services Work Together',
      answer:
        'Good SEO is a sequence, not a single trick. First your website must be technically healthy so Google can crawl it. Then local signals — profile, maps, citations — help nearby customers find you. Finally, keyword-targeted content gives Google pages worth ranking and customers reasons to call.',
      details: [
        {
          h3: 'Built on Google guidelines, not shortcuts',
          body: 'We follow official Google Search Central guidance and structured-data standards, so improvements last and your site stays safe from penalties. No fake reviews, no spam links, no guaranteed-ranking promises.',
          links: [
            { label: 'Google Search Central', href: 'https://developers.google.com/search/docs', external: true },
            { label: 'Read our SEO blog', href: '/blog' },
          ],
        },
        {
          h3: 'For Lahore businesses and clients abroad',
          body: 'Whether you run a shop in Johar Town, a clinic in DHA, or a company overseas that wants affordable SEO, the process is the same: free audit, clear scope, honest reporting, and support available 24/7.',
          links: [
            { label: 'SEO services in Lahore — full guide', href: '/seo-services-lahore' },
            { label: 'Get a free SEO audit', href: '/contact' },
          ],
        },
      ],
    },
  ],
  table: {
    h2: 'Comparing Our Service Areas',
    answer:
      'Reviewing what each service solves helps you avoid paying for overlapping work. This overview compares our local, technical, and content services so you can start where the impact is biggest.',
    headers: ['Service Area', 'Main Problem Solved', 'Best Starting Point'],
    rows: [
      ['Local SEO, GBP & Maps', 'Missing from local search and map results', 'Shops, clinics, and local services'],
      ['Technical SEO & Audits', 'Slow loading, broken links, crawl blocks', 'Established websites losing traffic'],
      ['Keywords, On-Page & Content', 'Pages that exist but do not rank', 'Multi-service and growing websites'],
      ['Website Design & Writing', 'No website, or copy that does not sell', 'New businesses and redesigns'],
    ],
  },
  story: {
    h2: 'Everyday Example: Fixing a Slow Service Site',
    answer:
      'A practical example shows how the services combine: a technical fix first, then local visibility, then content — without rebuilding everything from scratch.',
    h3: 'Turning an unclear brochure site into a source of calls',
    story:
      'Bilal runs a home-appliance repair workshop near Johar Town whose website took too long to open on mobile data. Rather than ordering a brand-new portal, he started with a free audit. RankHive compressed heavy photos, fixed broken service links, optimized his Google Business Profile, and published clear neighborhood service pages. Customers began calling with exact model numbers instead of asking where the shop was located.',
  },
  checklist: {
    h2: 'Checklist Before Choosing an SEO Service',
    answer:
      'Before agreeing to any monthly package, check that the proposal matches your actual bottleneck — visibility, website health, or content — rather than a generic bundle.',
    h3: 'Questions to ask any SEO agency',
    items: [
      'Identify whether your main problem is map visibility, site speed, or unclear copy.',
      'Confirm you keep ownership of your website, analytics, and Google Business Profile.',
      'Ask for plain-English explanations of every technical change.',
      'Verify the work excludes fake reviews, spam links, and automated directory blasts.',
      'Prefer clear monthly reporting and no long-term lock-in contracts.',
    ],
  },
  faqs: [
    {
      question: 'Which SEO service should I start with?',
      answer: 'Start with a free SEO audit. It shows whether your biggest problem is local visibility, technical health, or content, so you spend on the fix that matters most first.',
    },
    {
      question: 'How much do your SEO services cost?',
      answer: 'Pricing depends on competition and scope, but RankHive is positioned as an affordable agency for Lahore and international clients. You get a clear quote after the free audit, with no long-term contracts.',
    },
    {
      question: 'Do you work with clients outside Pakistan?',
      answer: 'Yes. We serve businesses in Lahore, across Pakistan, and worldwide. Communication, reporting, and payments are handled online, and our team is available 24/7.',
    },
    {
      question: 'How long does SEO take to show results?',
      answer: 'Technical and profile fixes can help within weeks. Ranking growth usually builds over a few months of consistent work, and we report progress every month.',
    },
    {
      question: 'Do you also design websites and write content?',
      answer: 'Yes — website design and content writing are core RankHive services, so your site and pages are built SEO-ready from the start.',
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
            SEO Services in <span className="gold-text">Lahore</span>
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
