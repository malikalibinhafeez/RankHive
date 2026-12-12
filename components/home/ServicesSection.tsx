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

export default function ServicesSection() {
  return (
    <section id="services" className="section-padding">
      <div className="container-max max-w-5xl space-y-6">
        <div>
          <h2 className="heading-md text-white mb-4">
            SEO Services in <span className="gold-text">Lahore</span> — and for Clients Worldwide
          </h2>
          <p className="text-muted leading-relaxed">
            Whether you run a local business in Lahore or a company abroad, our affordable SEO services are built around one goal: more calls, more visits, more customers from Google.
          </p>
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
            Explore All Services <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
