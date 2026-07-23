'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

const faqs = [
  {
    question: 'How long does Local SEO take to show results in Lahore?',
    answer: 'While every business and industry is different, our clients typically see measurable improvements in Google Maps and local search rankings within 60 to 90 days. For highly competitive niches, it may take 4 to 6 months to reach the top 3 positions. We focus on building a sustainable foundation that continues to grow month over month.',
  },
  {
    question: 'Do I really need a Software House in Lahore for SEO?',
    answer: 'Yes. Local SEO requires deep understanding of the local market, competition, and search behavior. A local software house like RankHive understands the nuances of the Lahore market, has existing relationships with local directories for citation building, and can create content that genuinely resonates with a Pakistani audience.',
  },
  {
    question: 'What makes your SEO services different from other agencies?',
    answer: 'Three things: Transparency, exclusivity, and results. We provide detailed monthly reports so you know exactly where your money goes. We only work with one client per industry per location (we won\'t work with your direct competitor). And we focus entirely on metrics that matter: rankings, traffic, leads, and revenue — not just vanity metrics.',
  },
  {
    question: 'Do you guarantee #1 rankings on Google?',
    answer: 'No reputable SEO agency can guarantee a #1 ranking, as Google\'s algorithm is constantly changing and completely out of any agency\'s control. However, we do guarantee that we will execute our proven, white-hat SEO strategy that has consistently delivered top-3 rankings for over 200 businesses in Lahore. Our 98% retention rate speaks for itself.',
  },
  {
    question: 'Are there any long-term contracts?',
    answer: 'No. We believe in earning your business every single month. All our SEO packages are month-to-month. If you aren\'t satisfied with the results or service, you can cancel at any time with 30 days notice. We rely on our results, not legal contracts, to keep our clients.',
  },
  {
    question: 'What is included in the free SEO Audit?',
    answer: 'Our free SEO audit is a comprehensive manual review of your online presence. It covers technical SEO issues on your website, a review of your Google Business Profile, local citation consistency check, backlink analysis, and a look at your top 3 competitors. We deliver this as a customized report with actionable next steps.',
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="section-padding">
      <div className="container-max">
        <div className="text-center mb-16">
          <span className="section-label mb-6 inline-flex">FAQs</span>
          <h2 className="heading-lg text-white mb-4">
            Frequently Asked <span className="gold-text">Questions</span>
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            Everything you need to know about our Local SEO Services and how we help businesses in Lahore grow online.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={index}
                  className={cn(
                    'glass-card overflow-hidden transition-all duration-300',
                    isOpen ? 'border-gold/30 shadow-lg' : 'border-white/10 hover:border-white/20'
                  )}
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                    aria-expanded={isOpen}
                  >
                    <span className={cn('font-semibold pr-8', isOpen ? 'text-gold' : 'text-white')}>
                      {faq.question}
                    </span>
                    <div
                      className={cn(
                        'w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300',
                        isOpen ? 'border-gold bg-gold/10 text-gold rotate-180' : 'border-white/20 text-muted'
                      )}
                    >
                      <ChevronDown className="w-5 h-5" />
                    </div>
                  </button>
                  <div
                    className={cn(
                      'overflow-hidden transition-all duration-300 ease-in-out',
                      isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                    )}
                  >
                    <div className="p-6 pt-0 text-muted leading-relaxed text-sm">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
