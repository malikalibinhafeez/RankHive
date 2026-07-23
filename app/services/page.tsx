import Link from 'next/link';
import { servicesData } from '@/lib/services-data';
import { createPageMetadata } from '@/lib/metadata';
import { breadcrumbSchema } from '@/lib/schema';
import Breadcrumb from '@/components/layout/Breadcrumb';
import FinalCTA from '@/components/home/FinalCTA';
import { ArrowRight, MapPin, Building2, Map, Link as LinkIcon, Search, Settings, Target, FileText, PenTool } from 'lucide-react';
import Script from 'next/script';

export const metadata = createPageMetadata(
  'Local SEO Services in Lahore | RankHive SEO Agency',
  'Comprehensive SEO services for Lahore businesses. From Google Maps ranking to technical SEO and content optimization. Dominate local search with RankHive.',
  '/services',
  ['SEO Services Lahore', 'Local SEO Services in Lahore', 'SEO Agency Lahore']
);

const iconMap: Record<string, any> = {
  'MapPin': MapPin,
  'Building2': Building2,
  'Map': Map,
  'Link': LinkIcon,
  'Search': Search,
  'Settings': Settings,
  'Target': Target,
  'FileText': FileText,
  'PenTool': PenTool,
};

export default function ServicesIndexPage() {
  const breadcrumbs = [
    { name: 'Services', href: '/services' },
  ];

  return (
    <>
      <Script
        id="breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema(breadcrumbs)) }}
      />

      <section className="pt-32 pb-20 bg-[#0A0A0A] border-b border-white/5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gold/5 blur-[120px] pointer-events-none" />
        <div className="container-max relative z-10">
          <div className="mb-8">
            <Breadcrumb items={breadcrumbs} />
          </div>
          <div className="max-w-3xl">
            <h1 className="heading-xl text-white mb-6">
              Our <span className="gold-text">SEO Services</span>
            </h1>
            <p className="text-xl text-muted leading-relaxed">
              We provide end-to-end local SEO and digital marketing services specifically designed for businesses in Lahore. 
              Our data-driven strategies help you outrank competitors and capture high-intent local customers.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-[#0D0D0D]">
        <div className="container-max">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesData.map((service) => {
              const Icon = iconMap[service.icon] || Target;
              return (
                <Link
                  key={service.id}
                  href={`/services/${service.slug}`}
                  className="glass-card p-8 group hover:border-gold/30 hover:-translate-y-1 transition-all duration-300 relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  <div className="relative">
                    <div className="w-14 h-14 rounded-2xl bg-gold/10 border border-gold/20 flex items-center justify-center mb-6 group-hover:bg-gold/20 transition-colors">
                      <Icon className="w-7 h-7 text-gold" />
                    </div>
                    
                    <h2 className="text-xl font-bold text-white mb-3 group-hover:text-gold transition-colors">
                      {service.title}
                    </h2>
                    
                    <p className="text-muted text-sm leading-relaxed mb-6">
                      {service.description}
                    </p>
                    
                    <div className="flex items-center gap-2 text-gold text-sm font-semibold opacity-80 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300">
                      Learn More <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
