'use client';

import Link from 'next/link';
import { CheckCircle2, ArrowRight, BarChart3, Clock, Target, Lightbulb, HeartHandshake, LineChart } from 'lucide-react';

const reasons = [
  {
    icon: Target,
    title: 'Local Market Expertise',
    description: 'As a software house in Lahore, we understand the Lahore market deeply — which directories matter, which keywords convert, and how to outrank local competitors.',
  },
  {
    icon: BarChart3,
    title: 'Data-Driven Strategies',
    description: 'Every decision we make is backed by data. From keyword research to link building, our SEO strategies are grounded in real analytics — not guesswork.',
  },
  {
    icon: Clock,
    title: 'Transparent Monthly Reporting',
    description: 'No black box SEO here. You receive detailed monthly reports showing rankings, traffic, leads, and ROI — in plain, easy-to-understand language.',
  },
  {
    icon: Lightbulb,
    title: 'Full-Service Capabilities',
    description: 'As a complete software house in Lahore, we handle everything in-house: SEO, development, content, and design — all under one roof.',
  },
  {
    icon: HeartHandshake,
    title: 'Dedicated Account Manager',
    description: 'You get a dedicated SEO expert as your point of contact — not a revolving door of juniors. Your account manager knows your business inside out.',
  },
  {
    icon: LineChart,
    title: 'Guaranteed Measurable Results',
    description: 'We set clear KPIs and commit to them. If we don\'t deliver measurable improvements in the agreed timeframe, we\'ll work at no additional cost until we do.',
  },
];

const achievements = [
  '200+ Lahore businesses ranked on Google',
  '50+ Google Maps top-3 positions secured',
  'Average 340% organic traffic increase',
  '98% client retention rate over 5 years',
  'Certified Google Business Profile experts',
  'White-hat SEO — zero penalty risk',
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="section-padding">
      <div className="container-max">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <div>
            <span className="section-label mb-6 inline-flex">Why Choose RankHive</span>
            <h2 className="heading-lg text-white mb-6">
              The SEO Agency in Lahore{' '}
              <span className="gold-text">That Actually Delivers</span>
            </h2>
            <p className="text-muted text-lg leading-relaxed mb-8">
              There are many agencies claiming to offer{' '}
              <strong className="text-white">Local SEO Services in Lahore</strong>. What sets RankHive apart
              is a proven track record, deep local expertise, and an obsessive commitment to your measurable growth.
            </p>

            {/* Achievements */}
            <div className="space-y-3 mb-8">
              {achievements.map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-gold shrink-0" />
                  <span className="text-muted text-sm">{item}</span>
                </div>
              ))}
            </div>

            <Link href="/about" className="btn-secondary inline-flex">
              Our Full Story <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Right — Reason Cards */}
          <div className="grid sm:grid-cols-2 gap-4">
            {reasons.map((reason) => (
              <div
                key={reason.title}
                className="glass-card p-6 hover:border-gold/30 hover:shadow-gold hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className="w-11 h-11 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center mb-4 group-hover:bg-gold/20 transition-colors">
                  <reason.icon className="w-5 h-5 text-gold" />
                </div>
                <h3 className="text-white font-semibold text-sm mb-2">{reason.title}</h3>
                <p className="text-muted text-xs leading-relaxed">{reason.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
