'use client';

import Link from 'next/link';
import { TrendingUp, MapPin, Phone, ArrowRight } from 'lucide-react';

const caseStudies = [
  {
    industry: 'Law Firm',
    location: 'Gulberg, Lahore',
    challenge: 'A boutique law firm struggling to compete with established practices, getting zero calls from Google.',
    results: [
      { metric: 'Google Maps Ranking', before: 'Not ranked', after: '#1 for "lawyer in Lahore"' },
      { metric: 'Monthly Organic Calls', before: '3 calls', after: '47 calls' },
      { metric: 'Organic Traffic', before: '120 visits/mo', after: '498 visits/mo' },
      { metric: 'New Client Enquiries', before: '5/month', after: '47/month' },
    ],
    timeline: '4 months',
    service: 'Local SEO + Google Maps Ranking',
    increase: '312%',
    color: 'from-blue-500/10',
  },
  {
    industry: 'Dental Clinic',
    location: 'DHA Phase 5, Lahore',
    challenge: 'A new dental clinic lost in a sea of competitors, needing to build local visibility from scratch.',
    results: [
      { metric: 'Google Maps Ranking', before: 'Page 3', after: '#2 for "dentist in DHA Lahore"' },
      { metric: 'Monthly Appointments', before: '8/month', after: '34/month' },
      { metric: 'Google Reviews', before: '2 reviews', after: '67 reviews (4.9⭐)' },
      { metric: 'Revenue Growth', before: 'Baseline', after: '+425% in 6 months' },
    ],
    timeline: '6 months',
    service: 'Local SEO + GBP Optimization',
    increase: '425%',
    color: 'from-green-500/10',
  },
  {
    industry: 'Restaurant Chain',
    location: 'Model Town, Lahore',
    challenge: 'A popular restaurant invisible on Google Maps despite years in business and hundreds of satisfied customers.',
    results: [
      { metric: 'Google Maps Position', before: '#8 Local Pack', after: '#1 Local Pack' },
      { metric: 'Direction Requests', before: '45/month', after: '280/month' },
      { metric: 'Weekend Reservations', before: '40% full', after: '95% full (waitlist)' },
      { metric: 'Review Rating', before: '3.8 stars', after: '4.7 stars (120 reviews)' },
    ],
    timeline: '3 months',
    service: 'GBP Optimization + Citation Building',
    increase: '522%',
    color: 'from-gold/10',
  },
];

export default function CaseStudySection() {
  return (
    <section id="case-studies" className="section-padding bg-[#0D0D0D]">
      <div className="container-max">
        <div className="text-center mb-16">
          <span className="section-label mb-6 inline-flex">Case Studies</span>
          <h2 className="heading-lg text-white mb-4">
            Real Results for Real{' '}
            <span className="gold-text">Lahore Businesses</span>
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            Don&apos;t just take our word for it. Here are three real case studies showing exactly how we&apos;ve
            helped Lahore businesses dominate their local markets.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {caseStudies.map((study) => (
            <div
              key={study.industry}
              className={`glass-card p-8 border border-white/10 hover:border-gold/30 transition-all duration-300 hover:-translate-y-1 relative overflow-hidden`}
            >
              {/* Background gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${study.color} to-transparent opacity-30`} />

              <div className="relative">
                {/* Header */}
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <div className="text-gold font-bold text-sm uppercase tracking-wider mb-1">{study.industry}</div>
                    <div className="flex items-center gap-1.5 text-muted text-xs">
                      <MapPin className="w-3 h-3" />
                      {study.location}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold font-display text-gold">+{study.increase}</div>
                    <div className="text-muted text-xs">Growth</div>
                  </div>
                </div>

                {/* Challenge */}
                <p className="text-muted text-sm leading-relaxed mb-6 italic">&ldquo;{study.challenge}&rdquo;</p>

                {/* Results */}
                <div className="space-y-3 mb-6">
                  {study.results.map((result) => (
                    <div key={result.metric} className="flex items-center justify-between text-xs border-b border-white/5 pb-2">
                      <span className="text-muted">{result.metric}</span>
                      <div className="text-right">
                        <span className="text-muted line-through opacity-50 mr-2">{result.before}</span>
                        <span className="text-green-400 font-medium">{result.after}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between pt-2">
                  <div className="flex items-center gap-1.5 text-xs text-muted">
                    <TrendingUp className="w-3.5 h-3.5 text-gold" />
                    {study.timeline}
                  </div>
                  <span className="text-xs px-3 py-1 bg-gold/10 border border-gold/20 text-gold rounded-full">
                    {study.service}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <p className="text-muted mb-4">Ready to be our next success story?</p>
          <Link href="/contact" className="btn-primary inline-flex">
            <Phone className="w-4 h-4" />
            Start Your Campaign Today
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
