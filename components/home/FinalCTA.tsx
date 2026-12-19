import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function FinalCTA() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-white/5 bg-[#0A0A0A]">
      <div className="container-max max-w-4xl">
        <div className="glass-card p-8 md:p-10 text-center border-gold/20 space-y-4">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-white">
            Next Steps: Get Your Free SEO Audit
          </h2>
          <p className="text-muted text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            If you need an SEO agency in Lahore that explains things clearly and charges fairly, start here. Tell us about your business and we will show you where you stand on Google. The audit is free, the advice is honest, and the next step is yours to choose.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact" className="btn-primary text-sm px-6 py-3">
              Contact RankHive today <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/services" className="btn-secondary text-sm px-6 py-3">
              View Our Services
            </Link>
          </div>
          <p className="text-muted text-sm">
            Or call <a href="tel:+923260222584" className="text-gold hover:underline">+92 326 0222584</a>. We are open 24/7.
          </p>
        </div>
      </div>
    </section>
  );
}
