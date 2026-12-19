import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Breadcrumb from '@/components/layout/Breadcrumb';
import FinalCTA from '@/components/home/FinalCTA';
import { breadcrumbSchema, faqSchema } from '@/lib/schema';
import { tools } from './tools-data';

export interface ToolFaq {
  question: string;
  answer: string;
}

interface Props {
  slug: string;
  name: string;
  h1: string;
  intro: string;
  description: string;
  faqs: ToolFaq[];
  howTo: string[];
  children: React.ReactNode;
}

export default function ToolPageShell({ slug, name, h1, intro, description, faqs, howTo, children }: Props) {
  const breadcrumbs = [
    { name: 'Free SEO Tools', href: '/tools' },
    { name, href: `/tools/${slug}` },
  ];
  const webAppSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name,
    description,
    url: `https://rankhive.website/tools/${slug}`,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Any',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    provider: { '@type': 'Organization', name: 'RankHive', url: 'https://rankhive.website' },
  };
  const others = tools.filter((t) => t.slug !== slug);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema(breadcrumbs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />
      <section className="pt-32 pb-12 bg-[#0A0A0A] border-b border-white/5">
        <div className="container-max max-w-5xl">
          <div className="mb-6"><Breadcrumb items={breadcrumbs} /></div>
          <h1 className="heading-lg text-white mb-4">{h1}</h1>
          <p className="text-muted leading-relaxed max-w-3xl">{intro}</p>
          <p className="text-muted text-sm mt-3">Free tool by RankHive. Everything runs in your browser — nothing you type is sent or stored anywhere.</p>
        </div>
      </section>
      <section className="section-padding bg-[#0D0D0D]">
        <div className="container-max max-w-5xl">
          {children}
          <div className="mt-14 grid md:grid-cols-2 gap-10">
            <div>
              <h2 className="text-2xl font-bold text-white mb-4">How to use this tool</h2>
              <ol className="list-decimal pl-6 space-y-2 text-muted leading-relaxed">
                {howTo.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white mb-4">More free SEO tools</h2>
              <ul className="space-y-3">
                {others.map((t) => (
                  <li key={t.slug}>
                    <Link href={`/tools/${t.slug}`} className="text-gold underline underline-offset-2">{t.name}</Link>
                    <p className="text-muted text-sm mt-1">{t.short}</p>
                  </li>
                ))}
              </ul>
              <Link href="/contact" className="btn-primary text-sm px-6 py-3 mt-6">
                Get Your Free SEO Audit <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
          <div className="mt-14 max-w-4xl">
            <h2 className="text-2xl font-bold text-white mb-6">Frequently Asked Questions</h2>
            <div className="space-y-6">
              {faqs.map((f) => (
                <div key={f.question}>
                  <h3 className="text-lg font-semibold text-white mb-2">{f.question}</h3>
                  <p className="text-muted leading-relaxed">{f.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
