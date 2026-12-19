import Link from 'next/link';

const guideItems = [
  { label: 'What We Do', href: '#what-we-do' },
  { label: 'Our SEO Services in Lahore', href: '#services' },
  { label: 'Why Choose RankHive', href: '#why-us' },
  { label: 'How It Works', href: '#process' },
  { label: 'Who We Help', href: '#who-we-help' },
  { label: 'Frequently Asked Questions', href: '#faq' },
];

const paragraphs = [
  'We help Lahore businesses show up when nearby customers search on Google. That means stronger rankings, a complete Google Business Profile, and pages that answer what your customers actually ask.',
  'Many good businesses stay invisible online for simple reasons. Their website loads slowly, their service pages say too little, or their Google listing has wrong hours and no recent photos. We find these problems first, then fix them in order of impact.',
  'As an SEO agency in Lahore, our work covers businesses in this city and across Pakistan. Lahore is competitive: a customer searching for a dentist, a salon or a restaurant sees many choices within a few streets.',
  'The businesses shown first are rarely the biggest. They are usually the ones with complete information, recent reviews and pages that match the search closely.',
  'That is good news for small businesses, because these are things you can control. You do not need a large advertising budget to appear in local results.',
  'You need accurate details, useful pages and steady improvements month after month. That is exactly the work we do for our clients. We also work with foreign clients who need clear reporting and honest communication. Wherever you are, you always know what we did, why we did it, and what comes next.',
];

export default function TrustSection() {
  return (
    <section id="what-we-do" className="py-12 px-4 sm:px-6 lg:px-8 border-y border-white/5 bg-[#0D0D0D]">
      <div className="container-max max-w-5xl space-y-6">
        <h2 className="heading-md text-white">What <span className="gold-text">We Do</span></h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-4">
            {paragraphs.map((p) => (
              <p key={p.slice(0, 24)} className="text-muted leading-relaxed">{p}</p>
            ))}
          </div>
          <div className="glass-card p-6 h-fit">
            <h3 className="text-lg font-bold text-white mb-3">On this page</h3>
            <ul className="space-y-2 text-sm text-muted list-disc pl-5">
              {guideItems.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-gold transition-colors">{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
