'use client';

import Link from 'next/link';
import { Check, ArrowRight, X } from 'lucide-react';
import { cn } from '@/lib/utils';

const plans = [
  {
    name: 'Starter SEO',
    description: 'Perfect for small local businesses starting their SEO journey in Lahore.',
    price: 'PKR 45,000',
    duration: '/month',
    isPopular: false,
    features: [
      { name: 'Google Business Profile Setup', included: true },
      { name: 'Basic Keyword Research (10 Keywords)', included: true },
      { name: 'On-Page SEO (Up to 5 Pages)', included: true },
      { name: 'Citation Building (20 Directories)', included: true },
      { name: 'Monthly Performance Report', included: true },
      { name: 'Technical SEO Fixes', included: false },
      { name: 'Content Creation (Blog Posts)', included: false },
      { name: 'Link Building Strategy', included: false },
    ],
  },
  {
    name: 'Growth SEO',
    description: 'Comprehensive SEO strategy to dominate local search and Google Maps.',
    price: 'PKR 85,000',
    duration: '/month',
    isPopular: true,
    features: [
      { name: 'Advanced GBP Optimization', included: true },
      { name: 'Comprehensive Keyword Mapping (30 Keywords)', included: true },
      { name: 'Full On-Page SEO (Up to 15 Pages)', included: true },
      { name: 'Citation Building & Cleanup (50 Directories)', included: true },
      { name: 'Technical SEO Audit & Fixes', included: true },
      { name: 'Content Creation (2 Blog Posts/mo)', included: true },
      { name: 'Local Link Building (3 High-Auth/mo)', included: true },
      { name: 'Detailed Monthly ROI Reporting', included: true },
    ],
  },
  {
    name: 'Enterprise Local',
    description: 'Aggressive SEO for multi-location businesses or highly competitive niches.',
    price: 'Custom',
    duration: '',
    isPopular: false,
    features: [
      { name: 'Multi-Location GBP Management', included: true },
      { name: 'Unlimited Keyword Targeting', included: true },
      { name: 'Full Site On-Page Optimization', included: true },
      { name: 'Aggressive Citation Strategy', included: true },
      { name: 'Advanced Technical SEO & Schema', included: true },
      { name: 'Content Marketing (4 Blog Posts/mo)', included: true },
      { name: 'Premium Link Building (Custom)', included: true },
      { name: 'Dedicated Account Manager & Strategy Sessions', included: true },
    ],
  },
];

export default function PricingPreview() {
  return (
    <section id="pricing" className="section-padding bg-[#0D0D0D]">
      <div className="container-max">
        <div className="text-center mb-16">
          <span className="section-label mb-6 inline-flex">Pricing Plans</span>
          <h2 className="heading-lg text-white mb-4">
            Transparent Pricing for{' '}
            <span className="gold-text">Measurable Results</span>
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            No hidden fees. No long-term lock-in contracts. Just clear, value-driven SEO packages designed to deliver maximum ROI for your Lahore business.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={cn(
                'glass-card relative flex flex-col p-8 transition-all duration-300',
                plan.isPopular
                  ? 'border-gold shadow-gold-lg scale-105 z-10'
                  : 'border-white/10 hover:border-white/30'
              )}
            >
              {plan.isPopular && (
                <div className="absolute -top-4 left-0 right-0 flex justify-center">
                  <span className="bg-gold text-black text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="mb-8">
                <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                <p className="text-muted text-sm min-h-[40px]">{plan.description}</p>
              </div>

              <div className="mb-8 pb-8 border-b border-white/10">
                <div className="flex items-end gap-1">
                  <span className="text-4xl font-bold font-display text-gold">{plan.price}</span>
                  <span className="text-muted mb-1">{plan.duration}</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8 flex-grow">
                {plan.features.map((feature) => (
                  <li key={feature.name} className="flex items-start gap-3">
                    {feature.included ? (
                      <Check className="w-5 h-5 text-green-400 shrink-0 mt-0.5" />
                    ) : (
                      <X className="w-5 h-5 text-white/20 shrink-0 mt-0.5" />
                    )}
                    <span className={cn('text-sm', feature.included ? 'text-white' : 'text-muted')}>
                      {feature.name}
                    </span>
                  </li>
                ))}
              </ul>

              <Link
                href="/contact"
                className={cn(
                  'w-full justify-center',
                  plan.isPopular ? 'btn-primary' : 'btn-secondary'
                )}
              >
                Choose {plan.name} <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-muted">
            Need a custom package? <Link href="/contact" className="text-gold hover:underline">Let's talk about your specific needs.</Link>
          </p>
        </div>
      </div>
    </section>
  );
}
