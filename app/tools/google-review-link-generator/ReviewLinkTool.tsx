'use client';

import { useMemo, useState } from 'react';

const inputCls = 'w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-white placeholder:text-muted focus:outline-none focus:border-gold/50';

export default function ReviewLinkTool() {
  const [placeId, setPlaceId] = useState('');
  const [copied, setCopied] = useState(false);

  const cleanId = useMemo(() => {
    const raw = placeId.trim();
    const match = raw.match(/placeid=([A-Za-z0-9_-]+)/i);
    return match ? match[1] : raw;
  }, [placeId]);

  const valid = /^[A-Za-z0-9_-]{10,}$/.test(cleanId);
  const link = valid ? `https://search.google.com/local/writereview?placeid=${cleanId}` : '';

  const copy = async () => {
    if (!link) return;
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      <div className="rounded-2xl border border-white/10 bg-white/5 p-6 space-y-5">
        <div>
          <label htmlFor="place-id" className="block text-white font-semibold mb-2">Your Google Place ID</label>
          <input id="place-id" className={inputCls} value={placeId} onChange={(e) => setPlaceId(e.target.value)} placeholder="ChIJ…" />
          {placeId.trim() && !valid && (
            <p className="text-xs text-red-400 mt-2">That does not look like a Place ID. It usually starts with ChIJ and has no spaces. Paste only the ID, not your business name.</p>
          )}
        </div>
        <div className="text-muted text-sm leading-relaxed space-y-2">
          <p className="text-white font-semibold">How to find your Place ID</p>
          <ol className="list-decimal pl-5 space-y-1">
            <li>Open Google&apos;s official Place ID Finder (link below).</li>
            <li>Type your business name and select it from the list.</li>
            <li>Copy the Place ID shown on the map — it starts with <span className="text-gold">ChIJ</span>.</li>
            <li>Paste it above and your review link is ready.</li>
          </ol>
          <a
            href="https://developers.google.com/maps/documentation/javascript/examples/places-placeid-finder"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-gold underline underline-offset-2"
          >
            Open Google Place ID Finder →
          </a>
        </div>
      </div>
      <div>
        <h2 className="text-white font-semibold mb-3">Your Google review link</h2>
        <div className="rounded-2xl bg-black border border-white/10 p-5 min-h-[120px] break-all text-sm">
          {link ? (
            <a href={link} target="_blank" rel="noopener noreferrer" className="text-gold underline underline-offset-2">{link}</a>
          ) : (
            <span className="text-muted">Paste your Place ID and your direct review link will appear here.</span>
          )}
        </div>
        <div className="flex flex-wrap gap-3 mt-4">
          <button type="button" onClick={copy} disabled={!link} className="btn-primary text-sm px-6 py-3 disabled:opacity-40">
            {copied ? 'Copied ✓' : 'Copy review link'}
          </button>
          {link && (
            <a href={link} target="_blank" rel="noopener noreferrer" className="btn-secondary text-sm px-6 py-3">Test link</a>
          )}
        </div>
        <p className="text-muted text-sm mt-4">
          Share this link on WhatsApp, receipts, your website and social profiles. Customers tap it and land
          straight on the review form for your business — no searching needed. For a printed QR code, paste this
          link into any QR generator.
        </p>
      </div>
    </div>
  );
}
