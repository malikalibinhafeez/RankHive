'use client';

import { useMemo, useState } from 'react';

const TITLE_PX_LIMIT = 580;
const DESC_PX_LIMIT = 990;

function measurePx(text: string, font: string): number {
  if (typeof document === 'undefined') return 0;
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return 0;
  ctx.font = font;
  return Math.round(ctx.measureText(text).width);
}

function truncatePx(text: string, font: string, limit: number): string {
  if (measurePx(text, font) <= limit) return text;
  let out = text;
  while (out.length > 0 && measurePx(out + ' …', font) > limit) {
    out = out.slice(0, -1);
  }
  return out.trimEnd() + ' …';
}

function Counter({ label, chars, px, limit }: { label: string; chars: number; px: number; limit: number }) {
  const over = px > limit;
  const pct = Math.min(100, Math.round((px / limit) * 100));
  return (
    <div className="mt-2">
      <div className="flex justify-between text-xs">
        <span className="text-muted">{label}: {chars} characters · {px}px / {limit}px</span>
        <span className={over ? 'text-red-400 font-semibold' : 'text-gold font-semibold'}>
          {over ? 'Too long — Google will cut it off' : 'Within limit'}
        </span>
      </div>
      <div className="h-1.5 rounded bg-white/10 mt-1 overflow-hidden">
        <div className={`h-full ${over ? 'bg-red-400' : 'bg-gold'}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

export default function MetaPreviewTool() {
  const [title, setTitle] = useState('SEO Agency in Lahore | Affordable SEO Services - RankHive');
  const [description, setDescription] = useState('SEO agency in Lahore offering affordable SEO services, local SEO and web design. Free SEO audit.');
  const [url, setUrl] = useState('https://rankhive.website/seo-services-lahore');

  const titlePx = useMemo(() => measurePx(title, '20px Arial'), [title]);
  const descPx = useMemo(() => measurePx(description, '14px Arial'), [description]);

  const displayUrl = useMemo(() => {
    try {
      const u = new URL(url.startsWith('http') ? url : `https://${url}`);
      const path = u.pathname === '/' ? '' : u.pathname.replace(/\//g, ' › ');
      return `${u.hostname}${path}`;
    } catch {
      return url || 'example.com';
    }
  }, [url]);

  const previewTitle = truncatePx(title || 'Your page title', '20px Arial', TITLE_PX_LIMIT);
  const previewDesc = truncatePx(description || 'Your meta description will appear here.', '14px Arial', DESC_PX_LIMIT);
  const mobileTitle = truncatePx(title || 'Your page title', '20px Arial', 360);
  const mobileDesc = truncatePx(description || 'Your meta description will appear here.', '14px Arial', 680);

  const inputCls = 'w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-white placeholder:text-muted focus:outline-none focus:border-gold/50';

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      <div className="rounded-2xl border border-white/10 bg-white/5 p-6 space-y-5">
        <div>
          <label htmlFor="meta-title" className="block text-white font-semibold mb-2">Meta title</label>
          <input id="meta-title" className={inputCls} value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Your page title" />
          <Counter label="Title" chars={title.length} px={titlePx} limit={TITLE_PX_LIMIT} />
          {title.length > 0 && title.length < 30 && <p className="text-xs text-red-400 mt-1">Very short — you may be wasting valuable space. Aim for 50–60 characters.</p>}
        </div>
        <div>
          <label htmlFor="meta-desc" className="block text-white font-semibold mb-2">Meta description</label>
          <textarea id="meta-desc" rows={3} className={inputCls} value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Your meta description" />
          <Counter label="Description" chars={description.length} px={descPx} limit={DESC_PX_LIMIT} />
          {description.length > 0 && description.length < 70 && <p className="text-xs text-red-400 mt-1">Very short — add a benefit and a call to action. Aim for 140–160 characters.</p>}
        </div>
        <div>
          <label htmlFor="meta-url" className="block text-white font-semibold mb-2">Page URL</label>
          <input id="meta-url" className={inputCls} value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://example.com/page" />
        </div>
        <p className="text-muted text-xs">Pixel widths are measured in Arial, close to Google&apos;s rendering. Google may still rewrite titles and descriptions, but staying within the limits gives you the best chance of showing your exact text.</p>
      </div>
      <div className="space-y-6">
        <div>
          <h2 className="text-white font-semibold mb-3">Desktop preview</h2>
          <div className="rounded-2xl bg-white p-5">
            <p className="text-sm text-[#202124]">{displayUrl}</p>
            <p className="text-xl text-[#1a0dab] leading-snug mt-1">{previewTitle}</p>
            <p className="text-sm text-[#4d5156] leading-relaxed mt-1">{previewDesc}</p>
          </div>
        </div>
        <div>
          <h2 className="text-white font-semibold mb-3">Mobile preview</h2>
          <div className="rounded-2xl bg-white p-5 max-w-sm">
            <p className="text-sm text-[#202124]">{displayUrl}</p>
            <p className="text-lg text-[#1a0dab] leading-snug mt-1">{mobileTitle}</p>
            <p className="text-sm text-[#4d5156] leading-relaxed mt-1">{mobileDesc}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
