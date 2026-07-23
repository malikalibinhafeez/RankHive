import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getServiceBySlug, servicesData } from '@/lib/services-data';
import { createPageMetadata } from '@/lib/metadata';
import { serviceSchema, breadcrumbSchema, faqSchema } from '@/lib/schema';
import Breadcrumb from '@/components/layout/Breadcrumb';
import FinalCTA from '@/components/home/FinalCTA';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import Script from 'next/script';

export async function generateStaticParams() {
  return servicesData.map((service) => ({
    slug: service.slug,
  }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const service = getServiceBySlug(params.slug);
  if (!service) return {};

  return createPageMetadata(
    service.metaTitle,
    service.metaDescription,
    `/services/${service.slug}`,
    service.keywords
  );
}

export default function ServicePage({ params }: { params: { slug: string } }) {
  const service = getServiceBySlug(params.slug);

  if (!service) {
    notFound();
  }

  const breadcrumbs = [
    { name: 'Services', href: '/services' },
    { name: service.shortTitle, href: `/services/${service.slug}` },
  ];

  return (
    <>
      <Script
        id="service-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceSchema({
            name: service.title,
            description: service.description,
            url: `/services/${service.slug}`,
          }))
        }}
      />
      <Script
        id="breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema(breadcrumbs)) }}
      />
      <Script
        id="faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(service.faqs)) }}
      />

      {/* Hero */}
      <section className="pt-32 pb-20 bg-[#0A0A0A] border-b border-white/5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gold/5 blur-[120px] pointer-events-none" />
        <div className="container-max relative z-10">
          <div className="mb-8">
            <Breadcrumb items={breadcrumbs} />
          </div>
          <div className="max-w-3xl">
            <h1 className="heading-xl text-white mb-6">
              {service.title.split(' ').map((word, i) => (
                <span key={i} className={i === service.title.split(' ').length - 1 || i === service.title.split(' ').length - 2 ? 'gold-text' : ''}>
                  {word}{' '}
                </span>
              ))}
            </h1>
            <p className="text-xl text-muted leading-relaxed mb-8">
              {service.description}
            </p>
            <Link href="/contact" className="btn-primary">
              Get Started <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-padding bg-[#0D0D0D]">
        <div className="container-max">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-24">
            
            {/* Left Content */}
            <div className="lg:col-span-8">
              <div className="prose-dark max-w-none mb-16">
                <h2 className="text-3xl font-display text-white mb-6">About Our {service.shortTitle} Service</h2>
                <p className="text-lg leading-relaxed whitespace-pre-line">
                  {service.longDescription}
                </p>
              </div>

              {/* Benefits */}
              <div className="mb-16">
                <h3 className="text-2xl font-bold text-white mb-8">Benefits of {service.shortTitle}</h3>
                <div className="grid sm:grid-cols-2 gap-6">
                  {service.benefits.map((benefit, idx) => (
                    <div key={idx} className="glass-card p-6">
                      <div className="flex items-start gap-4">
                        <CheckCircle2 className="w-6 h-6 text-gold shrink-0 mt-1" />
                        <div>
                          <h4 className="text-white font-semibold mb-2">{benefit.title}</h4>
                          <p className="text-muted text-sm leading-relaxed">{benefit.description}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Process */}
              <div className="mb-16">
                <h3 className="text-2xl font-bold text-white mb-8">Our {service.shortTitle} Process</h3>
                <div className="space-y-6">
                  {service.process.map((step) => (
                    <div key={step.step} className="flex gap-6 p-6 glass-card group">
                      <div className="w-12 h-12 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center shrink-0 group-hover:bg-gold/20 transition-colors">
                        <span className="text-gold font-bold">{step.step}</span>
                      </div>
                      <div>
                        <h4 className="text-white font-bold text-lg mb-2">{step.title}</h4>
                        <p className="text-muted text-sm leading-relaxed">{step.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Sidebar */}
            <div className="lg:col-span-4">
              <div className="sticky top-28 space-y-8">
                {/* Related Services */}
                <div className="glass-card p-8">
                  <h4 className="text-white font-bold mb-4">Other Services</h4>
                  <ul className="space-y-3">
                    {servicesData.filter(s => s.slug !== service.slug).slice(0, 5).map((s) => (
                      <li key={s.slug}>
                        <Link href={`/services/${s.slug}`} className="text-muted hover:text-gold transition-colors text-sm flex items-center gap-2">
                          <ArrowRight className="w-3 h-3" />
                          {s.shortTitle}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Audit CTA */}
                <div className="glass-card p-8 border-gold/30 relative overflow-hidden text-center">
                  <div className="absolute inset-0 bg-gold/5" />
                  <div className="relative z-10">
                    <h4 className="text-xl font-bold text-white mb-3">Want to see your ranking potential?</h4>
                    <p className="text-muted text-sm mb-6">Get a free, comprehensive SEO audit for your Lahore business.</p>
                    <Link href="/contact" className="btn-primary w-full justify-center py-3 text-sm">
                      Request Free Audit
                    </Link>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="section-padding bg-[#0A0A0A] border-t border-white/5">
        <div className="container-max max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="heading-md text-white mb-4">Frequently Asked Questions</h2>
            <p className="text-muted">Common questions about our {service.shortTitle} services.</p>
          </div>
          <div className="space-y-4">
            {service.faqs.map((faq, idx) => (
              <div key={idx} className="glass-card p-6">
                <h3 className="text-white font-bold mb-3">{faq.question}</h3>
                <p className="text-muted text-sm leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
