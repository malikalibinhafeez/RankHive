import Link from 'next/link';

const guideItems = [
  { label: 'Our SEO, Website Design & Content Services', href: '#services' },
  { label: 'Why Businesses Choose RankHive', href: '#why-us' },
  { label: 'How It Works', href: '#process' },
  { label: 'Frequently Asked Questions', href: '#faq' },
];

export default function TrustSection() {
  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 border-y border-white/5 bg-[#0D0D0D]">
      <div className="container-max max-w-5xl">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="glass-card p-6 border-gold/30 bg-gold/5">
            <h3 className="text-lg font-bold text-gold mb-3">What we do</h3>
            <p className="text-sm text-white/90 leading-relaxed">
              RankHive provides affordable SEO services in Lahore and for clients worldwide — local SEO, Google Business Profile optimization, technical SEO, website design and SEO content writing. One team for your rankings, your website and your content, at prices small businesses can actually afford.
            </p>
          </div>

          <div className="glass-card p-6">
            <h3 className="text-lg font-bold text-white mb-3">On this page</h3>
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
