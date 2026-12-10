import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const models = [
  {
    name: 'Fixed-Scope Discovery',
    description: 'Clear one-time audits and roadmap planning for defined website or software goals.',
  },
  {
    name: 'Monthly Technical Retainer',
    description: 'Ongoing technical SEO, speed maintenance, and structured content updates for local teams.',
  },
  {
    name: 'Custom Engineering Support',
    description: 'Tailored collaboration for businesses comparing software houses in Lahore for long-term builds.',
  },
];

export default function PricingPreview() {
  return (
    <section id="pricing" className="section-padding bg-[#0D0D0D]">
      <div className="container-max max-w-5xl space-y-8">
        <div>
          <h2 className="heading-md text-white mb-3">
            Common Engagement <span className="gold-text">Models</span>
          </h2>
          <p className="text-muted text-sm leading-relaxed">
            Software houses in Lahore quote work based on scope, stack complexity, and support hours rather than one fixed template.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {models.map((model) => (
            <div key={model.name} className="glass-card p-6 flex flex-col justify-between space-y-4">
              <div>
                <h3 className="text-lg font-bold text-white mb-2">{model.name}</h3>
                <p className="text-muted text-sm leading-relaxed">{model.description}</p>
              </div>
              <Link href="/contact" className="text-gold text-sm font-semibold inline-flex items-center gap-1 hover:underline">
                Request Scope <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
