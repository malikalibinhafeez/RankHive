const steps = [
  {
    step: 'Step 1',
    title: 'Free SEO Audit',
    body: 'We analyze your website, Google Business Profile and competitors to find what is holding your rankings back.',
  },
  {
    step: 'Step 2',
    title: 'Custom Plan',
    body: 'A keyword and action plan matched to your budget and goals — no generic packages, no wasted spend.',
  },
  {
    step: 'Step 3',
    title: 'Optimization',
    body: 'On-page, technical, local SEO and content work, implemented step by step with clear priorities.',
  },
  {
    step: 'Step 4',
    title: 'Reporting & Growth',
    body: 'Monthly reports with rankings, traffic and next steps, so you can see exactly what your investment is doing.',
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
            A simple, transparent process — from your free audit to steady ranking growth.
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
      </div>
    </section>
  );
}
