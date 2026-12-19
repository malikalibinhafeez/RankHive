import { createPageMetadata } from '@/lib/metadata';
import { breadcrumbSchema, faqSchema } from '@/lib/schema';
import { siteConfig } from '@/lib/metadata';
import Breadcrumb from '@/components/layout/Breadcrumb';
import StructuredGuide, { type StructuredGuideProps } from '@/components/seo/StructuredGuide';

export const metadata = createPageMetadata(
  'Privacy Policy | RankHive',
  'How RankHive handles your enquiry details and website analytics data for its SEO, website design and content writing services.',
  '/privacy-policy',
  ['rankhive privacy policy', 'privacy policy']
);

const privacyGuide: StructuredGuideProps = {
  introH2: 'Privacy Policy',
  introParagraph:
    'RankHive provides SEO services, website design and content writing through rankhive.website. This policy explains what information we collect when you visit this site or contact us, how we use it, and the choices you have.',
  introH3: 'Our plain-language commitment to data care',
  introSecondParagraph:
    'We collect only the details you voluntarily share through our contact form or email, such as your name, email address, phone number, and website link. We do not sell your personal information.',
  shortAnswer:
    'RankHive collects the details you send us through our contact form or email, plus basic analytics data about how visitors use this site. We use it to reply to enquiries, provide the services you ask for, and improve this website.',
  inThisGuide: [
    'Privacy Policy',
    'Information We Collect and How We Use It',
    'RideDistance App Privacy',
    'Data Handling Overview Table',
    'Everyday Example: Sharing a Safe Inquiry',
    'Visitor Data Safety Checklist',
    'Frequently Asked Questions',
  ],
  sections: [
    {
      id: 'data-types',
      h2: 'Information We Collect and How We Use It',
      answer:
        'Information we collect: details you send us through our contact form or email (such as your name, email address, phone number and website), and basic analytics data about how visitors use this site. How we use it: to reply to your enquiries, provide the services you ask for, and improve this website. We do not sell your personal information.',
      details: [
        {
          h3: 'Cookies and analytics',
          body: 'This site uses cookies and Google Analytics to understand traffic and improve the website. You can block cookies in your browser settings; the site will still work, though some measurement will be limited.',
          links: [
            { label: 'Terms & Conditions', href: '/terms-and-conditions' },
            { label: 'Contact support', href: '/contact' },
          ],
        },
        {
          h3: 'Sharing and your choices',
          body: 'We only share information with service providers that help us run this site and our services, or where the law requires it. You can ask us to access, correct or delete the personal information we hold about you by contacting us through the details on our contact page.',
          links: [{ label: 'Contact page', href: '/contact' }],
        },
      ],
    },
    {
      id: 'ridedistance-app-privacy',
      h2: 'RideDistance App Privacy',
      answer:
        'RideDistance is a free Android app by RankHive for bike riders in Pakistan.',
      details: [
        {
          h3: 'Accessibility permission',
          body: 'With your permission, RideDistance uses Android Accessibility to read the ride offer screen (fare, pickup distance and ride distance) so it can show total distance and Rs/km in a floating panel. It never taps, accepts, rejects or bids on rides.',
        },
        {
          h3: 'On-device screenshot reading',
          body: 'If the ride distance appears only on the map, one screenshot of the offer is processed on your device only (on-device text recognition) to read that number. Screenshots are never stored, uploaded or shared.',
        },
        {
          h3: 'What we do not collect',
          body: 'Ride addresses, passenger details and your location are not collected, stored or sent to us.',
        },
        {
          h3: 'Anonymous install counting and updates',
          body: 'The app sends an anonymous install and daily-active count (app version only — no name, phone number, device ID or location) to rankhive.website so we can count how many riders use the app. It also checks GitHub for app updates and reads a small configuration file (announcements) from GitHub.',
        },
        {
          h3: 'No account, your control',
          body: 'No account or login is required. You can turn off Accessibility and the overlay at any time in your phone settings, and uninstalling the app removes it completely.',
        },
        {
          h3: 'Questions',
          body: 'Questions: malikalibinhafeez@gmail.com or +92 326 0222584.',
        },
      ],
    },
  ],
  table: {
    h2: 'Information Handling Summary',
    answer:
      'Reviewing what data is collected and how it is used keeps expectations clear. This table summarizes each category handled on this site.',
    headers: ['Data Category', 'Examples', 'Purpose'],
    rows: [
      ['Identity & Contact', 'Name, email, phone number', 'Replying to inquiries and consultations'],
      ['Project Context', 'Public website URL and goals', 'Preparing relevant SEO feedback'],
      ['Analytics', 'Pages visited and basic usage data', 'Improving this website'],
    ],
  },
  story: {
    h2: 'Everyday Example: Sharing a Safe Inquiry',
    answer:
      'Understanding safe data habits helps business owners protect sensitive accounts when contacting any agency for the first time.',
    h3: 'Keeping private logins separate during discovery',
    story:
      'Hamza wanted RankHive to check why his family store site loaded slowly. Instead of emailing his hosting password, he sent only the public link and his contact email. The team reviewed public page performance safely, and private access was shared only after a scope was agreed.',
  },
  checklist: {
    h2: 'Visitor Data Safety Checklist',
    answer:
      'Use this quick reference before submitting personal or business information online.',
    h3: 'Privacy checklist',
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
      answer: 'RankHive collects details you enter in the contact form—such as name, email, phone, and website URL—along with basic analytics data about how visitors use this site.',
    },
    {
      question: 'Does RankHive sell personal information?',
      answer: 'No. We do not sell your personal information, and we only share it with service providers that help us run this site and our services, or where the law requires it.',
    },
    {
      question: 'Does this site use cookies?',
      answer: 'Yes, this site uses cookies and Google Analytics to understand traffic. You can block cookies in your browser settings.',
    },
    {
      question: 'How can I ask to update or delete my submitted details?',
      answer: `Email ${siteConfig.email} or write to our office near ${siteConfig.address.street}, ${siteConfig.address.city}, and we will update or remove your inquiry record.`,
    },
    {
      question: 'What should I read alongside this privacy policy?',
      answer: 'Review our terms and conditions page for clear rules covering website use, service scope, and client responsibilities.',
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
            <span className="gold-text">Privacy Policy</span>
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
