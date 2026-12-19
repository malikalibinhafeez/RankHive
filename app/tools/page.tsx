import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { createPageMetadata } from '@/lib/metadata';
import { breadcrumbSchema, faqSchema } from '@/lib/schema';
import Breadcrumb from '@/components/layout/Breadcrumb';
import FinalCTA from '@/components/home/FinalCTA';
import { tools } from '@/components/tools/tools-data';

export const metadata = createPageMetadata(
  'Free SEO Tools | Meta Preview, llms.txt & Review Link Generator',
  'Free SEO tools by RankHive: meta title and description preview checker, llms.txt generator and Google review link generator. No sign-up, runs in your browser.',
  '/tools',
  ['free seo tools', 'meta title preview checker', 'llms txt generator', 'google review link generator']
);

const faqs = [
  {
    question: 'Are these SEO tools really free?',
    answer: 'Yes. Every tool on this page is free, with no sign-up and no usage limit. They run entirely in your browser, so nothing you type is sent to a server or stored.',
  },
  {
    question: 'Do I need an account to use the tools?',
    answer: 'No account is needed. Open a tool, enter your details and get your result instantly. If you want a full review of your website, you can request a free SEO audit from RankHive.',
  },
  {
    question: 'Which tool should I start with?',
    answer: 'Start with the meta title and description preview checker to fix how your pages appear in Google. Local businesses should also create a Google review link, and every website owner can add an llms.txt file for AI search tools.',
  },
];

export default function ToolsPage() {
  const breadcrumbs = [{ name: 'Free SEO Tools', href: '/tools' }];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema(breadcrumbs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />
      <section className="pt-32 pb-12 bg-[#0A0A0A] border-b border-white/5">
        <div className="container-max max-w-5xl">
          <div className="mb-6"><Breadcrumb items={breadcrumbs} /></div>
          <h1 className="heading-lg text-white mb-4">Free SEO Tools</h1>
          <p className="text-muted leading-relaxed max-w-3xl">
            Small, fast tools we use in our own SEO work at RankHive — free for everyone, no sign-up.
            Everything runs in your browser, so your data never leaves your device.
          </p>
        </div>
      </section>
      <section className="section-padding bg-[#0D0D0D]">
        <div className="container-max max-w-5xl">
          <div className="grid md:grid-cols-3 gap-6">
            {tools.map((t) => (
              <Link
                key={t.slug}
                href={`/tools/${t.slug}`}
                className="block rounded-2xl border border-white/10 bg-white/5 p-6 hover:border-gold/40 transition-colors"
              >
                <h2 className="text-xl font-bold text-white mb-2">{t.name}</h2>
                <p className="text-muted text-sm leading-relaxed mb-4">{t.short}</p>
                <span className="text-gold text-sm font-semibold inline-flex items-center gap-2">
                  Use free tool <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            ))}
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
            <Link href="/contact" className="btn-primary text-sm px-6 py-3 mt-10">
              Get Your Free SEO Audit <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
