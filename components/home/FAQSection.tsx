import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'How much do SEO services in Lahore cost?',
    answer: 'Cost depends on your website size, competition and goals, so we quote after the free audit. Our aim is affordable monthly plans that small businesses can sustain. You approve the price before any work starts.',
  },
  {
    question: 'How long does SEO take to show results?',
    answer: 'SEO is gradual, and timelines depend on your starting point and competition. Some local improvements, like profile fixes, can help quickly. Ranking growth usually builds over months of steady work.',
  },
  {
    question: 'Do you guarantee first position on Google?',
    answer: 'No, and you should be careful with any agency that does. Google decides rankings, not agencies. We guarantee honest work, clear reporting and methods that follow Google guidelines.',
  },
  {
    question: 'Can you help if I do not have a website?',
    answer: 'Yes, we can design a fast, mobile friendly website for your business first. We can also set up and optimize your Google Business Profile so local customers can find you. Both can start together.',
  },
  {
    question: 'Do you work with clients outside Lahore?',
    answer: 'Yes, we work with businesses across Pakistan and with foreign clients. Communication and reporting happen online, and we are open 24/7. Your location does not limit the quality of the work.',
  },
  {
    question: 'What do I get in the free SEO audit?',
    answer: 'We review your site, your Google listing and where you rank today. Then we list the problems worth fixing first. There is no obligation to buy anything after the audit.',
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
