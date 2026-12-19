const paragraphs = [
  'Choose RankHive if you want affordable work, clear reports and direct access to the people doing the work. We are a focused SEO company in Lahore, not a large agency where your account passes between departments.',
  'Our positioning is simple: professional SEO at a price small businesses can sustain. We explain every task in plain words before we start. You approve the plan, and you see the results in a monthly report.',
  'We do not promise guaranteed first positions or fixed timelines. No honest agency can control Google that way. What we promise is steady, measurable work: better pages, a stronger profile, and rankings that improve over time.',
  'Working with an SEO agency in Lahore also means local understanding. We know how customers here search, which areas they mention, and what makes them call one business instead of another. That local knowledge shapes your keywords, your pages and your Google profile.',
  'We are open 24/7, so you can reach us when your business needs answers. Call or message us on +92 326 0222584, any day of the week.',
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="section-padding">
      <div className="container-max max-w-5xl space-y-6">
        <h2 className="heading-md text-white">
          Why Choose <span className="gold-text">RankHive</span> as Your SEO Company in Lahore
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {paragraphs.map((p) => (
            <div key={p.slice(0, 24)} className="glass-card p-6">
              <p className="text-muted text-sm leading-relaxed">{p}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
