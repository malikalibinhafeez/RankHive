import Link from 'next/link';

export default function CaseStudySection() {
  return (
    <section id="case-studies" className="section-padding bg-[#0D0D0D]">
      <div className="container-max max-w-5xl space-y-6">
        <div>
          <h2 className="heading-md text-white mb-4">
            Everyday Example: A <span className="gold-text">Local Bakery</span> Goes Digital
          </h2>
          <p className="text-muted leading-relaxed">
            Seeing how a simple project unfolds makes software planning practical for anyone. This realistic example shows how a family-run shop works with a Lahore software house without unnecessary complexity or bloated budgets.
          </p>
        </div>

        <div className="glass-card p-6 space-y-3">
          <h3 className="text-lg font-semibold text-white">From neighborhood counter to clear pickup orders</h3>
          <p className="text-muted text-sm leading-relaxed">
            Nadia runs a small bakery in Model Town and notices customers often call to check opening hours and cake availability. She contacts a neighborhood team to speed up her mobile pages, verify her map listing, and add a simple order request form. RankHive supports teams with structured search checklists and{' '}
            <Link href="/blog" className="text-gold hover:underline">
              plain-language guides
            </Link>{' '}
            so residential and business visitors get clear answers fast.
          </p>
        </div>
      </div>
    </section>
  );
}
