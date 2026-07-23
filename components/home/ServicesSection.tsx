'use client';

import Link from 'next/link';
import { MapPin, Building2, Map, Link as LinkIcon, Search, Settings, Target, FileText, PenTool, ArrowRight } from 'lucide-react';

const services = [
  {
    icon: MapPin,
    title: 'Local SEO Services in Lahore',
    description: 'Dominate local search results and attract more customers from Lahore with our proven local SEO strategies.',
    href: '/services/local-seo-services-lahore',
    tag: 'Most Popular',
  },
  {
    icon: Building2,
    title: 'Google Business Profile Optimization',
    description: 'Maximize your visibility in Google Maps and the local 3-pack with expert GBP optimization.',
    href: '/services/google-business-profile-optimization',
    tag: null,
  },
  {
    icon: Map,
    title: 'Google Maps Ranking',
    description: 'Achieve top rankings in Google Maps and capture high-intent local searches in Lahore.',
    href: '/services/google-maps-ranking',
    tag: null,
  },
  {
    icon: LinkIcon,
    title: 'Citation Building',
    description: 'Build a powerful citation network across 100+ directories for maximum local SEO authority.',
    href: '/services/citation-building',
    tag: null,
  },
  {
    icon: Search,
    title: 'SEO Audit',
    description: 'Comprehensive 200+ factor audit with a prioritized action plan to fix your ranking issues.',
    href: '/services/seo-audit',
    tag: null,
  },
  {
    icon: Settings,
    title: 'Technical SEO',
    description: 'Fix your technical foundation — Core Web Vitals, crawlability, schema markup, and page speed.',
    href: '/services/technical-seo',
    tag: null,
  },
  {
    icon: Target,
    title: 'Keyword Research',
    description: 'Find the exact keywords your Lahore customers use to discover businesses like yours.',
    href: '/services/keyword-research',
    tag: null,
  },
  {
    icon: FileText,
    title: 'On-Page SEO',
    description: 'Optimize every element of your website pages for maximum keyword relevance and clicks.',
    href: '/services/on-page-seo',
    tag: null,
  },
  {
    icon: PenTool,
    title: 'Content Optimization',
    description: 'Transform your existing content into high-ranking, high-converting pages that drive revenue.',
    href: '/services/content-optimization',
    tag: null,
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="section-padding">
      <div className="container-max">
        <div className="text-center mb-16">
          <span className="section-label mb-6 inline-flex">Our Services</span>
          <h2 className="heading-lg text-white mb-4">
            Comprehensive <span className="gold-text">Local SEO Services</span>
            <br />in Lahore
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            Everything your Lahore business needs to dominate local search — from Google Maps ranking
            to technical SEO and content optimization. All under one roof.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {services.map((service) => (
            <Link
              key={service.href}
              href={service.href}
              className="service-card group relative"
            >
              {service.tag && (
                <div className="absolute -top-3 left-6">
                  <span className="px-3 py-1 bg-gold text-black text-xs font-bold rounded-full">
                    {service.tag}
                  </span>
                </div>
              )}
              <div className="w-12 h-12 rounded-2xl bg-gold/10 border border-gold/20 flex items-center justify-center mb-5 group-hover:bg-gold/20 transition-colors duration-300">
                <service.icon className="w-6 h-6 text-gold" />
              </div>
              <h3 className="text-white font-bold text-lg mb-3 group-hover:text-gold transition-colors duration-300">
                {service.title}
              </h3>
              <p className="text-muted text-sm leading-relaxed mb-4">{service.description}</p>
              <div className="flex items-center gap-2 text-gold text-sm font-medium opacity-0 group-hover:opacity-100 translate-x-0 group-hover:translate-x-1 transition-all duration-300">
                Learn More <ArrowRight className="w-4 h-4" />
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center">
          <Link href="/services" className="btn-secondary inline-flex">
            View All Services <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
