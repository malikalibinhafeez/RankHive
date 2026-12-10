import { createPageMetadata } from '@/lib/metadata';
import { breadcrumbSchema, faqSchema } from '@/lib/schema';
import { siteConfig } from '@/lib/metadata';
import Breadcrumb from '@/components/layout/Breadcrumb';
import ContactForm from '@/components/contact/ContactForm';
import StructuredGuide, { type StructuredGuideProps } from '@/components/seo/StructuredGuide';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export const metadata = createPageMetadata(
  'How to Contact Software Houses in Lahore (2026)',
  'Reach RankHive in Lahore and learn what project details help software houses in Lahore give clear, realistic answers.',
  '/contact',
  ['software houses in lahore', 'contact Lahore software house', 'Lahore SEO consultation']
);

const contactGuide: StructuredGuideProps = {
  introH2: 'How to Contact Software Houses in Lahore Clearly',
  introParagraph:
    'Reaching out to software houses in Lahore works best when you share a short summary of your website, target audience, and timeline. Whether you represent a family business near UVAS, a startup in Gulberg, or a student seeking guidance, clear notes help teams respond with practical next steps.',
  introH3: 'What to expect when messaging RankHive',
  introSecondParagraph:
    'When you submit the contact form or call during office hours, RankHive reviews your website structure and replies with straightforward feedback. There is no sales pressure or locked contract required for an initial conversation.',
  shortAnswer:
    'To contact software houses in Lahore effectively, prepare your website URL, primary goal, target city or neighborhood, and preferred timeline. Clear inputs allow engineers and search specialists to reply with realistic scopes instead of generic sales templates.',
  inThisGuide: [
    'How to Contact Software Houses in Lahore Clearly',
    'Preparing Useful Details Before Your First Call',
    'Comparing Contact Channels in Lahore',
    'Everyday Example: Writing a Clear Project Brief',
    'Checklist Before Booking a Consultation',
    'Software Houses in Lahore: Frequently Asked Questions',
  ],
  sections: [
    {
      id: 'first-call',
      h2: 'Preparing Useful Details Before Your First Call',
      answer:
        'Lahore software companies respond faster when inquiries explain what is currently broken or missing. Sharing whether you need a mobile-friendly site, local map cleanup, or custom business software prevents back-and-forth emails and helps you compare proposals fairly.',
      details: [
        {
          h3: 'Checking verified business presence and hours',
          body: 'Before visiting any office in person, verify street landmarks, working hours, and registered domains. You can review official business listing advice through Google Business Profile Help or explore our services first.',
          links: [
            { label: 'Google Business Profile Help', href: 'https://support.google.com/business/', external: true },
            { label: 'Browse all services', href: '/services' },
          ],
        },
        {
          h3: 'Respecting privacy and clean communication',
          body: 'Only share sensitive credentials after signing a mutual agreement. Initial reviews of public pages require only your website link and basic contact details, as explained on our privacy page.',
          links: [{ label: 'Read Privacy Policy', href: '/privacy-policy' }],
        },
      ],
    },
  ],
  table: {
    h2: 'Comparing Contact Channels for Lahore Teams',
    answer:
      'Different questions suit different channels when reaching out to IT companies in Lahore. Choosing the right format keeps technical questions organized and documented.',
    headers: ['Channel', 'Best For', 'What to Include'],
    rows: [
      ['Project Form', 'Website audits and scoped requests', 'Site URL, goal, and main challenge'],
      ['Phone Call', 'Quick timing or office landmark questions', 'Business name and preferred slot'],
      ['Email', 'Sending documents or requirement lists', 'Short bullet list and contact number'],
    ],
  },
  story: {
    h2: 'Everyday Example: Writing a Clear Project Brief',
    answer:
      'A short real-world example shows how five minutes of preparation leads to a much better first meeting with a local engineering team.',
    h3: 'From vague request to actionable plan',
    story:
      'Sana runs an online bookstore serving families across Lahore and originally planned to ask for "better SEO." Before messaging a software house in Lahore, she listed three specific needs: faster mobile checkout, cleaner book category pages, and accurate pickup directions. That simple brief turned her first call into a clear, step-by-step plan.',
  },
  checklist: {
    h2: 'Pre-Contact Preparation Checklist',
    answer:
      'Use this short checklist before sending an inquiry to software houses in Lahore so you get transparent, comparable replies.',
    h3: 'Contact checklist for software houses in lahore',
    items: [
      'Write your main objective in two plain sentences.',
      'Include your current website URL or social page link.',
      'Note whether your audience is residential, student, or commercial.',
      'Keep hosting and domain passwords private until work formally begins.',
      'Confirm support hours in Pakistan Standard Time (PKT).',
    ],
  },
  faqs: [
    {
      question: 'What details should I include when contacting software houses in Lahore?',
      answer: 'Share your website URL, core goal, target audience, and any technical problems you have noticed so teams can review your situation accurately.',
    },
    {
      question: 'How can I verify RankHive office details in Lahore?',
      answer: 'Office location near UVAS Hostels in Lahore, phone number, email, and PKT working hours are listed directly on this contact page.',
    },
    {
      question: 'Why should I avoid sending passwords in a first contact form?',
      answer: 'Initial reviews only require public links; private logins should wait until scope, privacy terms, and access permissions are agreed upon.',
    },
    {
      question: 'What happens after I submit an inquiry form?',
      answer: 'A specialist reviews your public site structure and responds by email or phone to discuss practical options with no obligation.',
    },
    {
      question: 'How do students or local startups start a conversation?',
      answer: 'Students and founders can use the form or email with a clear subject line describing their question or project outline.',
    },
  ],
};

export default function ContactPage() {
  const breadcrumbs = [{ name: 'Contact', href: '/contact' }];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema(breadcrumbs)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(contactGuide.faqs)) }}
      />

      <section className="pt-32 pb-12 bg-[#0A0A0A] border-b border-white/5">
        <div className="container-max max-w-5xl">
          <div className="mb-6">
            <Breadcrumb items={breadcrumbs} />
          </div>
          <h1 className="heading-lg text-white mb-4">
            How to Contact <span className="gold-text">Software Houses in Lahore</span>
          </h1>
        </div>
      </section>

      <section className="section-padding bg-[#0D0D0D]">
        <div className="container-max max-w-5xl space-y-16">
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-white">Office Details</h2>
              <div className="space-y-5">
                <div className="flex gap-4">
                  <div className="w-11 h-11 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">Office Address</h3>
                    <p className="text-muted text-sm">
                      {siteConfig.address.street}, {siteConfig.address.city}, {siteConfig.address.province} {siteConfig.address.postal}, {siteConfig.address.country}
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-11 h-11 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">Phone</h3>
                    <p className="text-muted text-sm">
                      <a href={`tel:${siteConfig.phone}`} className="hover:text-gold transition-colors">
                        {siteConfig.phone}
                      </a>
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-11 h-11 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">Email</h3>
                    <p className="text-muted text-sm">
                      <a href={`mailto:${siteConfig.email}`} className="hover:text-gold transition-colors">
                        {siteConfig.email}
                      </a>
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-11 h-11 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">Business Hours</h3>
                    <p className="text-muted text-sm">
                      Monday – Friday: 9:00 AM – 6:00 PM PKT, Saturday: 10:00 AM – 3:00 PM PKT
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <ContactForm />
            </div>
          </div>

          <div className="max-w-4xl">
            <StructuredGuide {...contactGuide} />
          </div>
        </div>
      </section>
    </>
  );
}
