'use client';

import { useEffect, useRef, useState } from 'react';

interface Segment {
  x: number;
  endX: number;
  size: number;
  bold: boolean;
  italic: boolean;
  text: string;
}

interface Line {
  y: number;
  x: number;
  endX: number;
  size: number;
  pageWidth: number;
  segments: Segment[];
  text: string;
}

type Status = 'idle' | 'selected' | 'working' | 'ready' | 'error';

interface ReadyFile {
  url: string;
  outName: string;
  pages: number;
}

function median(values: number[]): number {
  if (!values.length) return 11;
  const sorted = [...values].sort((a, b) => a - b);
  return sorted[Math.floor(sorted.length / 2)];
}

const BULLET = /^([•·▪◦*-])\s+(.*)$/;
const NUMBERED = /^(\d{1,3})[.)]\s+(.*)$/;

export default function PdfToWordTool() {
  const [status, setStatus] = useState<Status>('idle');
  const [message, setMessage] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [ready, setReady] = useState<ReadyFile | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const readyRef = useRef<ReadyFile | null>(null);

  useEffect(() => {
    readyRef.current = ready;
  }, [ready]);

  useEffect(
    () => () => {
      if (readyRef.current) URL.revokeObjectURL(readyRef.current.url);
    },
    []
  );

  function chooseFile(picked: File) {
    if (ready) URL.revokeObjectURL(ready.url);
    setReady(null);
    if (!/\.pdf$/i.test(picked.name) && picked.type !== 'application/pdf') {
      setFile(null);
      setStatus('error');
      setMessage('That file is not a PDF. Please choose a file that ends in .pdf.');
      return;
    }
    setFile(picked);
    setStatus('selected');
    setMessage('PDF selected. Press Convert to Word when you are ready.');
  }

  async function convert() {
    if (!file) return;
    if (ready) URL.revokeObjectURL(ready.url);
    setReady(null);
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
        const pageWidth = page.getViewport({ scale: 1 }).width;
        const content = await page.getTextContent();
        const items = content.items
          .filter((it: any) => typeof it.str === 'string' && it.str.trim())
          .map((it: any) => {
            const fontName = String(it.fontName || '');
            return {
              x: it.transform[4] as number,
              y: it.transform[5] as number,
              width: (it.width as number) || 0,
              size: Math.abs(it.transform[3]) || it.height || 11,
              bold: /bold|black|heavy|semibold/i.test(fontName),
              italic: /italic|oblique/i.test(fontName),
              str: it.str as string,
            };
          })
          .sort((a, b) => b.y - a.y || a.x - b.x);
        items.forEach((it) => allSizes.push(it.size));
        totalChars += items.reduce((sum, it) => sum + it.str.length, 0);

        const lines: Line[] = [];
        for (const it of items) {
          const line = lines.find((l) => Math.abs(l.y - it.y) < Math.max(2, it.size * 0.4));
          const segment: Segment = {
            x: it.x,
            endX: it.x + it.width,
            size: it.size,
            bold: it.bold,
            italic: it.italic,
            text: it.str,
          };
          if (line) {
            line.segments.push(segment);
            line.size = Math.max(line.size, it.size);
          } else {
            lines.push({ y: it.y, x: it.x, endX: segment.endX, size: it.size, pageWidth, segments: [segment], text: '' });
          }
        }
        for (const line of lines) {
          line.segments.sort((a, b) => a.x - b.x);
          line.x = line.segments[0].x;
          line.endX = Math.max(...line.segments.map((s) => s.endX));
          line.text = line.segments
            .map((s, i) => {
              if (i === 0) return s.text;
              const gap = s.x - line.segments[i - 1].endX;
              const sep = gap > line.size * 2.2 ? '\t' : gap > line.size * 0.18 ? ' ' : '';
              return sep + s.text;
            })
            .join('')
            .replace(/[ ]+/g, ' ')
            .trim();
        }
        pages.push(lines.filter((l) => l.text).sort((a, b) => b.y - a.y));
      }

      if (totalChars < 20) {
        setStatus('error');
        setMessage(
          'No readable text was found in this PDF. It is probably a scanned image, and this tool does not include OCR, so it cannot read scanned pages. Try a PDF that contains real text, or run OCR on the scan first.'
        );
        return;
      }

      const bodySize = median(allSizes.filter((s) => s > 0));
      const {
        AlignmentType,
        Document,
        HeadingLevel,
        LevelFormat,
        Packer,
        Paragraph,
        Tab,
        TabStopType,
        TextRun,
      } = await import('docx');

      const runsFor = (line: Line, overrideText?: string, columnMode = false) => {
        if (overrideText !== undefined) {
          const first = line.segments[0];
          return [new TextRun({ text: overrideText, bold: first?.bold, italics: first?.italic })];
        }
        const runs: any[] = [];
        line.segments.forEach((s, i) => {
          let text = s.text;
          if (i > 0) {
            const gap = s.x - line.segments[i - 1].endX;
            if (columnMode || gap > line.size * 2.2) runs.push(new TextRun({ children: [new Tab()] }));
            else if (gap > line.size * 0.18 && !text.startsWith(' ')) text = ' ' + text;
          }
          runs.push(new TextRun({ text, bold: s.bold, italics: s.italic }));
        });
        return runs;
      };

      const children: any[] = [];

      pages.forEach((lines, pageIndex) => {
        if (pageIndex > 0) {
          children.push(new Paragraph({ children: [new TextRun({ break: 1 })] }));
        }
        const leftMargin = lines.length ? Math.min(...lines.map((l) => l.x)) : 0;
        let prevY: number | null = null;
        let buffer: Line[] = [];

        const flush = () => {
          if (!buffer.length) return;
          const runs: any[] = [];
          buffer.forEach((l, i) => {
            if (i > 0 && !buffer[i - 1].text.endsWith('-')) runs.push(new TextRun(' '));
            runs.push(...runsFor(l));
          });
          const first = buffer[0];
          const centered =
            buffer.length === 1 &&
            first.x > first.pageWidth * 0.18 &&
            Math.abs(first.x - (first.pageWidth - first.endX)) < first.pageWidth * 0.08;
          children.push(
            new Paragraph({
              children: runs,
              alignment: centered ? AlignmentType.CENTER : undefined,
              indent: first.x - leftMargin > bodySize * 2 ? { left: Math.round((first.x - leftMargin) * 20) } : undefined,
              spacing: { after: 160, line: 300 },
            })
          );
          buffer = [];
        };

        for (const line of lines) {
          const gap = prevY === null ? 0 : prevY - line.y;
          const bullet = line.text.match(BULLET);
          const numbered = line.text.match(NUMBERED);
          const isHeading = line.size >= bodySize * 1.3 && line.text.length < 140 && !bullet && !numbered;
          const bigGaps = line.segments.slice(1).filter((seg, i) => seg.x - line.segments[i].endX > line.size * 0.8).length;
          const hasColumns = line.text.includes('\t') || (line.segments.length >= 3 && bigGaps >= 1);

          if (isHeading) {
            flush();
            children.push(
              new Paragraph({
                heading: line.size >= bodySize * 1.7 ? HeadingLevel.HEADING_1 : HeadingLevel.HEADING_2,
                children: runsFor(line),
                spacing: { before: 240, after: 120 },
              })
            );
          } else if (bullet || numbered) {
            flush();
            const itemText = (bullet ? bullet[2] : numbered![2]).trim();
            children.push(
              new Paragraph({
                children: runsFor(line, itemText),
                bullet: bullet ? { level: 0 } : undefined,
                numbering: numbered ? { reference: 'pdf-numbered-list', level: 0 } : undefined,
                indent: { left: 540, hanging: 270 },
                spacing: { after: 80 },
              })
            );
          } else if (hasColumns) {
            flush();
            children.push(
              new Paragraph({
                children: runsFor(line, undefined, true),
                tabStops: line.segments.slice(1).map((s) => ({
                  type: TabStopType.LEFT,
                  position: Math.max(0, Math.round((s.x - leftMargin) * 20)),
                })),
                spacing: { after: 60 },
              })
            );
          } else {
            const prev = buffer[buffer.length - 1];
            const sameBlock =
              prev &&
              gap <= bodySize * 1.75 &&
              Math.abs(line.x - prev.x) < bodySize * 2.5 &&
              Math.abs(line.size - prev.size) < 1.5;
            if (prev && !sameBlock) flush();
            buffer.push(line);
          }
          prevY = line.y;
        }
        flush();
      });

      const doc = new Document({
        numbering: {
          config: [
            {
              reference: 'pdf-numbered-list',
              levels: [
                {
                  level: 0,
                  format: LevelFormat.DECIMAL,
                  text: '%1.',
                  alignment: AlignmentType.START,
                },
              ],
            },
          ],
        },
        sections: [{ children }],
      });
      const blob = await Packer.toBlob(doc);
      const outName = file.name.replace(/\.pdf$/i, '') + '.docx';
      setReady({ url: URL.createObjectURL(blob), outName, pages: pdf.numPages });
      setStatus('ready');
      setMessage(
        `Your Word file is ready: ${outName}, from ${pdf.numPages} page${pdf.numPages === 1 ? '' : 's'}. Press Download Word file to save it.`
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

  function download() {
    if (!ready) return;
    const a = document.createElement('a');
    a.href = ready.url;
    a.download = ready.outName;
    document.body.appendChild(a);
    a.click();
    a.remove();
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
          const picked = e.dataTransfer.files?.[0];
          if (picked) chooseFile(picked);
        }}
        className={`cursor-pointer rounded-2xl border-2 border-dashed p-10 text-center transition-colors ${dragOver ? 'border-gold bg-gold/10' : 'border-white/20 hover:border-gold/50'}`}
      >
        <p className="text-white text-lg font-semibold">Drop your PDF here, or click to choose a file</p>
        <p className="text-muted text-sm mt-2">
          Free, no sign-up, no watermark. Your file stays on your device and is never uploaded.
        </p>
        {file && <p className="text-gold text-sm mt-3">{file.name}</p>}
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="application/pdf,.pdf"
        className="hidden"
        onChange={(e) => {
          const picked = e.target.files?.[0];
          if (picked) chooseFile(picked);
          e.target.value = '';
        }}
      />

      {(status === 'selected' || status === 'ready' || status === 'error') && file && (
        <button
          type="button"
          onClick={convert}
          className="mt-4 rounded-full bg-gold px-6 py-3 font-semibold text-black transition-opacity hover:opacity-90"
        >
          Convert to Word
        </button>
      )}
      {status === 'working' && (
        <button type="button" disabled className="mt-4 rounded-full bg-gold/50 px-6 py-3 font-semibold text-black">
          Converting...
        </button>
      )}

      {status === 'ready' && ready && (
        <div className="mt-4 rounded-xl border border-green-400/30 bg-green-400/10 p-4">
          <p className="text-sm text-green-300">
            Ready: <span className="font-semibold">{ready.outName}</span> ({ready.pages} page{ready.pages === 1 ? '' : 's'})
          </p>
          <button
            type="button"
            onClick={download}
            className="mt-3 rounded-full bg-green-400 px-6 py-3 font-semibold text-black transition-opacity hover:opacity-90"
          >
            Download Word file
          </button>
          <p className="text-muted text-sm mt-3">
            Nothing downloads until you press this button. Open the file in Word or Google Docs and check the layout before you share it.
          </p>
        </div>
      )}

      {status === 'working' && <p className="text-muted text-sm mt-4">{message}</p>}
      {status === 'selected' && <p className="text-muted text-sm mt-4">{message}</p>}
      {status === 'error' && <p className="text-sm mt-4 text-red-400">{message}</p>}
      <p className="text-muted text-sm mt-4 leading-relaxed">
        This tool keeps your document structure as close as it can: headings, paragraphs, bullet and
        numbered lists, bold text, page breaks and simple column alignment. Honest limit: exact
        columns, complex tables, fonts and images are not copied, and scanned pages need OCR, which
        is not included. Check the Word file after download and tidy anything that moved.
      </p>
    </div>
  );
}
