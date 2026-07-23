'use client';

import Link from 'next/link';
import { ArrowRight, Phone, ShieldCheck } from 'lucide-react';

export default function FinalCTA() {
  return (
    <section className="relative py-24 overflow-hidden border-t border-white/5">
      {/* Background with glow */}
      <div className="absolute inset-0 bg-[#0A0A0A]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gold/10 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="relative container-max z-10">
        <div className="max-w-4xl mx-auto text-center glass-card p-12 md:p-16 border-gold/20 shadow-gold-lg">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6">
            Stop Losing Customers to Your <span className="gold-text">Competitors</span>
          </h2>
          
          <p className="text-muted text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
            Every day your Lahore business isn't ranking on Google Maps, you're handing revenue to your competitors. Partner with the #1 software house in Lahore and take back your market share.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <Link href="/contact" className="btn-primary w-full sm:w-auto px-10 py-5 text-lg">
              Get Your Free SEO Audit
              <ArrowRight className="w-5 h-5" />
            </Link>
            <a href="tel:+923061878484" className="btn-secondary w-full sm:w-auto px-8 py-5">
              <Phone className="w-5 h-5" />
              Call +92-306-1878484
            </a>
          </div>
          
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-gold" />
              <span>No Long-Term Contracts</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-gold" />
              <span>Exclusivity Guarantee</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-gold" />
              <span>Proven White-Hat Strategies</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
