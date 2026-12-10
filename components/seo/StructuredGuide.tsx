import Link from 'next/link';

export interface GuideSegment {
  id?: string;
  h2: string;
  answer: string;
  details?: {
    h3: string;
    body: string;
    links?: { label: string; href: string; external?: boolean }[];
  }[];
}

export interface GuideTable {
  h2: string;
  answer: string;
  headers: string[];
  rows: string[][];
}

export interface GuideStory {
  h2: string;
  answer: string;
  h3: string;
  story: string;
}

export interface GuideChecklist {
  h2: string;
  answer: string;
  h3: string;
  items: string[];
}

export interface GuideFAQ {
  question: string;
  answer: string;
}

export interface StructuredGuideProps {
  introH2: string;
  introParagraph: string;
  introH3: string;
  introSecondParagraph: string;
  shortAnswer: string;
  inThisGuide: string[];
  sections: GuideSegment[];
  table: GuideTable;
  story: GuideStory;
  checklist: GuideChecklist;
  faqs: GuideFAQ[];
  faqHeading?: string;
}

function TextWithInlineLinks({
  text,
  links,
}: {
  text: string;
  links?: { label: string; href: string; external?: boolean }[];
}) {
  if (!links || links.length === 0) {
    return <>{text}</>;
  }

  return (
    <>
      {text}{' '}
      <span className="inline-flex flex-wrap gap-x-3 gap-y-1">
        {links.map((link) =>
          link.external ? (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold hover:text-gold-light underline underline-offset-2"
            >
              {link.label}
            </a>
          ) : (
            <Link
              key={link.href}
              href={link.href}
              className="text-gold hover:text-gold-light underline underline-offset-2"
            >
              {link.label}
            </Link>
          )
        )}
      </span>
    </>
  );
}

export default function StructuredGuide({
  introH2,
  introParagraph,
  introH3,
  introSecondParagraph,
  shortAnswer,
  inThisGuide,
  sections,
  table,
  story,
  checklist,
  faqs,
  faqHeading = 'Software Houses in Lahore: Frequently Asked Questions',
}: StructuredGuideProps) {
  return (
    <div className="space-y-10">
      {/* Intro */}
      <div className="space-y-4">
        <h2 className="text-2xl md:text-3xl font-bold text-white">{introH2}</h2>
        <p className="text-muted leading-relaxed">{introParagraph}</p>
        <h3 className="text-xl font-semibold text-white pt-2">{introH3}</h3>
        <p className="text-muted leading-relaxed">{introSecondParagraph}</p>
      </div>

      {/* Short Answer Box & In This Guide */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="glass-card p-6 border-gold/30 bg-gold/5">
          <h3 className="text-lg font-bold text-gold mb-3">Short answer</h3>
          <p className="text-sm text-white/90 leading-relaxed">{shortAnswer}</p>
        </div>
        <div className="glass-card p-6">
          <h3 className="text-lg font-bold text-white mb-3">In this guide</h3>
          <ul className="space-y-2 text-sm text-muted list-disc pl-5">
            {inThisGuide.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Main H2/H3 Sections */}
      {sections.map((section) => (
        <div key={section.h2} id={section.id} className="space-y-4">
          <h2 className="text-2xl md:text-3xl font-bold text-white">{section.h2}</h2>
          <p className="text-muted leading-relaxed">{section.answer}</p>
          {section.details?.map((detail) => (
            <div key={detail.h3} className="space-y-2 pt-2">
              <h3 className="text-xl font-semibold text-white">{detail.h3}</h3>
              <p className="text-muted leading-relaxed">
                <TextWithInlineLinks text={detail.body} links={detail.links} />
              </p>
            </div>
          ))}
        </div>
      ))}

      {/* Comparison / Information Table */}
      <div className="space-y-4">
        <h2 className="text-2xl md:text-3xl font-bold text-white">{table.h2}</h2>
        <p className="text-muted leading-relaxed">{table.answer}</p>
        <div className="overflow-x-auto rounded-2xl border border-white/10 bg-white/5">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-white/10 bg-gold/10">
                {table.headers.map((header) => (
                  <th key={header} className="px-4 py-3 font-semibold text-white">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {table.rows.map((row, idx) => (
                <tr key={idx} className="border-b border-white/5 last:border-0">
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className="px-4 py-3 text-muted">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Realistic Everyday Example */}
      <div className="space-y-4">
        <h2 className="text-2xl md:text-3xl font-bold text-white">{story.h2}</h2>
        <p className="text-muted leading-relaxed">{story.answer}</p>
        <div className="glass-card p-6 space-y-2">
          <h3 className="text-xl font-semibold text-white">{story.h3}</h3>
          <p className="text-muted leading-relaxed">{story.story}</p>
        </div>
      </div>

      {/* Unique Element: Printable-Style Checklist */}
      <div className="space-y-4">
        <h2 className="text-2xl md:text-3xl font-bold text-white">{checklist.h2}</h2>
        <p className="text-muted leading-relaxed">{checklist.answer}</p>
        <div className="glass-card p-6 border-gold/20 space-y-3">
          <h3 className="text-xl font-semibold text-white">{checklist.h3}</h3>
          <ul className="space-y-2.5">
            {checklist.items.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-muted">
                <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 rounded border border-gold/50 bg-gold/10" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* 5-Question FAQ Section */}
      <div className="space-y-4">
        <h2 className="text-2xl md:text-3xl font-bold text-white">{faqHeading}</h2>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.question} className="glass-card p-6 space-y-2">
              <h3 className="text-lg font-bold text-white">{faq.question}</h3>
              <p className="text-muted text-sm leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
