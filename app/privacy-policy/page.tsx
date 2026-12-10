import { createPageMetadata } from '@/lib/metadata';
import { breadcrumbSchema, faqSchema } from '@/lib/schema';
import { siteConfig } from '@/lib/metadata';
import Breadcrumb from '@/components/layout/Breadcrumb';
import StructuredGuide, { type StructuredGuideProps } from '@/components/seo/StructuredGuide';

export const metadata = createPageMetadata(
  'Privacy Practices of Software Houses in Lahore',
  'Read how RankHive handles inquiry details and understand standard data privacy habits across software houses in Lahore.',
  '/privacy-policy',
  ['software houses in lahore', 'privacy policy Lahore software house']
);

const privacyGuide: StructuredGuideProps = {
  introH2: 'How Software Houses in Lahore Protect Visitor Data',
  introParagraph:
    'Software houses in Lahore handle contact forms, project briefs, and analytics responsibly when clear privacy rules are in place. This policy explains what RankHive collects when visitors browse guides or submit a contact request, and how personal information stays protected for families, students, and businesses.',
  introH3: 'Our plain-language commitment to data care',
  introSecondParagraph:
    'We collect only the details you voluntarily share through our inquiry form or email, such as your name, email address, phone number, and website link. We never sell visitor details or share client briefs with outside marketers.',
  shortAnswer:
    'RankHive collects only basic inquiry and technical browsing data needed to answer messages and keep the site running safely. Just like responsible software houses in Lahore, we limit internal access, avoid selling personal data, and respond promptly to deletion requests.',
  inThisGuide: [
    'How Software Houses in Lahore Protect Visitor Data',
    'Types of Information Collected and Why',
    'Data Handling Overview Table',
    'Everyday Example: Sharing a Safe Inquiry',
    'Privacy Checklist for Software Houses in Lahore',
    'Software Houses in Lahore: Frequently Asked Questions',
  ],
  sections: [
    {
      id: 'data-types',
      h2: 'Types of Information Collected and Why',
      answer:
        'Responsible IT companies in Lahore separate voluntary contact details from standard server analytics. Keeping data collection minimal protects residential users, students, and commercial clients from unnecessary exposure while still letting technical teams reply to legitimate service questions.',
      details: [
        {
          h3: 'Contact details and technical logs',
          body: 'Form submissions pass through encrypted HTTPS connections so names, emails, and project notes stay private in transit. Basic analytics help measure page speed and fix broken links without identifying individual visitors.',
          links: [
            { label: 'Terms & Conditions', href: '/terms-and-conditions' },
            { label: 'Contact support', href: '/contact' },
          ],
        },
        {
          h3: 'External standards and Pakistani digital guidance',
          body: 'Software firms in Pakistan operate within frameworks guided by federal technology bodies such as the Ministry of Information Technology and Telecommunication. Visitors can review public regulatory updates directly on official portals.',
          links: [{ label: 'PSEB official portal', href: 'https://pseb.org.pk/', external: true }],
        },
      ],
    },
  ],
  table: {
    h2: 'Information Handling Summary',
    answer:
      'Reviewing what data is collected and how it is used keeps expectations clear between visitors and Lahore software houses. This table summarizes each category handled on this site.',
    headers: ['Data Category', 'Examples', 'Purpose'],
    rows: [
      ['Identity & Contact', 'Name, email, phone number', 'Replying to inquiries and consultations'],
      ['Project Context', 'Public website URL and goals', 'Preparing relevant technical feedback'],
      ['Technical Metrics', 'Browser type and page load logs', 'Maintaining site security and speed'],
    ],
  },
  story: {
    h2: 'Everyday Example: Sharing a Safe Inquiry',
    answer:
      'Understanding safe data habits helps business owners and students protect sensitive accounts when speaking with software companies in Lahore for the first time.',
    h3: 'Keeping private logins separate during discovery',
    story:
      'Hamza wanted a local software house in Lahore to check why his family store site loaded slowly. Instead of emailing his hosting password, he sent only the public link and his contact email. The team reviewed public page performance safely, and private access was shared only after signing a formal agreement.',
  },
  checklist: {
    h2: 'Visitor Data Safety Checklist',
    answer:
      'Use this quick reference before submitting personal or business information to software houses in Lahore online.',
    h3: 'Privacy checklist for software houses in lahore',
    items: [
      'Verify the website uses HTTPS encryption in the browser bar.',
      'Share only public links during initial consultation requests.',
      'Check that a clear email address exists for data deletion requests.',
      'Keep banking details and admin passwords out of open contact forms.',
    ],
  },
  faqs: [
    {
      question: 'What personal data does RankHive collect from visitors?',
      answer: 'RankHive collects details you enter in the contact form—such as name, email, phone, and website URL—along with basic technical analytics.',
    },
    {
      question: 'How do software houses in Lahore protect submitted project briefs?',
      answer: 'Reputable software houses in Lahore restrict brief access to assigned staff, use encrypted forms, and sign confidentiality terms before deep audits.',
    },
    {
      question: 'Why does this site avoid selling or renting contact lists?',
      answer: 'Respecting visitor privacy builds long-term trust with families, students, and local businesses across Lahore.',
    },
    {
      question: 'How can I ask to update or delete my submitted details?',
      answer: `Email ${siteConfig.email} or write to our office near ${siteConfig.address.street}, ${siteConfig.address.city}, and we will remove your inquiry record.`,
    },
    {
      question: 'What should I read alongside this privacy policy?',
      answer: 'Review our terms and conditions page for clear rules covering website use, scopes, and client responsibilities.',
    },
  ],
};

export default function PrivacyPolicy() {
  const breadcrumbs = [{ name: 'Privacy Policy', href: '/privacy-policy' }];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema(breadcrumbs)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(privacyGuide.faqs)) }}
      />

      <section className="pt-32 pb-12 bg-[#0A0A0A] border-b border-white/5">
        <div className="container-max max-w-4xl">
          <div className="mb-6">
            <Breadcrumb items={breadcrumbs} />
          </div>
          <h1 className="heading-lg text-white mb-4">
            Privacy Practices of <span className="gold-text">Software Houses in Lahore</span>
          </h1>
        </div>
      </section>

      <section className="section-padding bg-[#0D0D0D]">
        <article className="container-max max-w-4xl">
          <StructuredGuide {...privacyGuide} />
        </article>
      </section>
    </>
  );
}
