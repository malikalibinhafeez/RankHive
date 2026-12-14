import { createPageMetadata } from '@/lib/metadata';
import { breadcrumbSchema, faqSchema } from '@/lib/schema';
import { siteConfig } from '@/lib/metadata';
import Breadcrumb from '@/components/layout/Breadcrumb';
import ContactForm from '@/components/contact/ContactForm';
import StructuredGuide, { type StructuredGuideProps } from '@/components/seo/StructuredGuide';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export const metadata = createPageMetadata(
  'Contact RankHive | Affordable SEO Services in Lahore & Worldwide',
  'Talk to RankHive about affordable SEO services, website design or content writing. Based in Lahore, working with clients in Pakistan and worldwide. Open 24 hours, 7 days a week.',
  '/contact',
  ['contact rankhive', 'affordable seo services in lahore', 'seo consultation lahore', 'free seo audit']
);

const contactGuide: StructuredGuideProps = {
  introH2: "Let's Talk About Your Growth",
  introParagraph:
    'RankHive is a Lahore-based SEO team helping businesses in Pakistan and around the world get found on Google — without agency-sized prices. SEO is our main service, and we also offer website design and content writing for businesses that need the full package.',
  introH3: 'What happens when you message RankHive',
  introSecondParagraph:
    'Tell us a little about your website and what you want to achieve, and we will reply with honest next steps. Not sure where to start? Ask for a free SEO audit and we will show you exactly what is holding your site back. There is no sales pressure and no long-term contract required for an initial conversation.',
  shortAnswer:
    'To get a useful reply, include your website address, the service you are interested in (SEO, website design, or content writing), and your city or country plus the customers you want to reach. We are open 24 hours, 7 days a week, so message us any time.',
  inThisGuide: [
    "Let's Talk About Your Growth",
    'What to Include in Your Message',
    'Comparing Contact Channels',
    'Everyday Example: Writing a Clear Project Brief',
    'Checklist Before You Send',
    'Frequently Asked Questions',
  ],
  sections: [
    {
      id: 'first-call',
      h2: 'What to Include in Your Message',
      answer:
        'We can respond faster and more accurately when your first message explains your website, your goal, and the customers you want to reach. A few clear details prevent back-and-forth emails and help you compare any proposal fairly.',
      details: [
        {
          h3: 'Not sure which service you need?',
          body: 'Most businesses start with SEO, our main service. If your website itself needs work, we also offer website design and content writing, so rankings, design and content can be handled by one team.',
          links: [
            { label: 'Browse all services', href: '/services' },
            { label: 'Local SEO services in Lahore', href: '/services/local-seo-services-lahore' },
          ],
        },
        {
          h3: 'Respecting privacy and clean communication',
          body: 'Only share sensitive credentials after a scope is agreed in writing. An initial review of your public pages needs only your website link and basic contact details, as explained on our privacy page.',
          links: [{ label: 'Read Privacy Policy', href: '/privacy-policy' }],
        },
      ],
    },
  ],
  table: {
    h2: 'Comparing Contact Channels',
    answer:
      'Different questions suit different channels. Choosing the right format keeps your enquiry organized and documented.',
    headers: ['Channel', 'Best For', 'What to Include'],
    rows: [
      ['Contact Form', 'Free SEO audits and scoped requests', 'Site URL, goal, and main challenge'],
      ['Phone Call', 'Quick questions about services or timing', 'Business name and your city or country'],
      ['Email', 'Sending documents or requirement lists', 'Short bullet list and contact number'],
    ],
  },
  story: {
    h2: 'Everyday Example: Writing a Clear Project Brief',
    answer:
      'A short real-world example shows how five minutes of preparation leads to a much better first conversation.',
    h3: 'From vague request to actionable plan',
    story:
      'Sana runs an online bookstore serving families across Lahore and originally planned to ask for "better SEO." Before messaging RankHive, she listed three specific needs: faster mobile checkout, cleaner book category pages, and accurate pickup directions. That simple brief turned her first call into a clear, step-by-step plan.',
  },
  checklist: {
    h2: 'Checklist Before You Send',
    answer:
      'Use this short checklist before sending your enquiry so you get a transparent, useful reply.',
    h3: 'What to include in your message',
    items: [
      'Your website address, if you have one.',
      'The service you are interested in: SEO, website design, or content writing.',
      'Your city or country, and the customers you want to reach.',
      'Your main goal in two plain sentences.',
      'Keep hosting and domain passwords private until work formally begins.',
    ],
  },
  faqs: [
    {
      question: 'How do I get a free SEO audit?',
      answer: 'Send your website address through the contact form or email and ask for a free SEO audit. We will review your site and show you what is holding it back, with honest next steps.',
    },
    {
      question: 'Do you work with clients outside Lahore and Pakistan?',
      answer: 'Yes. RankHive is based in Lahore and works with clients across Pakistan and worldwide, with affordable pricing and no long-term contracts.',
    },
    {
      question: 'What are your working hours?',
      answer: 'We are open 24 hours, 7 days a week. Message us any time and we will reply as soon as we can.',
    },
    {
      question: 'Why should I avoid sending passwords in a first contact form?',
      answer: 'Initial reviews only require public links; private logins should wait until scope, privacy terms, and access permissions are agreed upon.',
    },
    {
      question: 'What happens after I submit an inquiry form?',
      answer: 'We review your public site and respond by email or phone to discuss practical options with no obligation.',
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
            Let's Talk About <span className="gold-text">Your Growth</span>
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
                      Open 24 hours, 7 days a week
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
