import Link from 'next/link';

const guideItems = [
  { label: 'Core Services from Software Houses in Lahore', href: '#why-us' },
  { label: 'Comparing Major Tech Hubs in Lahore', href: '#process' },
  { label: 'How Teams Structure Web and SEO Services', href: '#services' },
  { label: 'Everyday Example: A Local Bakery Goes Digital', href: '#case-studies' },
  { label: 'Checklist for Choosing Software Houses in Lahore', href: '#testimonials' },
  { label: 'Frequently Asked Questions', href: '#faq' },
];

export default function TrustSection() {
  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 border-y border-white/5 bg-[#0D0D0D]">
      <div className="container-max max-w-5xl">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="glass-card p-6 border-gold/30 bg-gold/5">
            <h3 className="text-lg font-bold text-gold mb-3">Short answer</h3>
            <p className="text-sm text-white/90 leading-relaxed">
              Software houses in Lahore deliver web apps, mobile tools, AI systems, SME ERP software, and search optimization. Reputable teams register with national tech boards, define clear project scopes, and serve startups, students, and established businesses across hubs like Gulberg, Johar Town, and DHA.
            </p>
          </div>

          <div className="glass-card p-6">
            <h3 className="text-lg font-bold text-white mb-3">In this guide</h3>
            <ul className="space-y-2 text-sm text-muted list-disc pl-5">
              {guideItems.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-gold transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
