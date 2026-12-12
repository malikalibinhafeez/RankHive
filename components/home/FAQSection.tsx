import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'How much do your SEO services cost?',
    answer: 'Our affordable SEO packages are priced for small businesses in Lahore and Pakistan, and cost far less than US or UK agencies for international clients. Contact us for a free audit and a quote matched to your goals — no long-term contract required.',
    },
  {
    question: 'Do you work with clients outside Pakistan?',
    answer: 'Yes. We serve clients worldwide with the same SEO, website design and content writing services, with clear English reporting and flexible time-zone communication.',
    },
  {
    question: 'How long does SEO take to show results?',
    answer: 'Most businesses see early movement in 4–8 weeks and meaningful growth in 3–6 months, depending on competition and your website\'s starting point. We share progress every month so you can see exactly what is happening.',
    },
  {
    question: 'Do you also design websites and write content?',
    answer: 'Yes — website design and SEO content writing are core services at RankHive, so your site, content and rankings are handled by one team.',
    },
  {
    question: 'What do you need from me to get started?',
    answer: 'Just your website URL and your goals. We start with a free SEO audit and send you a clear plan before you commit to anything.',
    },
];

export default function FAQSection() {
  return (
    <section id="faq" className="section-padding bg-[#0D0D0D]">
      <div className="container-max max-w-4xl">
        <div className="mb-10">
          <h2 className="heading-md text-white mb-3">
            Frequently Asked <span className="gold-text">Questions</span>
          </h2>
          <p className="text-muted text-sm leading-relaxed">
            Answers to common questions about our affordable SEO services, pricing, timelines and working with clients in Lahore and worldwide.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <details
              key={faq.question}
              open={index === 0}
              className="group glass-card overflow-hidden border border-white/10 open:border-gold/30 transition-all duration-300"
            >
              <summary className="list-none cursor-pointer w-full flex items-center justify-between p-5 text-left">
                <h3 className="font-semibold text-base pr-6 text-white group-open:text-gold">
                  {faq.question}
                </h3>
                <ChevronDown className="w-5 h-5 shrink-0 text-muted group-open:text-gold group-open:rotate-180 transition-transform duration-300" />
              </summary>
              <div className="px-5 pb-5 text-muted leading-relaxed text-sm">
                <p>{faq.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
