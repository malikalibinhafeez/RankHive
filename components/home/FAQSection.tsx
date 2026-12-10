import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'What do software houses in Lahore specialize in?',
    answer: 'Software houses in Lahore build web platforms, mobile apps, AI workflows, custom ERP tools, and local search setups for residential and commercial clients.',
  },
  {
    question: 'How do I verify a software house in Lahore before hiring?',
    answer: 'Check official registration through PSEB, review live portfolio links, confirm who writes the code, and ask for a clear written scope before paying a deposit.',
  },
  {
    question: 'Why do students look for internships in Johar Town and Gulberg?',
    answer: 'Both neighborhoods sit near major universities and commercial roads, making daily commutes easier for fresh graduates seeking mentored coding and QA internships.',
  },
  {
    question: 'What should small businesses prepare before contacting a tech team?',
    answer: 'Write down your core goal, key features, target audience, and timeline so developers and SEO specialists can propose a realistic plan.',
  },
  {
    question: 'How does RankHive support local businesses in Lahore?',
    answer: 'RankHive helps local organizations organize technical SEO, site speed, and structured pages so families and buyers can find accurate services online.',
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
            Direct answers to common questions students, families, and local business owners ask when researching software companies in Lahore.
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
