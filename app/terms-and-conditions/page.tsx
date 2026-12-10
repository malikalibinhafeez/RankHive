import { createPageMetadata } from '@/lib/metadata';
import { breadcrumbSchema, faqSchema } from '@/lib/schema';
import Breadcrumb from '@/components/layout/Breadcrumb';
import StructuredGuide, { type StructuredGuideProps } from '@/components/seo/StructuredGuide';

export const metadata = createPageMetadata(
  'Service Terms for Software Houses in Lahore (2026)',
  'Review clear website terms, project scope principles, and client responsibilities followed by RankHive and ethical software houses in Lahore.',
  '/terms-and-conditions',
  ['software houses in lahore', 'software service terms Lahore']
);

const termsGuide: StructuredGuideProps = {
  introH2: 'Service Terms Across Software Houses in Lahore',
  introParagraph:
    'Software houses in Lahore work smoothly with clients when project boundaries, content ownership, and payment schedules appear in writing from day one. These terms govern use of the RankHive website and explain standard expectations for businesses, students, and residential visitors seeking technical guidance.',
  introH3: 'Why clear written terms protect both sides',
  introSecondParagraph:
    'Transparent agreements prevent scope surprises, clarify who owns code and domain accounts, and confirm that no agency can promise fixed search engine rankings because search algorithms remain independent.',
  shortAnswer:
    'Using this site means accepting fair informational terms, written scope rules before paid work starts, and honest expectations around search engines. Like accountable software houses in Lahore, RankHive follows white-hat practices without promising guaranteed ranking positions.',
  inThisGuide: [
    'Service Terms Across Software Houses in Lahore',
    'Client Responsibilities and Honest Search Rules',
    'Summary of Standard Agreement Areas',
    'Everyday Example: Reviewing Milestones Before Launch',
    'Checklist for Software Houses in Lahore Agreements',
    'Software Houses in Lahore: Frequently Asked Questions',
  ],
  sections: [
    {
      id: 'responsibilities',
      h2: 'Client Responsibilities and Honest Search Rules',
      answer:
        'Successful builds require timely feedback, accurate business facts, and authorized access to websites or listings. Following official search guidelines protects websites from penalties and keeps long-term improvements steady across competitive Lahore markets.',
      details: [
        {
          h3: 'Following official search engine guidelines',
          body: 'We adhere strictly to published quality rules rather than manipulative shortcuts. Anyone comparing Lahore software companies can verify safe practices directly through Google Search Central.',
          links: [
            { label: 'Google Search Central', href: 'https://developers.google.com/search/docs', external: true },
            { label: 'View Privacy Policy', href: '/privacy-policy' },
          ],
        },
        {
          h3: 'Intellectual property and clean handovers',
          body: 'Written proposals specify deliverables, review cycles, and billing terms before work starts. Visit our services or contact page if you need clarification on any scope detail.',
          links: [
            { label: 'Browse services', href: '/services' },
            { label: 'Contact team', href: '/contact' },
          ],
        },
      ],
    },
  ],
  table: {
    h2: 'Overview of Key Service Terms',
    answer:
      'Summarizing main contract areas helps first-time buyers understand what belongs in a straightforward agreement with IT companies in Lahore.',
    headers: ['Term Area', 'What It Covers', 'Why It Matters'],
    rows: [
      ['Scope & Milestones', 'Written list of pages, fixes, or builds', 'Prevents unexpected add-on costs'],
      ['Search Expectations', 'White-hat methods without rank guarantees', 'Aligns with independent search algorithms'],
      ['Access & Approvals', 'Timely review and authorized logins', 'Keeps delivery schedules realistic'],
    ],
  },
  story: {
    h2: 'Everyday Example: Reviewing Milestones Before Launch',
    answer:
      'A short example shows why checking written terms early prevents misunderstandings between a growing business and a local technical provider.',
    h3: 'Agreeing on domain ownership and updates upfront',
    story:
      'Zainab ordered a service site for her tuition center in Gulberg and checked the proposal terms carefully before paying. By confirming that her center kept full domain ownership and clear monthly cancellation rules, she worked confidently with her Lahore software house from kickoff to launch.',
  },
  checklist: {
    h2: 'Contract Clarity Checklist',
    answer:
      'Review these points before approving any technical agreement with software houses in Lahore.',
    h3: 'Terms checklist for software houses in lahore',
    items: [
      'Confirm written scope matches the features you requested.',
      'Ensure domain, hosting, and analytics stay registered in your name.',
      'Check cancellation notice periods and billing schedules.',
      'Reject any contract claiming guaranteed #1 search positions.',
    ],
  },
  faqs: [
    {
      question: 'Why do reputable software houses in Lahore refuse ranking guarantees?',
      answer: 'Search engines update algorithms independently, so ethical teams commit to measurable technical and content work rather than guaranteed rank positions.',
    },
    {
      question: 'What happens when a client delays website access or approvals?',
      answer: 'Delivery timelines shift accordingly because technical fixes and content updates depend on timely reviews and authorized access.',
    },
    {
      question: 'How are payment terms structured for ongoing work?',
      answer: 'Billing follows the written schedule agreed before kickoff, typically milestone-based for builds or month-to-month for ongoing support.',
    },
    {
      question: 'What does RankHive expect regarding content accuracy?',
      answer: 'Clients provide authentic business details, addresses, and service facts so published pages remain accurate and trustworthy.',
    },
    {
      question: 'How can I ask questions about these terms before starting?',
      answer: 'Reach out through the contact page and we will explain any clause in plain language before any work begins.',
    },
  ],
};

export default function TermsAndConditions() {
  const breadcrumbs = [{ name: 'Terms & Conditions', href: '/terms-and-conditions' }];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema(breadcrumbs)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(termsGuide.faqs)) }}
      />

      <section className="pt-32 pb-12 bg-[#0A0A0A] border-b border-white/5">
        <div className="container-max max-w-4xl">
          <div className="mb-6">
            <Breadcrumb items={breadcrumbs} />
          </div>
          <h1 className="heading-lg text-white mb-4">
            Service Terms for <span className="gold-text">Software Houses in Lahore</span>
          </h1>
        </div>
      </section>

      <section className="section-padding bg-[#0D0D0D]">
        <article className="container-max max-w-4xl">
          <StructuredGuide {...termsGuide} />
        </article>
      </section>
    </>
  );
}
