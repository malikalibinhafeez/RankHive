import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function FinalCTA() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-white/5 bg-[#0A0A0A]">
      <div className="container-max max-w-4xl">
        <div className="glass-card p-8 md:p-10 text-center border-gold/20 space-y-4">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-white">
            Discuss Your Next Digital Project
          </h2>
          <p className="text-muted text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            Whether you run a neighborhood shop, study computer science, or manage a growing company, practical planning saves time and budget. Reach out to review website structure, search clarity, and technical next steps.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact" className="btn-primary text-sm px-6 py-3">
              Contact Our Team <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/blog" className="btn-secondary text-sm px-6 py-3">
              Read Lahore Guides
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
