const checklistItems = [
  'Verify active registration with PSEB or official corporate records.',
  'Ask which engineers or SEO specialists handle day-to-day work.',
  'Request a written scope covering milestones, source code ownership, and support.',
  'Test page speed and mobile clarity on the agency website itself.',
  'Avoid teams promising guaranteed top rankings or instant search results.',
  'Confirm support hours, handover documentation, and cancellation terms upfront.',
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="section-padding">
      <div className="container-max max-w-5xl space-y-6">
        <div>
          <h2 className="heading-md text-white mb-4">
            Evaluation Guide for <span className="gold-text">Software Houses in Lahore</span>
          </h2>
          <p className="text-muted leading-relaxed">
            Before hiring a vendor or applying for an internship, check verifiable details rather than marketing slogans. Use this printable-style checklist to review Lahore software houses fairly across technical quality, documentation, and everyday reliability.
          </p>
        </div>

        <div className="glass-card p-6 border-gold/20 space-y-4">
          <h3 className="text-lg font-semibold text-white">Printable checklist for software houses in lahore</h3>
          <ul className="space-y-2.5">
            {checklistItems.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-muted">
                <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 rounded border border-gold/50 bg-gold/10" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
