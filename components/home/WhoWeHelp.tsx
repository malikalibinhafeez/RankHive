const paragraphs = [
  'We help local businesses in Lahore that depend on nearby customers. Clinics, salons, restaurants, real estate offices and service providers all compete for the same local searches. The businesses that win are usually the ones with complete profiles and useful pages.',
  'We also help businesses across Pakistan that sell to a wider market. For them, we focus on service pages, helpful content and authority building. Foreign clients work with us for the same reasons: affordable rates, clear English reporting and reliable delivery.',
  'If you are not sure where you stand, start with the audit. It shows exactly how Google sees your business today.',
  'Many owners ask whether SEO still matters when social media exists. Both have a place, but they do different jobs. Social media reaches people who already follow you. Google reaches people who are searching right now with a need and a location.',
  'Those searchers are usually closer to buying, booking or visiting. A strong presence on Google therefore supports everything else you do, including your social pages, because customers often check your reviews and website before they decide.',
];

export default function WhoWeHelp() {
  return (
    <section id="who-we-help" className="section-padding">
      <div className="container-max max-w-5xl space-y-6">
        <h2 className="heading-md text-white">Who <span className="gold-text">We Help</span></h2>
        <div className="space-y-4">
          {paragraphs.map((p) => (
            <p key={p.slice(0, 24)} className="text-muted leading-relaxed">{p}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
