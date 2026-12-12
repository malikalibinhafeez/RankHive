import { createPageMetadata } from '@/lib/metadata';
import { breadcrumbSchema, faqSchema } from '@/lib/schema';
import Breadcrumb from '@/components/layout/Breadcrumb';
import FinalCTA from '@/components/home/FinalCTA';
import StructuredGuide, { type StructuredGuideProps } from '@/components/seo/StructuredGuide';

export const metadata = createPageMetadata(
  'About RankHive | Affordable SEO Agency in Lahore',
  'Meet RankHive, an affordable SEO agency in Lahore offering SEO services, website design and content writing for businesses in Pakistan and worldwide.',
  '/about',
  ['about rankhive', 'seo agency in lahore', 'affordable seo services', 'seo company in lahore']
);

const aboutGuide: StructuredGuideProps = {
  introH2: 'An SEO Agency in Lahore Built for Growing Businesses',
  introParagraph:
    'RankHive is an affordable SEO agency based in Lahore, Pakistan. We help local businesses get found on Google and Google Maps, and we work with clients outside Pakistan who want reliable SEO without big-agency prices. Our work covers SEO services, website design, and content writing — the three things most businesses need to turn searches into customers.',
  introH3: 'Why we focus on affordable, honest SEO',
  introSecondParagraph:
    'Many businesses in Lahore and across Pakistan know they need SEO but cannot justify premium agency retainers, and many have been burned by vague promises. We keep our pricing competitive, explain what we are doing in plain language, and never lock clients into long-term contracts. If the work is not helping, you are free to walk away.',
  shortAnswer:
    'RankHive is a Lahore-based SEO agency offering affordable SEO services, website design, and content writing to businesses in Pakistan and worldwide. We start with a free SEO audit, agree a clear plan, report transparently, and stay reachable 24/7 — with no long-term contracts.',
  inThisGuide: [
    'An SEO Agency in Lahore Built for Growing Businesses',
    'What RankHive Does',
    'Who We Help',
    'How We Work',
    'Standards We Follow Every Day',
    'About RankHive: Frequently Asked Questions',
  ],
  sections: [
    {
      id: 'what-we-do',
      h2: 'What RankHive Does',
      answer:
        'We offer three connected services. SEO brings people to your website and Google Business Profile, website design gives them a fast, clear site to land on, and content writing gives Google — and your customers — something worth reading. You can hire us for one service or combine them.',
      details: [
        {
          h3: 'SEO services',
          body: 'Local SEO, Google Business Profile optimization, Google Maps ranking, technical SEO, on-page SEO, keyword research, citation building, and full SEO audits. Every engagement starts by understanding how customers actually search for what you sell.',
          links: [
            { label: 'Explore our SEO services', href: '/services' },
            { label: 'Local SEO services in Lahore', href: '/services/local-seo-services-lahore' },
          ],
        },
        {
          h3: 'Website design and content writing',
          body: 'A slow or confusing website wastes the traffic SEO brings. We design clean, mobile-friendly websites and write service pages, blog posts, and website copy that explain your offer clearly and support your rankings.',
          links: [
            { label: 'See all services', href: '/services' },
            { label: 'Talk to us about your project', href: '/contact' },
          ],
        },
      ],
    },
    {
      id: 'who-we-help',
      h2: 'Who We Help',
      answer:
        'Our clients range from Lahore shops, clinics, restaurants, and service providers who depend on nearby customers, to businesses elsewhere in Pakistan and overseas clients who want an affordable SEO team they can actually reach. If your customers search on Google before they buy, we can probably help.',
      details: [
        {
          h3: 'Local businesses in Lahore and Pakistan',
          body: 'For local businesses, visibility on Google Maps and in "near me" searches matters most. We optimize your Google Business Profile, build consistent citations, and create location-focused pages so nearby customers find you first.',
          links: [
            { label: 'Google Business Profile optimization', href: '/services/google-business-profile-optimization' },
            { label: 'Google Maps ranking', href: '/services/google-maps-ranking' },
          ],
        },
        {
          h3: 'Clients outside Pakistan',
          body: 'Because we are based in Lahore, our costs are lower than agencies in the US, UK, or Australia — and we pass that saving on. We communicate in clear English, report on a regular schedule, and are open 24/7, so time zones are rarely a problem.',
          links: [{ label: 'Get a free SEO audit', href: '/contact' }],
        },
      ],
    },
    {
      id: 'how-we-work',
      h2: 'How We Work',
      answer:
        'Our process is simple and transparent. We audit your current visibility, agree priorities with you, do the work in a sensible order, and report what changed. You always know what we are working on and why.',
      details: [
        {
          h3: 'Audit first, then a clear plan',
          body: 'We start with a free SEO audit of your website, Google Business Profile, and competitors. From there we propose a plan focused on the fixes and keywords most likely to bring enquiries — not a long list of busywork.',
          links: [{ label: 'Request your free SEO audit', href: '/contact' }],
        },
        {
          h3: 'Transparent reporting, no long-term contracts',
          body: 'You receive regular reports covering rankings, traffic, and the work completed, explained without jargon. We do not require long-term contracts, and we are open 24 hours a day, 7 days a week if you need us.',
          links: [{ label: 'Contact RankHive', href: '/contact' }],
        },
      ],
    },
  ],
  table: {
    h2: 'RankHive at a Glance',
    answer:
      'A quick summary of who we are and how we work, so you can decide whether we are the right fit before getting in touch.',
    headers: ['Area', 'What It Means', 'Why It Matters'],
    rows: [
      ['Based in Lahore, Pakistan', 'Local team serving Pakistan and worldwide', 'Local knowledge with affordable pricing'],
      ['SEO, design, content', 'Three connected services under one roof', 'Traffic, website, and copy that work together'],
      ['Open 24/7', 'Reachable any day, any time', 'Fast answers across time zones'],
      ['No long-term contracts', 'Stay because it works, not because you must', 'Low risk for new clients'],
      ['Free SEO audit', 'Clear starting point before you commit', 'Know where you stand first'],
    ],
  },
  story: {
    h2: 'What Working With Us Looks Like',
    answer:
      'Most engagements follow the same simple pattern: understand the business, fix the foundations, then build visibility step by step.',
    h3: 'From invisible on Google to easy to find',
    story:
      'A typical local business comes to us with a website that rarely appears in search results and a Google Business Profile with outdated hours and few photos. We start with an audit, correct the profile details, fix the technical issues holding the site back, and rewrite the main service pages around the searches customers actually make. Over the following weeks the business becomes easier to find on Maps and in regular search — and the owner can see exactly what changed in each report.',
  },
  checklist: {
    h2: 'Standards We Follow Every Day',
    answer:
      'Affordable should never mean careless. These are the standards we hold ourselves to on every project, and the same checklist we suggest using when comparing any SEO agency.',
    h3: 'Our working checklist',
    items: [
      'Plain-language proposals — no jargon, no vague promises.',
      'No guaranteed rankings; honest timelines instead.',
      'Your website, domain, and Google accounts stay in your name.',
      'Regular reports showing work done and results so far.',
      'White-hat SEO only — nothing that risks a Google penalty.',
      'Reachable 24/7, with no long-term contract required.',
    ],
  },
  faqs: [
    {
      question: 'What does RankHive do?',
      answer:
        'RankHive is an SEO agency in Lahore offering affordable SEO services, website design, and content writing for businesses in Pakistan and worldwide.',
    },
    {
      question: 'Where is RankHive based?',
      answer:
        'We are based in Lahore, Pakistan, and work with clients across Pakistan and in other countries. We are open 24 hours a day, 7 days a week.',
    },
    {
      question: 'Do you work with clients outside Pakistan?',
      answer:
        'Yes. Many of our services are delivered remotely, and our Lahore base lets us offer competitive pricing to clients in the US, UK, Australia, and elsewhere.',
    },
    {
      question: 'Do you require long-term contracts?',
      answer:
        'No. We work without long-term contracts — clients stay because the work is helping, not because they are locked in.',
    },
    {
      question: 'How do I get started with RankHive?',
      answer:
        'Request a free SEO audit through our contact page. We will review your website and Google presence and explain, in plain language, what we would fix first.',
    },
  ],
};

export default function AboutPage() {
  const breadcrumbs = [{ name: 'About Us', href: '/about' }];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema(breadcrumbs)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(aboutGuide.faqs)) }}
      />

      <section className="pt-32 pb-12 bg-[#0A0A0A] border-b border-white/5">
        <div className="container-max max-w-4xl">
          <div className="mb-6">
            <Breadcrumb items={breadcrumbs} />
          </div>
          <h1 className="heading-lg text-white mb-4">
            About <span className="gold-text">RankHive</span>
          </h1>
        </div>
      </section>

      <section className="section-padding bg-[#0D0D0D]">
        <article className="container-max max-w-4xl">
          <StructuredGuide {...aboutGuide} />
        </article>
      </section>

      <FinalCTA />
    </>
  );
}
