'use client';

import { useRef, useState } from 'react';

interface Line {
  y: number;
  size: number;
  text: string;
}

type Status = 'idle' | 'working' | 'done' | 'error';

function median(values: number[]): number {
  if (!values.length) return 11;
  const sorted = [...values].sort((a, b) => a - b);
  return sorted[Math.floor(sorted.length / 2)];
}

export default function PdfToWordTool() {
  const [status, setStatus] = useState<Status>('idle');
  const [message, setMessage] = useState('');
  const [fileName, setFileName] = useState('');
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  async function convert(file: File) {
    setFileName(file.name);
    if (!/\.pdf$/i.test(file.name) && file.type !== 'application/pdf') {
      setStatus('error');
      setMessage('That file is not a PDF. Please choose a file that ends in .pdf.');
      return;
    }
    setStatus('working');
    setMessage('Reading your PDF in your browser. Nothing is uploaded.');
    try {
      const pdfjs = await import('pdfjs-dist');
      pdfjs.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs';
      const data = new Uint8Array(await file.arrayBuffer());
      const pdf = await pdfjs.getDocument({ data }).promise;

      const pages: Line[][] = [];
      const allSizes: number[] = [];
      let totalChars = 0;

      for (let p = 1; p <= pdf.numPages; p++) {
        setMessage(`Reading page ${p} of ${pdf.numPages} in your browser. Nothing is uploaded.`);
        const page = await pdf.getPage(p);
        const content = await page.getTextContent();
        const items = content.items
          .filter((it: any) => typeof it.str === 'string' && it.str.trim())
          .map((it: any) => ({
            x: it.transform[4] as number,
            y: it.transform[5] as number,
            size: Math.abs(it.transform[3]) || it.height || 11,
            str: it.str as string,
            eol: Boolean(it.hasEOL),
          }));
        items.forEach((it) => allSizes.push(it.size));
        totalChars += items.reduce((sum, it) => sum + it.str.length, 0);

        const lines: Line[] = [];
        for (const it of items) {
          const line = lines.find((l) => Math.abs(l.y - it.y) < Math.max(2, it.size * 0.4));
          if (line) {
            line.text += (line.text.endsWith(' ') || it.str.startsWith(' ') ? '' : ' ') + it.str;
            line.size = Math.max(line.size, it.size);
          } else {
            lines.push({ y: it.y, size: it.size, text: it.str });
          }
          if (it.eol) lines.push({ y: it.y - 0.01, size: 0, text: '' });
        }
        pages.push(lines.filter((l) => l.text.trim()));
      }

      if (totalChars < 20) {
        setStatus('error');
        setMessage(
          'No readable text was found in this PDF. It is probably a scanned image, and this tool does not include OCR, so it cannot read scanned pages. Try a PDF that contains real text, or run OCR on the scan first.'
        );
        return;
      }

      const bodySize = median(allSizes.filter((s) => s > 0));
      const { Document, Packer, Paragraph, TextRun, HeadingLevel, PageBreak } = await import('docx');
      const children: any[] = [];

      pages.forEach((lines, pageIndex) => {
        if (pageIndex > 0) children.push(new Paragraph({ children: [new PageBreak()] }));
        let prevY: number | null = null;
        let buffer = '';
        const flush = () => {
          if (buffer.trim()) {
            children.push(new Paragraph({ children: [new TextRun(buffer.trim())], spacing: { after: 160 } }));
          }
          buffer = '';
        };
        for (const line of lines) {
          const isHeading = line.size >= bodySize * 1.3 && line.text.length < 140;
          const gap = prevY === null ? 0 : prevY - line.y;
          if (isHeading) {
            flush();
            children.push(
              new Paragraph({
                heading: line.size >= bodySize * 1.7 ? HeadingLevel.HEADING_1 : HeadingLevel.HEADING_2,
                children: [new TextRun(line.text.trim())],
                spacing: { before: 240, after: 120 },
              })
            );
          } else {
            if (prevY !== null && gap > bodySize * 1.9) flush();
            buffer += (buffer && !buffer.endsWith(' ') ? ' ' : '') + line.text.trim();
            if (/[.!?:;]$/.test(line.text.trim()) && gap > bodySize * 1.55) flush();
          }
          prevY = line.y;
        }
        flush();
      });

      const doc = new Document({ sections: [{ children }] });
      const blob = await Packer.toBlob(doc);
      const outName = file.name.replace(/\.pdf$/i, '') + '.docx';
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = outName;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 4000);

      setStatus('done');
      setMessage(
        `Done. ${outName} has downloaded with editable text from ${pdf.numPages} page${pdf.numPages === 1 ? '' : 's'}. Open it in Word or Google Docs and check the layout before you share it.`
      );
    } catch (err: any) {
      setStatus('error');
      if (err?.name === 'PasswordException') {
        setMessage('This PDF is password protected, so the browser cannot read it. Remove the password first, then convert the unlocked copy.');
      } else {
        setMessage('Something went wrong while reading this PDF. Try a smaller file, or a PDF with real text instead of scanned pages.');
      }
    }
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
      <div
        role="button"
        tabIndex={0}
        aria-label="Choose a PDF file to convert to Word"
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') inputRef.current?.click(); }}
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          const file = e.dataTransfer.files?.[0];
          if (file) convert(file);
        }}
        className={`cursor-pointer rounded-2xl border-2 border-dashed p-10 text-center transition-colors ${dragOver ? 'border-gold bg-gold/10' : 'border-white/20 hover:border-gold/50'}`}
      >
        <p className="text-white text-lg font-semibold">Drop your PDF here, or click to choose a file</p>
        <p className="text-muted text-sm mt-2">
          Free, no sign-up, no watermark. Your file stays on your device and is never uploaded.
        </p>
        {fileName && <p className="text-gold text-sm mt-3">{fileName}</p>}
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="application/pdf,.pdf"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) convert(file);
          e.target.value = '';
        }}
      />
      {status === 'working' && <p className="text-muted text-sm mt-4">{message}</p>}
      {status === 'done' && <p className="text-sm mt-4 text-green-400">{message}</p>}
      {status === 'error' && <p className="text-sm mt-4 text-red-400">{message}</p>}
      <p className="text-muted text-sm mt-4 leading-relaxed">
        Honest limit: this tool rebuilds editable text, headings and paragraphs. It does not copy exact
        columns, tables, fonts or images, and scanned pages need OCR, which is not included. Check the
        Word file after download and tidy anything that moved.
      </p>
    </div>
  );
}
