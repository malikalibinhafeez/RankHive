import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const serviceLinks = [
  { title: 'Local SEO Services', href: '/services/local-seo-services-lahore' },
  { title: 'Google Business Profile', href: '/services/google-business-profile-optimization' },
  { title: 'Google Maps Visibility', href: '/services/google-maps-ranking' },
  { title: 'Citation Consistency', href: '/services/citation-building' },
  { title: 'Website SEO Audits', href: '/services/seo-audit' },
  { title: 'Technical SEO', href: '/services/technical-seo' },
  { title: 'Keyword Research', href: '/services/keyword-research' },
  { title: 'On-Page Optimization', href: '/services/on-page-seo' },
  { title: 'Content Optimization', href: '/services/content-optimization' },
];

export default function ServicesSection() {
  return (
    <section id="services" className="section-padding">
      <div className="container-max max-w-5xl space-y-6">
        <div>
          <h2 className="heading-md text-white mb-4">
            How <span className="gold-text">IT Companies in Lahore</span> Structure Services
          </h2>
          <p className="text-muted leading-relaxed">
            Most software companies in Lahore divide work into technical audits, web structure, local directory setup, and content clarity. Whether a neighborhood service needs accurate map listings or a growing company needs faster pages, clear service tracks keep delivery organized.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {serviceLinks.map((service) => (
            <Link
              key={service.href}
              href={service.href}
              className="glass-card p-5 flex items-center justify-between hover:border-gold/40 transition-all group"
            >
              <h3 className="text-sm font-semibold text-white group-hover:text-gold transition-colors">
                {service.title}
              </h3>
              <ArrowRight className="w-4 h-4 text-gold shrink-0" />
            </Link>
          ))}
        </div>

        <div>
          <Link href="/services" className="btn-secondary inline-flex text-sm px-6 py-3">
            Explore All Service Guides <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
