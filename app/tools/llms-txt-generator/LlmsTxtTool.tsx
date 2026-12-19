'use client';

import { useMemo, useState } from 'react';

interface PageRow {
  title: string;
  url: string;
  note: string;
}

const inputCls = 'w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-white placeholder:text-muted focus:outline-none focus:border-gold/50';

export default function LlmsTxtTool() {
  const [siteName, setSiteName] = useState('RankHive');
  const [summary, setSummary] = useState('Affordable SEO agency in Lahore offering SEO services, website design and content writing for businesses in Pakistan and worldwide.');
  const [details, setDetails] = useState('RankHive helps small businesses rank higher on Google and Google Maps. Open 24/7. Contact: +92 326 0222584.');
  const [rows, setRows] = useState<PageRow[]>([
    { title: 'SEO Services in Lahore', url: 'https://rankhive.website/seo-services-lahore', note: 'Main SEO service page with process, cost factors and FAQs' },
    { title: 'Services', url: 'https://rankhive.website/services', note: 'All SEO, web design and content services' },
    { title: 'Contact', url: 'https://rankhive.website/contact', note: 'Request a free SEO audit' },
  ]);
  const [copied, setCopied] = useState(false);

  const output = useMemo(() => {
    const lines: string[] = [];
    lines.push(`# ${siteName.trim() || 'Your Website'}`);
    lines.push('');
    if (summary.trim()) {
      lines.push(`> ${summary.trim()}`);
      lines.push('');
    }
    if (details.trim()) {
      lines.push(details.trim());
      lines.push('');
    }
    const valid = rows.filter((r) => r.title.trim() && r.url.trim());
    if (valid.length > 0) {
      lines.push('## Key pages');
      lines.push('');
      valid.forEach((r) => {
        const note = r.note.trim() ? `: ${r.note.trim()}` : '';
        lines.push(`- [${r.title.trim()}](${r.url.trim()})${note}`);
      });
      lines.push('');
    }
    return lines.join('\n');
  }, [siteName, summary, details, rows]);

  const updateRow = (i: number, field: keyof PageRow, value: string) => {
    setRows((prev) => prev.map((r, idx) => (idx === i ? { ...r, [field]: value } : r)));
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const download = () => {
    const blob = new Blob([output], { type: 'text/plain;charset=utf-8' });
    const href = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = href;
    a.download = 'llms.txt';
    a.click();
    URL.revokeObjectURL(href);
  };

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      <div className="rounded-2xl border border-white/10 bg-white/5 p-6 space-y-5">
        <div>
          <label htmlFor="llms-name" className="block text-white font-semibold mb-2">Website / business name</label>
          <input id="llms-name" className={inputCls} value={siteName} onChange={(e) => setSiteName(e.target.value)} placeholder="Your Website" />
        </div>
        <div>
          <label htmlFor="llms-summary" className="block text-white font-semibold mb-2">One-line summary</label>
          <textarea id="llms-summary" rows={2} className={inputCls} value={summary} onChange={(e) => setSummary(e.target.value)} placeholder="What your website or business does, in one clear sentence." />
        </div>
        <div>
          <label htmlFor="llms-details" className="block text-white font-semibold mb-2">Extra details (optional)</label>
          <textarea id="llms-details" rows={2} className={inputCls} value={details} onChange={(e) => setDetails(e.target.value)} placeholder="Location, hours, contact, who you serve." />
        </div>
        <div>
          <p className="text-white font-semibold mb-2">Key pages</p>
          <div className="space-y-3">
            {rows.map((r, i) => (
              <div key={i} className="rounded-xl border border-white/10 p-3 space-y-2">
                <input aria-label={`Page ${i + 1} title`} className={inputCls} value={r.title} onChange={(e) => updateRow(i, 'title', e.target.value)} placeholder="Page title" />
                <input aria-label={`Page ${i + 1} URL`} className={inputCls} value={r.url} onChange={(e) => updateRow(i, 'url', e.target.value)} placeholder="https://example.com/page" />
                <input aria-label={`Page ${i + 1} note`} className={inputCls} value={r.note} onChange={(e) => updateRow(i, 'note', e.target.value)} placeholder="Short note (optional)" />
                {rows.length > 1 && (
                  <button type="button" onClick={() => setRows((prev) => prev.filter((_, idx) => idx !== i))} className="text-xs text-red-400 underline underline-offset-2">
                    Remove page
                  </button>
                )}
              </div>
            ))}
          </div>
          <button type="button" onClick={() => setRows((prev) => [...prev, { title: '', url: '', note: '' }])} className="btn-secondary text-sm px-5 py-2 mt-3">
            + Add page
          </button>
        </div>
      </div>
      <div>
        <h2 className="text-white font-semibold mb-3">Your llms.txt</h2>
        <pre className="rounded-2xl bg-black border border-white/10 p-5 text-sm text-green-300 whitespace-pre-wrap break-words min-h-[300px]">{output}</pre>
        <div className="flex flex-wrap gap-3 mt-4">
          <button type="button" onClick={copy} className="btn-primary text-sm px-6 py-3">{copied ? 'Copied ✓' : 'Copy llms.txt'}</button>
          <button type="button" onClick={download} className="btn-secondary text-sm px-6 py-3">Download llms.txt</button>
        </div>
        <p className="text-muted text-sm mt-4">Upload the file to the root of your website so it opens at <span className="text-gold">yourdomain.com/llms.txt</span>. Then check it loads in your browser.</p>
      </div>
    </div>
  );
}
