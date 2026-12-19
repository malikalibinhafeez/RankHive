const steps = [
  {
    step: 'Step 1',
    title: 'Free SEO Audit',
    body: 'We check your website, Google Business Profile and current rankings. You get a plain list of problems and opportunities.',
  },
  {
    step: 'Step 2',
    title: 'Plan',
    body: 'We agree on target keywords, priority pages and monthly tasks. Nothing starts without your approval.',
  },
  {
    step: 'Step 3',
    title: 'Optimization',
    body: 'We fix technical issues, improve pages, publish content and strengthen your local profile.',
  },
  {
    step: 'Step 4',
    title: 'Reporting',
    body: 'Each month you receive a clear report of work done, ranking movement and next steps.',
  },
];

export default function OurProcess() {
  return (
    <section id="process" className="section-padding bg-[#0D0D0D]">
      <div className="container-max max-w-5xl space-y-6">
        <div>
          <h2 className="heading-md text-white mb-4">
            How It <span className="gold-text">Works</span>
          </h2>
          <p className="text-muted leading-relaxed">
            Our process has four clear steps, and you stay informed at each one. Most clients start with the free audit and decide after seeing the findings.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {steps.map((item) => (
            <div key={item.step} className="glass-card p-5 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wide text-gold">{item.step}</p>
              <h3 className="text-base font-semibold text-white">{item.title}</h3>
              <p className="text-muted text-sm leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>
        <p className="text-muted leading-relaxed">
          This order matters. Fixing pages before understanding your market wastes money. Our audit first approach means every rupee goes to work that supports your goals.
        </p>
      </div>
    </section>
  );
}
