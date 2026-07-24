'use client';

import { Search, Settings, FileText, TrendingUp, BarChart3, Repeat } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: Search,
    title: 'Free SEO Audit',
    description: 'We start with a comprehensive audit of your website, Google Business Profile, and competitor landscape to identify every opportunity and issue.',
    color: 'from-blue-500/20 to-blue-500/5',
    borderColor: 'border-blue-500/30',
  },
  {
    number: '02',
    icon: Settings,
    title: 'Custom Strategy Development',
    description: 'Based on the audit findings, we build a custom Local SEO strategy tailored to your business goals, market, and competitive landscape in Lahore.',
    color: 'from-purple-500/20 to-purple-500/5',
    borderColor: 'border-purple-500/30',
  },
  {
    number: '03',
    icon: FileText,
    title: 'Technical & On-Page Optimization',
    description: 'We fix all technical issues and optimize every on-page element — title tags, content, schema markup, page speed, and internal linking.',
    color: 'from-gold/20 to-gold/5',
    borderColor: 'border-gold/30',
  },
  {
    number: '04',
    icon: TrendingUp,
    title: 'Off-Page Authority Building',
    description: 'We build your online authority through citation building, local link acquisition, Google Business Profile optimization, and review management.',
    color: 'from-green-500/20 to-green-500/5',
    borderColor: 'border-green-500/30',
  },
  {
    number: '05',
    icon: BarChart3,
    title: 'Monthly Reporting & Analysis',
    description: 'Every month you receive a detailed report showing your ranking improvements, traffic growth, lead generation, and clear ROI.',
    color: 'from-orange-500/20 to-orange-500/5',
    borderColor: 'border-orange-500/30',
  },
  {
    number: '06',
    icon: Repeat,
    title: 'Continuous Optimization',
    description: 'SEO is never "done." We continuously monitor, test, and refine your strategy to maintain and improve your rankings as Google evolves.',
    color: 'from-pink-500/20 to-pink-500/5',
    borderColor: 'border-pink-500/30',
  },
];

export default function OurProcess() {
  return (
    <section id="process" className="section-padding bg-[#0D0D0D]">
      <div className="container-max">
        <div className="text-center mb-16">
          <span className="section-label mb-6 inline-flex">Our Process</span>
          <h2 className="heading-lg text-white mb-4">
            How We Rank Your Business on{' '}
            <span className="gold-text">Google</span>
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            A proven, 6-step process that has delivered top Google rankings for 200+ businesses in Lahore.
            Transparent, systematic, and results-driven.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((step, idx) => (
            <div
              key={step.number}
              className={`relative glass-card p-8 border ${step.borderColor} hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group overflow-hidden`}
            >
              {/* Background gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${step.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

              <div className="relative">
                {/* Step number */}
                <div aria-hidden="true" className="absolute top-0 right-0 text-5xl font-bold font-display opacity-20 text-white leading-none select-none">
                  {step.number}
                </div>

                {/* Icon */}
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <step.icon className="w-6 h-6 text-gold" />
                </div>

                <h3 className="text-white font-bold text-lg mb-3">{step.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Connector line visual */}
        <div className="mt-12 text-center">
          <p className="text-muted text-sm">
            This process starts with your{' '}
            <a href="/contact" className="text-gold hover:text-gold-light underline underline-offset-2 transition-colors">
              free SEO audit
            </a>{' '}
            — no commitment required.
          </p>
        </div>
      </div>
    </section>
  );
}
