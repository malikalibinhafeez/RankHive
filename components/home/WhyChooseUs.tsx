import Link from 'next/link';

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="section-padding">
      <div className="container-max max-w-5xl space-y-8">
        <div>
          <h2 className="heading-md text-white mb-4">
            Core Services from <span className="gold-text">Software Houses in Lahore</span>
          </h2>
          <p className="text-muted leading-relaxed">
            Software houses in Lahore span custom web engineering, mobile applications, AI integration, cloud maintenance, and technical SEO. Many organizations pair product development with local search setup so shops, clinics, and commercial brands operate efficiently and remain easy to find online.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="glass-card p-6 space-y-2">
            <h3 className="text-lg font-semibold text-white">AI workflows and SME software</h3>
            <p className="text-muted text-sm leading-relaxed">
              Local firms commonly build Python, Next.js, and Flutter applications alongside billing and ERP tools for Pakistani businesses. Teams also rely on{' '}
              <a
                href="https://pseb.org.pk/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold hover:underline"
              >
                Pakistan Software Export Board (PSEB)
              </a>{' '}
              registration and{' '}
              <Link href="/services/technical-seo" className="text-gold hover:underline">
                technical SEO services
              </Link>{' '}
              to keep platforms fast and compliant.
            </p>
          </div>

          <div className="glass-card p-6 space-y-2">
            <h3 className="text-lg font-semibold text-white">Internships and campus talent</h3>
            <p className="text-muted text-sm leading-relaxed">
              Fresh graduates regularly search for software houses in Lahore offering paid internships, QA mentorship, and hybrid roles. Provincial programs led by the{' '}
              <a
                href="https://pitb.gov.pk/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold hover:underline"
              >
                Punjab Information Technology Board (PITB)
              </a>{' '}
              help connect university talent with{' '}
              <Link href="/about" className="text-gold hover:underline">
                local tech teams
              </Link>.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
