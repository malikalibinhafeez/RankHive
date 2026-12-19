import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const serviceLinks = [
  { title: 'Local SEO Services', description: 'Get found by customers near you when they search in your area.', href: '/services/local-seo-services-lahore' },
  { title: 'Google Business Profile Optimization', description: 'A complete, optimized profile that ranks in the map pack and turns searches into calls.', href: '/services/google-business-profile-optimization' },
  { title: 'Google Maps Ranking', description: 'Improve your visibility on Google Maps with proven local ranking signals.', href: '/services/google-maps-ranking' },
  { title: 'Technical SEO Services', description: 'Speed, structure, indexing and crawlability fixes that help Google rank your site.', href: '/services/technical-seo' },
  { title: 'SEO Audit Services', description: 'A clear, honest audit of what is holding your website back — and how to fix it.', href: '/services/seo-audit' },
  { title: 'On-Page SEO Services', description: 'Titles, headings, internal links and content structure optimized for your keywords.', href: '/services/on-page-seo' },
  { title: 'Keyword Research Services', description: 'The keywords your customers actually search — and that you can realistically rank for.', href: '/services/keyword-research' },
  { title: 'Citation Building Services', description: 'Consistent business listings across directories that strengthen local rankings.', href: '/services/citation-building' },
  { title: 'Website Design in Pakistan', description: 'Fast, mobile-friendly websites designed to convert visitors into customers.', href: '/services/website-design-pakistan' },
  { title: 'Content Writing Services', description: 'SEO blog posts, service pages and website copy that ranks and sells.', href: '/services/content-writing-services' },
];

const serviceDetails = [
  {
    title: 'Search Engine Optimization',
    body: [
      'SEO is our main service, and it starts with your customers, not with tricks. We research the words people in Lahore type into Google when they need what you sell. Then we build your pages around those searches.',
      'On your website, we fix titles, headings, page speed and internal links. We also improve the words on each page so Google understands your services clearly. Outside your website, we earn relevant mentions and links that support your authority.',
      'We follow Google Search Central guidance for every change we make. That keeps your site safe from penalties and focused on long term growth.',
    ],
  },
  {
    title: 'Local SEO and Google Business Profile Optimization',
    body: [
      'Local SEO decides who appears in Google Maps and the local results box. For a clinic, salon, restaurant or shop in Lahore, those positions bring the most ready customers.',
      'Our Google Business Profile optimization Lahore service covers your category, services, hours, photos and description. We make sure your name, address and phone number match everywhere online. We also help you collect and reply to reviews in a professional way.',
      'A complete profile helps customers trust you before they call. It also helps Google match your business to nearby searches. Small details, like correct opening hours, often decide who gets the call.',
    ],
  },
  {
    title: 'Website Design Services',
    body: [
      'Your website is where search traffic becomes enquiries. Our website design services Lahore team builds fast, clean websites that work well on mobile phones. Every page has a clear purpose and a clear next step for the visitor.',
      'We design with search in mind from day one. Page structure, headings and loading speed are planned before the first design is approved. That saves you from rebuilding the site later when you start SEO.',
      'If you already have a website, we can improve it instead of replacing it. Often a faster theme, clearer service pages and better contact options are enough.',
    ],
  },
  {
    title: 'Content Writing Services',
    body: [
      'Good content answers customer questions and supports your rankings at the same time. Our content writing services Pakistan team writes service pages, blog posts and location pages in simple, professional English.',
      'We write for people first. Each piece targets one clear topic, answers the main question early, and links to related pages on your site. We never fill pages with repeated keywords or empty claims.',
      'Content also builds trust before a customer ever speaks to you. A helpful guide shows your knowledge better than any advertisement can.',
    ],
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="section-padding">
      <div className="container-max max-w-5xl space-y-6">
        <div>
          <h2 className="heading-md text-white mb-4">
            Our SEO Services in <span className="gold-text">Lahore</span>
          </h2>
          <p className="text-muted leading-relaxed">
            Our services cover the full path from being found to being chosen. You can start with one service or combine them into a monthly plan. See our full guide to{' '}
            <Link href="/seo-services-lahore" className="text-gold underline underline-offset-4 hover:text-white transition-colors">
              SEO services in Lahore
            </Link>{' '}
            for what is included, what it costs, and how long results take.
          </p>
        </div>


        <div className="grid md:grid-cols-2 gap-6">
          {serviceDetails.map((s) => (
            <div key={s.title} className="glass-card p-6 space-y-3">
              <h3 className="text-lg font-semibold text-white">{s.title}</h3>
              {s.body.map((p) => (
                <p key={p.slice(0, 24)} className="text-muted text-sm leading-relaxed">{p}</p>
              ))}
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {serviceLinks.map((service) => (
            <Link
              key={service.title}
              href={service.href}
              className="glass-card p-5 hover:border-gold/40 transition-all group space-y-2"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-white group-hover:text-gold transition-colors">
                  {service.title}
                </h3>
                <ArrowRight className="w-4 h-4 text-gold shrink-0" />
              </div>
              <p className="text-muted text-sm leading-relaxed">{service.description}</p>
            </Link>
          ))}
        </div>

        <div>
          <Link href="/services" className="btn-secondary inline-flex text-sm px-6 py-3">
            See the full list on our SEO services page <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
