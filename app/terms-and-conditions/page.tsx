import { createPageMetadata } from '@/lib/metadata';
import { breadcrumbSchema, faqSchema } from '@/lib/schema';
import Breadcrumb from '@/components/layout/Breadcrumb';
import StructuredGuide, { type StructuredGuideProps } from '@/components/seo/StructuredGuide';

export const metadata = createPageMetadata(
  'Terms of Service | RankHive',
  'Terms covering use of rankhive.website and the SEO, website design and content writing services provided by RankHive.',
  '/terms-and-conditions',
  ['rankhive terms of service', 'terms and conditions']
);

const termsGuide: StructuredGuideProps = {
  introH2: 'Terms of Service',
  introParagraph:
    'These terms cover your use of rankhive.website and the SEO, website design and content writing services provided by RankHive. The exact scope, timeline and price of any project are agreed in writing before work begins.',
  introH3: 'Why clear written terms protect both sides',
  introSecondParagraph:
    'Transparent agreements prevent scope surprises, clarify who owns content and accounts, and confirm that no agency can promise fixed search engine rankings because search algorithms remain independent.',
  shortAnswer:
    'Using this site means accepting these terms: written scope and payment terms agreed per project before work starts, accurate information and timely access from clients, and honest expectations around search engines — specific rankings cannot be guaranteed.',
  inThisGuide: [
    'Terms of Service',
    'Client Responsibilities and Honest Search Rules',
    'Summary of Standard Agreement Areas',
    'Everyday Example: Reviewing Milestones Before Launch',
    'Contract Clarity Checklist',
    'Frequently Asked Questions',
  ],
  sections: [
    {
      id: 'responsibilities',
      h2: 'Client Responsibilities and Honest Search Rules',
      answer:
        'You agree to provide accurate information and timely access to your website and accounts where needed for the work. SEO results depend on search engines and competitors, so specific rankings cannot be guaranteed; following official search guidelines protects websites from penalties and keeps improvements steady.',
      details: [
        {
          h3: 'Following official search engine guidelines',
          body: 'We adhere to published quality rules rather than manipulative shortcuts. Anyone comparing SEO providers can verify safe practices directly through Google Search Central.',
          links: [
            { label: 'Google Search Central', href: 'https://developers.google.com/search/docs', external: true },
            { label: 'View Privacy Policy', href: '/privacy-policy' },
          ],
        },
        {
          h3: 'Payment, intellectual property and liability',
          body: 'Payment terms are agreed per project before work starts. Content and designs created for you become yours once payment for that work is complete. We work carefully and professionally, but we are not liable for losses caused by search engine changes, third-party services, or factors outside our control.',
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
      'Summarizing main agreement areas helps first-time buyers understand what belongs in a straightforward agreement.',
    headers: ['Term Area', 'What It Covers', 'Why It Matters'],
    rows: [
      ['Scope & Timeline', 'Written list of work agreed before starting', 'Prevents unexpected add-on costs'],
      ['Search Expectations', 'White-hat methods without rank guarantees', 'Aligns with independent search algorithms'],
      ['Payment & Ownership', 'Per-project payment terms; work is yours once paid', 'Keeps ownership clear for both sides'],
    ],
  },
  story: {
    h2: 'Everyday Example: Reviewing Milestones Before Launch',
    answer:
      'A short example shows why checking written terms early prevents misunderstandings between a growing business and its provider.',
    h3: 'Agreeing on scope and ownership upfront',
    story:
      'Zainab ordered a service site for her tuition center in Gulberg and checked the proposal terms carefully before paying. By confirming the written scope and that her center kept full ownership of the finished work, she worked confidently with RankHive from kickoff to launch.',
  },
  checklist: {
    h2: 'Contract Clarity Checklist',
    answer:
      'Review these points before approving any service agreement.',
    h3: 'Terms checklist',
    items: [
      'Confirm written scope matches the work you requested.',
      'Ensure domain, hosting, and analytics stay registered in your name.',
      'Check payment terms agreed for the project.',
      'Reject any contract claiming guaranteed #1 search positions.',
    ],
  },
  faqs: [
    {
      question: 'Why does RankHive refuse ranking guarantees?',
      answer: 'Search engines update algorithms independently, so we commit to measurable technical and content work rather than guaranteed rank positions.',
    },
    {
      question: 'What happens when a client delays website access or approvals?',
      answer: 'Delivery timelines shift accordingly because technical fixes and content updates depend on timely reviews and authorized access.',
    },
    {
      question: 'How are payment terms structured?',
      answer: 'Payment terms are agreed per project before work starts, as part of the written scope.',
    },
    {
      question: 'Who owns the content and designs created for my project?',
      answer: 'Content and designs created for you become yours once payment for that work is complete.',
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
            <span className="gold-text">Terms of Service</span>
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
