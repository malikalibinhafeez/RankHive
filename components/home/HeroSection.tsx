import Link from 'next/link';
import { ArrowRight, MapPin, Globe, Wallet, ClipboardCheck } from 'lucide-react';
import HeroParticles from './HeroParticles';

const badges = [
  { icon: Wallet, text: 'Affordable Pricing' },
  { icon: MapPin, text: 'Based in Lahore' },
  { icon: Globe, text: 'Serving Clients Worldwide' },
  { icon: ClipboardCheck, text: 'Free SEO Audit' },
];

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-[85vh] flex items-center overflow-hidden"
      style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(244,180,0,0.08) 0%, #0A0A0A 60%)' }}
    >
      <HeroParticles />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 w-full text-center">
        <span className="section-label mb-6 inline-flex">SEO Agency in Lahore · Website Design · Content Writing</span>

        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight mb-6">
          Affordable <span className="gold-text">SEO Services</span> That Bring You Customers
        </h1>

        <p className="text-base sm:text-lg text-muted max-w-3xl mx-auto mb-6 leading-relaxed">
          RankHive is an affordable SEO agency in Lahore helping local and international businesses rank higher on Google — without big-agency prices. Local SEO, Google Business Profile optimization, technical SEO, website design and content writing, all under one roof.
        </p>

        <p className="text-sm sm:text-base text-muted max-w-2xl mx-auto mb-8 leading-relaxed">
          Based in Lahore, Pakistan · Serving clients worldwide · No long-term contracts
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
          <Link href="/contact" id="hero-cta-primary" className="btn-primary text-base px-8 py-4">
            Get Your Free SEO Audit
            <ArrowRight className="w-5 h-5" />
          </Link>
          <Link href="/services" id="hero-cta-secondary" className="btn-secondary text-base px-8 py-4">
            View Our Services
          </Link>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          {badges.map((badge) => (
            <div
              key={badge.text}
              className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full text-xs sm:text-sm text-muted"
            >
              <badge.icon className="w-4 h-4 text-gold" />
              <span>{badge.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
