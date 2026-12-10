import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getServiceBySlug, servicesData } from '@/lib/services-data';
import { createPageMetadata } from '@/lib/metadata';
import { serviceSchema, breadcrumbSchema, faqSchema } from '@/lib/schema';
import Breadcrumb from '@/components/layout/Breadcrumb';
import FinalCTA from '@/components/home/FinalCTA';
import StructuredGuide from '@/components/seo/StructuredGuide';
import { ArrowRight } from 'lucide-react';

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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            serviceSchema({
              name: service.title,
              description: service.description,
              url: `/services/${service.slug}`,
            })
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema(breadcrumbs)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(service.faqs)) }}
      />

      <section className="pt-32 pb-12 bg-[#0A0A0A] border-b border-white/5">
        <div className="container-max max-w-5xl">
          <div className="mb-6">
            <Breadcrumb items={breadcrumbs} />
          </div>
          <h1 className="heading-lg text-white mb-4">{service.title}</h1>
          <div className="pt-2">
            <Link href="/contact" className="btn-primary text-sm px-6 py-3">
              Request Consultation <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section-padding bg-[#0D0D0D]">
        <div className="container-max max-w-5xl">
          <div className="grid lg:grid-cols-12 gap-12">
            <article className="lg:col-span-8">
              <StructuredGuide {...service.guide} />
            </article>

            <div className="lg:col-span-4">
              <div className="sticky top-28 space-y-6">
                <div className="glass-card p-6">
                  <h3 className="text-white font-bold mb-4 text-base">Related Service Guides</h3>
                  <ul className="space-y-2.5">
                    {servicesData
                      .filter((s) => s.slug !== service.slug)
                      .slice(0, 5)
                      .map((s) => (
                        <li key={s.slug}>
                          <Link
                            href={`/services/${s.slug}`}
                            className="text-muted hover:text-gold transition-colors text-sm flex items-center gap-2"
                          >
                            <ArrowRight className="w-3 h-3 shrink-0" />
                            <span>{s.shortTitle}</span>
                          </Link>
                        </li>
                      ))}
                  </ul>
                </div>

                <div className="glass-card p-6 border-gold/30 bg-gold/5 text-center space-y-4">
                  <h3 className="text-lg font-bold text-white">Plan Your Next Step</h3>
                  <Link href="/contact" className="btn-primary w-full justify-center py-3 text-sm">
                    Ask a Question
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
