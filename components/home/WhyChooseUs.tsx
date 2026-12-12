const reasons = [
  {
    title: 'Affordable, honest pricing',
    body: 'Agency-quality SEO at Pakistan prices — ideal for small businesses in Lahore and international clients who want real value without big-agency bills.',
  },
  {
    title: 'Local and global experience',
    body: 'We rank Lahore businesses in local search and Google Maps, and support clients abroad with clear English reporting and flexible communication.',
  },
  {
    title: 'No lock-in contracts',
    body: 'Month-to-month plans with no long-term commitment. We earn your business with results and transparency, not paperwork.',
  },
  {
    title: 'Clear monthly reporting',
    body: 'You always know what we did, what changed in your rankings and traffic, and what we are doing next.',
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="section-padding">
      <div className="container-max max-w-5xl space-y-8">
        <div>
          <h2 className="heading-md text-white mb-4">
            Why Businesses Choose <span className="gold-text">RankHive</span>
          </h2>
          <p className="text-muted leading-relaxed">
            Most businesses do not need a bigger agency — they need the right SEO work, done consistently, at a fair price. That is exactly what our affordable SEO services are built for.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {reasons.map((reason) => (
            <div key={reason.title} className="glass-card p-6 space-y-2">
              <h3 className="text-lg font-semibold text-white">{reason.title}</h3>
              <p className="text-muted text-sm leading-relaxed">{reason.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
