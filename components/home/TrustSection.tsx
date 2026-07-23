'use client';

import { Users, Award, Globe, ThumbsUp } from 'lucide-react';

const trustedBy = [
  'Restaurant Chain', 'Law Firm', 'Real Estate Agency', 'Medical Clinic', 'Retail Store',
  'IT Company', 'Dental Practice', 'Travel Agency',
];

const trustStats = [
  { icon: Users, value: '200+', label: 'Happy Clients Across Lahore', color: 'text-blue-400' },
  { icon: Award, value: '#1', label: 'Rated SEO Agency in Lahore', color: 'text-gold' },
  { icon: Globe, value: '50+', label: 'Google Maps Top-3 Rankings', color: 'text-green-400' },
  { icon: ThumbsUp, value: '98%', label: 'Client Satisfaction Rate', color: 'text-purple-400' },
];

export default function TrustSection() {
  return (
    <section className="section-padding border-y border-white/5 bg-[#0D0D0D]">
      <div className="container-max">
        {/* Trust stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {trustStats.map((stat) => (
            <div
              key={stat.label}
              className="glass-card p-6 text-center hover:border-gold/20 transition-all duration-300 hover:-translate-y-1"
            >
              <div className={`inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-white/5 mb-4 ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div className="text-3xl font-bold font-display text-white mb-1">{stat.value}</div>
              <div className="text-muted text-sm">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Client industries */}
        <div className="text-center">
          <p className="text-muted text-sm uppercase tracking-widest mb-8">Trusted by businesses across all industries in Lahore</p>
          <div className="flex flex-wrap justify-center gap-3">
            {trustedBy.map((industry) => (
              <span
                key={industry}
                className="px-5 py-2.5 bg-white/5 border border-white/10 rounded-full text-sm text-muted hover:text-white hover:border-gold/30 transition-all duration-200"
              >
                {industry}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
