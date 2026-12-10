import { createPageMetadata } from '@/lib/metadata';
import { breadcrumbSchema, faqSchema } from '@/lib/schema';
import Breadcrumb from '@/components/layout/Breadcrumb';
import FinalCTA from '@/components/home/FinalCTA';
import StructuredGuide, { type StructuredGuideProps } from '@/components/seo/StructuredGuide';

export const metadata = createPageMetadata(
  'Why Software Houses in Lahore Matter Today (2026)',
  'Understand how software houses in Lahore support local businesses, families, and students with practical web engineering and search visibility.',
  '/about',
  ['software houses in lahore', 'Lahore software houses', 'software companies in lahore']
);

const aboutGuide: StructuredGuideProps = {
  introH2: 'Why Software Houses in Lahore Serve Diverse Needs',
  introParagraph:
    'Software houses in Lahore help residential service providers, families, students, and commercial brands build reliable digital tools. Across hubs like Gulberg, Johar Town, and Ferozepur Road, these teams combine practical web engineering, AI integration, and local search guidance so everyday organizations stay visible and organized online.',
  introH3: 'How RankHive approaches local tech guidance',
  introSecondParagraph:
    'Instead of making inflated marketing claims, RankHive focuses on clean technical architecture, transparent scoping, and plain-language education. Whether a small shop needs faster pages or a graduate wants to understand industry standards, clear structure removes guesswork.',
  shortAnswer:
    'Software houses in Lahore build websites, mobile apps, custom ERP tools, and local search systems for regional and international clients. Good teams focus on registered business credentials, readable code, mobile speed, and honest reporting rather than vague promises.',
  inThisGuide: [
    'Why Software Houses in Lahore Serve Diverse Needs',
    'How Software Houses in Lahore Support Local Growth',
    'Comparing Roles Inside Lahore Software Teams',
    'Everyday Example: Planning a Clinic Portal',
    'Checklist for Evaluating Software Houses in Lahore',
    'Software Houses in Lahore: Frequently Asked Questions',
  ],
  sections: [
    {
      id: 'local-growth',
      h2: 'How Software Houses in Lahore Support Local Growth',
      answer:
        'Lahore software houses bridge campus engineering talent with practical business problems. From neighborhood retail inventory tools to international SaaS dashboards, registered teams turn manual spreadsheets into secure web platforms that save time for staff and customers alike.',
      details: [
        {
          h3: 'Connecting local business goals with technical SEO',
          body: 'Many companies discover that building an attractive site is only half the task because buyers also need to find it easily. Reviewing official search documentation and pairing clean code with structured local pages keeps sites accessible.',
          links: [
            { label: 'Google Search Central', href: 'https://developers.google.com/search/docs', external: true },
            { label: 'Explore SEO services', href: '/services' },
          ],
        },
        {
          h3: 'Public ecosystem and official industry oversight',
          body: 'Provincial and national institutions support tech firms through technology parks, training programs, and export registration. Checking public directories helps buyers and students verify where a company operates.',
          links: [
            { label: 'PSEB official portal', href: 'https://pseb.org.pk/', external: true },
            { label: 'PITB initiatives', href: 'https://pitb.gov.pk/', external: true },
          ],
        },
      ],
    },
  ],
  table: {
    h2: 'Roles Inside Software Houses in Lahore',
    answer:
      'Understanding who works inside Lahore software companies clarifies how projects move from an initial idea to a working product. Most teams split responsibilities across planning, engineering, testing, and search visibility.',
    headers: ['Team Role', 'Main Responsibility', 'Who Benefits Most'],
    rows: [
      ['Product Analyst', 'Turns user needs into clear written scopes', 'Small business owners and startups'],
      ['Full-Stack Engineer', 'Builds web, mobile, and AI-connected features', 'Commercial firms and SaaS teams'],
      ['QA Specialist', 'Tests speed, forms, and mobile layouts', 'Families and everyday site visitors'],
      ['Technical SEO Lead', 'Improves crawlability, structure, and local maps', 'Local shops and clinics'],
    ],
  },
  story: {
    h2: 'Everyday Example: Planning a Clinic Portal',
    answer:
      'A clear example shows how practical collaboration works between a neighborhood organization and a local technical team without unnecessary software features or confusing jargon.',
    h3: 'Helping families check clinic hours without confusion',
    story:
      'Tariq manages a family dental clinic near Jail Road and notices patients struggle to find updated evening hours on mobile phones. He asks a Lahore software house to replace heavy images with fast text pages, add clear appointment instructions, and connect verified map details. Within weeks, reception staff spend less time answering basic timing calls.',
  },
  checklist: {
    h2: 'Standards We Follow Every Day',
    answer:
      'Clear habits separate dependable engineering teams from short-term vendors. Use this simple breakdown when reviewing how any software house in Lahore handles planning, code quality, and ongoing support.',
    h3: 'Printable review for software houses in lahore',
    items: [
      'Confirm the team writes plain-language scopes before starting code.',
      'Check that source code and domain ownership remain with the client.',
      'Verify mobile readability across low-bandwidth connections.',
      'Ensure no fabricated metrics or fake guarantees appear in proposals.',
      'Ask how students, families, or non-technical staff will use the final tool.',
    ],
  },
  faqs: [
    {
      question: 'What makes software houses in Lahore distinct from freelance setups?',
      answer: 'Established software houses in Lahore provide multi-role teams covering planning, coding, testing, and long-term maintenance under one registered roof.',
    },
    {
      question: 'How does RankHive work with small local businesses?',
      answer: 'RankHive helps local teams organize site structure, technical health, and clear guides so nearby customers can locate accurate information easily.',
    },
    {
      question: 'Why do Lahore tech firms cluster near universities?',
      answer: 'Locations near UMT, PU, and ITU make it easier for IT companies in Lahore to mentor interns and recruit computer science graduates.',
    },
    {
      question: 'What types of projects suit boutique Lahore software teams?',
      answer: 'Boutique firms handle SME websites, booking portals, custom ERP modules, mobile apps, and focused local search improvements effectively.',
    },
    {
      question: 'How can students prepare before applying to Lahore software houses?',
      answer: 'Students should build two clean portfolio projects, practice version control, and write clear README notes explaining how each tool works.',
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
            Why <span className="gold-text">Software Houses in Lahore</span> Matter Today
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
