'use client';

import { useEffect, useRef, useState } from 'react';

interface Segment {
  x: number;
  endX: number;
  size: number;
  bold: boolean;
  italic: boolean;
  font: string;
  text: string;
}

interface Line {
  y: number;
  x: number;
  endX: number;
  size: number;
  pageWidth: number;
  pageHeight: number;
  segments: Segment[];
  text: string;
}

interface PdfImage {
  y: number;
  widthPt: number;
  heightPt: number;
  data: Uint8Array;
}

interface PageData {
  lines: Line[];
  images: PdfImage[];
  width: number;
  height: number;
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

function fontFamily(fontName: string): string {
  if (/courier|mono|consolas/i.test(fontName)) return 'Consolas';
  if (/times|georgia|garamond|serif|roman|book/i.test(fontName)) return 'Georgia';
  return 'Calibri';
}

/** Split a merged line into two when a wide gutter separates two prose columns. */
function splitColumns(line: Line): Line[] {
  for (let i = 1; i < line.segments.length; i++) {
    const gap = line.segments[i].x - line.segments[i - 1].endX;
    const leftText = line.segments.slice(0, i).map((s) => s.text).join(' ');
    const rightText = line.segments.slice(i).map((s) => s.text).join(' ');
    if (gap > line.pageWidth * 0.04 && gap < line.pageWidth * 0.1 && leftText.length > 25 && rightText.length > 25) {
      const mk = (segs: Segment[]): Line => ({
        ...line,
        segments: segs,
        x: segs[0].x,
        endX: Math.max(...segs.map((s) => s.endX)),
        text: segs.map((s) => s.text).join(' ').replace(/\s+/g, ' ').trim(),
      });
      return [mk(line.segments.slice(0, i)), mk(line.segments.slice(i))];
    }
  }
  return [line];
}

/** Reading order: full-width lines separate bands; inside a band, left column then right. */
function orderLines(lines: Line[], pageWidth: number): Line[] {
  const sorted = [...lines].sort((a, b) => b.y - a.y || a.x - b.x);
  // Form/table pages: many lines carry aligned cells; column reordering
  // would scramble label/value rows, so keep plain reading order.
  const cellLines = sorted.filter((l) => cellsForLine(l).length >= 2).length;
  if (cellLines >= 4) return sorted;
  const split = pageWidth / 2;
  const left = sorted.filter((l) => l.endX < split - 8);
  const right = sorted.filter((l) => l.x > split + 8);
  const full = sorted.filter((l) => !(l.endX < split - 8) && !(l.x > split + 8));
  if (left.length < 3 || right.length < 3 || full.length > sorted.length * 0.4) return sorted;
  const out: Line[] = [];
  let band: Line[] = [];
  const flushBand = () => {
    out.push(...band.filter((l) => l.endX < split - 8).sort((a, b) => b.y - a.y));
    out.push(...band.filter((l) => l.x > split + 8).sort((a, b) => b.y - a.y));
    band = [];
  };
  for (const line of sorted) {
    if (line.endX < split - 8 || line.x > split + 8) band.push(line);
    else {
      flushBand();
      out.push(line);
    }
  }
  flushBand();
  return out;
}

interface Cell {
  x: number;
  segments: Segment[];
  text: string;
}

function cellsForLine(line: Line): Cell[] {
  const cells: Cell[] = [];
  for (const seg of line.segments) {
    const prev = cells[cells.length - 1];
    const prevEnd = prev ? prev.segments[prev.segments.length - 1].endX : 0;
    if (!prev || seg.x - prevEnd > Math.max(6.5, line.size * 0.7)) {
      cells.push({ x: seg.x, segments: [seg], text: seg.text });
    } else {
      prev.segments.push(seg);
      prev.text += (seg.x - prevEnd > line.size * 0.18 ? ' ' : '') + seg.text;
    }
  }
  return cells.map((c) => ({ ...c, text: c.text.replace(/\s+/g, ' ').trim() }));
}

function isTableRow(line: Line, bodySize: number): Cell[] | null {
  if (line.size >= bodySize * 1.45) return null;
  if (BULLET.test(line.text) || NUMBERED.test(line.text)) return null;
  const cells = cellsForLine(line);
  if (cells.length < 2 || cells.length > 12) return null;
  if (cells.some((c) => c.text.length > 130)) return null;
  return cells;
}

function rowsAlign(a: Cell[], b: Cell[]): boolean {
  if (a.length !== b.length) return false;
  return a.every((cell, i) => Math.abs(cell.x - b[i].x) < 14);
}

type Matrix = [number, number, number, number, number, number];
const multiply = (m: Matrix, n: Matrix): Matrix => [
  m[0] * n[0] + m[1] * n[2],
  m[0] * n[1] + m[1] * n[3],
  m[2] * n[0] + m[3] * n[2],
  m[2] * n[1] + m[3] * n[3],
  m[4] * n[0] + m[5] * n[2] + n[4],
  m[4] * n[1] + m[5] * n[3] + n[5],
];

async function imageToPng(img: any): Promise<Uint8Array | null> {
  try {
    const w = img.width as number;
    const h = img.height as number;
    if (!w || !h) return null;
    const scale = Math.min(1, 1200 / Math.max(w, h));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(w * scale));
    canvas.height = Math.max(1, Math.round(h * scale));
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    if (img.bitmap) {
      ctx.drawImage(img.bitmap, 0, 0, canvas.width, canvas.height);
    } else if (img.data) {
      const full = document.createElement('canvas');
      full.width = w;
      full.height = h;
      const fctx = full.getContext('2d');
      if (!fctx) return null;
      const imageData = fctx.createImageData(w, h);
      const src: Uint8ClampedArray = img.data;
      const kind = img.kind as number; // 1 gray 1bpp, 2 RGB 24bpp, 3 RGBA 32bpp
      for (let i = 0; i < w * h; i++) {
        const o = i * 4;
        if (kind === 3) {
          imageData.data[o] = src[o];
          imageData.data[o + 1] = src[o + 1];
          imageData.data[o + 2] = src[o + 2];
          imageData.data[o + 3] = src[o + 3];
        } else if (kind === 2) {
          imageData.data[o] = src[i * 3];
          imageData.data[o + 1] = src[i * 3 + 1];
          imageData.data[o + 2] = src[i * 3 + 2];
          imageData.data[o + 3] = 255;
        } else {
          const byte = src[Math.floor(i / 8)] || 0;
          const bit = (byte >> (7 - (i % 8))) & 1;
          const v = bit ? 255 : 0;
          imageData.data[o] = v;
          imageData.data[o + 1] = v;
          imageData.data[o + 2] = v;
          imageData.data[o + 3] = 255;
        }
      }
      fctx.putImageData(imageData, 0, 0);
      ctx.drawImage(full, 0, 0, canvas.width, canvas.height);
    } else return null;
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/png'));
    if (!blob) return null;
    return new Uint8Array(await blob.arrayBuffer());
  } catch {
    return null;
  }
}

async function extractImages(pdfjs: any, page: any, pageWidth: number, pageHeight: number, viewportTransform: Matrix, pageChars: number): Promise<PdfImage[]> {
  const images: PdfImage[] = [];
  try {
    const ops = await page.getOperatorList();
    const OPS = pdfjs.OPS;
    let ctm: Matrix = [1, 0, 0, 1, 0, 0];
    const stack: Matrix[] = [];
    for (let i = 0; i < ops.fnArray.length && images.length < 20; i++) {
      const fn = ops.fnArray[i];
      const args = ops.argsArray[i];
      if (fn === OPS.save) stack.push([...ctm] as Matrix);
      else if (fn === OPS.restore) ctm = stack.pop() || [1, 0, 0, 1, 0, 0];
      else if (fn === OPS.transform) ctm = multiply(args as Matrix, ctm);
      else if (fn === OPS.paintImageXObject || fn === OPS.paintInlineImageXObject) {
        // Map the image placement into display (viewport) coordinates so
        // rotated pages (e.g. landscape certificates) place images correctly.
        const m = multiply(ctm, viewportTransform);
        const widthPt = Math.hypot(m[0], m[1]);
        const heightPt = Math.hypot(m[2], m[3]);
        const topY = Math.min(m[5], m[5] + m[1], m[5] + m[3], m[5] + m[1] + m[3]);
        const isBackground = widthPt > pageWidth * 0.92 && heightPt > pageHeight * 0.92;
        if (widthPt < 24 || heightPt < 18) continue;
        // Full-page background: keep it only on sparse-text pages such as
        // certificates, where the design (title, logos, signatures) lives in
        // the image and the editable text sits on top of it. On dense pages
        // it would duplicate the text, so skip it there.
        if (isBackground && pageChars > 600) continue;
        let img: any = null;
        if (fn === OPS.paintInlineImageXObject) img = args[0];
        else {
          img = await new Promise((resolve) => {
            try {
              page.objs.get(args[0], resolve);
            } catch {
              resolve(null);
            }
          });
        }
        if (!img) continue;
        const data = await imageToPng(img);
        if (!data) continue;
        const maxW = pageWidth - 96;
        let scale = Math.min(1, maxW / widthPt);
        if (isBackground) scale = Math.min(scale, (pageHeight * 0.62) / heightPt);
        images.push({
          y: isBackground ? pageHeight : pageHeight - topY,
          widthPt: widthPt * scale,
          heightPt: heightPt * scale,
          data,
        });
      }
    }
  } catch {
    // Images are best-effort; text conversion continues without them.
  }
  return images.sort((a, b) => b.y - a.y);
}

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

      const pages: PageData[] = [];
      const allSizes: number[] = [];
      let totalChars = 0;

      for (let p = 1; p <= pdf.numPages; p++) {
        setMessage(`Reading page ${p} of ${pdf.numPages} in your browser. Nothing is uploaded.`);
        const page = await pdf.getPage(p);
        const viewport = page.getViewport({ scale: 1 });
        const pageWidth = viewport.width;
        const pageHeight = viewport.height;
        // Resolve real font names (pdf.js text items only carry coded names
        // like g_d0_f1; the loaded font knows it is e.g. LiberationSans-Bold).
        try {
          await page.getOperatorList();
        } catch {
          // Font names are best-effort.
        }
        const content = await page.getTextContent();
        const realFontNames = new Map<string, string>();
        await Promise.all(
          Array.from(new Set<string>(content.items.map((it: any) => String(it.fontName || '')))).map(
            (code: string) =>
              new Promise<void>((resolve) => {
                try {
                  page.commonObjs.get(code, (font: any) => {
                    if (font?.name) realFontNames.set(code, String(font.name));
                    resolve();
                  });
                } catch {
                  resolve();
                }
              })
          )
        );
        const vt = viewport.transform as Matrix;
        const items = content.items
          .filter((it: any) => typeof it.str === 'string' && it.str.trim())
          .map((it: any) => {
            const fontName = realFontNames.get(String(it.fontName || '')) || String(it.fontName || '');
            // Text item transforms live in unrotated PDF space. Map them
            // through the viewport so rotated pages (landscape certificates)
            // get display coordinates: x from left, y from bottom.
            const m = multiply(it.transform as Matrix, vt);
            const width = (it.width as number) || 0;
            const dirX = Math.hypot(m[0], m[1]) ? m[0] / Math.hypot(m[0], m[1]) : 1;
            return {
              x: dirX >= 0 ? m[4] : m[4] - width,
              y: pageHeight - m[5],
              width,
              size: Math.hypot(m[2], m[3]) || Math.hypot(m[0], m[1]) || it.height || 11,
              bold: /bold|black|heavy|semibold/i.test(fontName),
              italic: /italic|oblique/i.test(fontName),
              font: fontFamily(fontName),
              str: it.str as string,
            };
          })
          .sort((a, b) => b.y - a.y || a.x - b.x);
        items.forEach((it) => allSizes.push(it.size));
        totalChars += items.reduce((sum, it) => sum + it.str.length, 0);

        const rawLines: Line[] = [];
        for (const it of items) {
          const line = rawLines.find((l) => Math.abs(l.y - it.y) < Math.max(2, it.size * 0.4));
          const segment: Segment = {
            x: it.x,
            endX: it.x + it.width,
            size: it.size,
            bold: it.bold,
            italic: it.italic,
            font: it.font,
            text: it.str,
          };
          if (line) {
            line.segments.push(segment);
            line.size = Math.max(line.size, it.size);
          } else {
            rawLines.push({ y: it.y, x: it.x, endX: segment.endX, size: it.size, pageWidth, pageHeight, segments: [segment], text: '' });
          }
        }
        for (const line of rawLines) {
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
        const lines = orderLines(
          rawLines.filter((l) => l.text).flatMap(splitColumns),
          pageWidth
        );
        const pageChars = items.reduce((sum, it) => sum + it.str.length, 0);
        const images = await extractImages(pdfjs, page, pageWidth, pageHeight, vt, pageChars);
        pages.push({ lines, images, width: pageWidth, height: pageHeight });
      }

      if (totalChars < 20) {
        setStatus('error');
        setMessage(
          'No readable text was found in this PDF. It is probably a scanned image, and this tool does not include OCR, so it cannot read scanned pages. Try a PDF that contains real text, or run OCR on the scan first.'
        );
        return;
      }

      const bodySize = median(allSizes.filter((s) => s > 0));

      // Repeated header/footer lines across pages move to Word header/footer.
      const norm = (t: string) => t.replace(/\d+/g, '#').trim().toLowerCase();
      const edgeCounts = new Map<string, number>();
      if (pages.length >= 2) {
        for (const pg of pages) {
          const seen = new Set<string>();
          for (const l of pg.lines) {
            if (l.y > pg.height - 64 || l.y < 64) seen.add(norm(l.text));
          }
          seen.forEach((k) => edgeCounts.set(k, (edgeCounts.get(k) || 0) + 1));
        }
      }
      const repeated = new Set(
        Array.from(edgeCounts.entries()).filter(([, n]) => n >= Math.max(2, Math.ceil(pages.length / 2))).map(([k]) => k)
      );
      let headerText = '';
      let footerText = '';
      for (const pg of pages) {
        pg.lines = pg.lines.filter((l) => {
          const isEdge = l.y > pg.height - 64 || l.y < 64;
          if (isEdge && repeated.has(norm(l.text))) {
            if (l.y > pg.height - 64 && !headerText) headerText = l.text.replace(/\s*\d+\s*$/, '').trim();
            if (l.y < 64 && !footerText) footerText = l.text.replace(/\s*\d+\s*$/, '').trim();
            return false;
          }
          return true;
        });
      }

      const {
        AlignmentType,
        BorderStyle,
        Document,
        Footer,
        Header,
        HeadingLevel,
        ImageRun,
        LevelFormat,
        Packer,
        PageOrientation,
        Paragraph,
        ShadingType,
        Table,
        TableCell,
        TableRow,
        Tab,
        TabStopType,
        TextRun,
        WidthType,
      } = await import('docx');

      const runForSegment = (s: Segment, text: string, forceBold = false) =>
        new TextRun({
          text,
          bold: s.bold || forceBold,
          italics: s.italic,
          font: s.font,
          color: '000000',
          size: Math.max(16, Math.min(72, Math.round(s.size * 2))),
        });

      const runsFor = (line: Line, overrideText?: string) => {
        if (overrideText !== undefined) {
          const first = line.segments[0];
          return first ? [runForSegment(first, overrideText)] : [new TextRun(overrideText)];
        }
        const runs: any[] = [];
        line.segments.forEach((s, i) => {
          let text = s.text;
          if (i > 0) {
            const gap = s.x - line.segments[i - 1].endX;
            if (gap > line.size * 0.18 && !text.startsWith(' ')) text = ' ' + text;
          }
          runs.push(runForSegment(s, text));
        });
        return runs;
      };

      const cellRuns = (cell: Cell, forceBold = false) =>
        cell.segments.map((s, i) => {
          let text = s.text;
          if (i > 0) {
            const gap = s.x - cell.segments[i - 1].endX;
            if (gap > s.size * 0.18 && !text.startsWith(' ')) text = ' ' + text;
          }
          return runForSegment(s, text, forceBold);
        });

      const children: any[] = [];
      const leftMargins = pages.flatMap((pg) => (pg.lines.length ? [Math.min(...pg.lines.map((l) => l.x))] : []));
      const docLeftMargin = leftMargins.length ? median(leftMargins) : 72;

      pages.forEach((pg, pageIndex) => {
        if (pageIndex > 0) children.push(new Paragraph({ children: [new TextRun({ break: 1 })] }));
        const lines = pg.lines;
        const leftMargin = lines.length ? Math.min(...lines.map((l) => l.x)) : docLeftMargin;
        const rightMargin = lines.length ? Math.max(...lines.map((l) => l.endX)) : pg.width - 72;
        const images = [...pg.images];
        let buffer: Line[] = [];
        let bufferGap = 0;
        let prevY: number | null = null;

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
            first.x > 24 &&
            pg.width - first.endX > 24 &&
            Math.abs(first.x - (pg.width - first.endX)) < pg.width * 0.07;
          const rightAligned =
            buffer.length === 1 && !centered && first.x > pg.width * 0.45 && Math.abs(first.endX - rightMargin) < 12;
          const justified = buffer.length > 2 && buffer.slice(0, -1).every((l) => l.endX > rightMargin - bodySize * 3);
          const firstLineIndent =
            buffer.length > 1 && first.x - leftMargin > bodySize * 0.8 && first.x - leftMargin < bodySize * 4
              ? Math.round((first.x - leftMargin) * 20)
              : undefined;
          const blockIndent =
            first.x - leftMargin >= bodySize * 4 ? Math.round((first.x - leftMargin) * 20) : undefined;
          // Wide-gap single line (e.g. certificate footer: left / centre /
          // right parts) keeps its spread with tab stops.
          const tabGroups =
            buffer.length === 1 && first.segments.length > 1
              ? cellsForLine(first).filter((c) => c.text)
              : [];
          const useTabs =
            tabGroups.length >= 2 &&
            tabGroups.some((c, i) => i > 0 && c.x - tabGroups[i - 1].segments[tabGroups[i - 1].segments.length - 1].endX > first.size * 3);
          const tabRuns: any[] = [];
          if (useTabs) {
            tabGroups.forEach((cell, i) => {
              if (i > 0) tabRuns.push(new TextRun({ children: [new Tab()] }));
              tabRuns.push(...cellRuns(cell));
            });
          }
          const contentWidthTwips = Math.max(2000, Math.round((pg.width - 2 * docLeftMargin) * 20));
          children.push(
            new Paragraph({
              children: useTabs ? tabRuns : runs,
              tabStops: useTabs
                ? [
                    { type: TabStopType.CENTER, position: Math.round(contentWidthTwips / 2) },
                    { type: TabStopType.RIGHT, position: contentWidthTwips },
                  ]
                : undefined,
              alignment: useTabs
                ? AlignmentType.LEFT
                : centered
                ? AlignmentType.CENTER
                : rightAligned
                  ? AlignmentType.RIGHT
                  : justified
                    ? AlignmentType.JUSTIFIED
                    : undefined,
              indent:
                !centered && !rightAligned && !useTabs && (blockIndent || firstLineIndent)
                  ? { left: blockIndent, firstLine: firstLineIndent }
                  : undefined,
              spacing: {
                before:
                  buffer.length === 1
                    ? Math.max(0, Math.min(600, Math.round((bufferGap - first.size * 1.6) * 20)))
                    : undefined,
                after: 160,
                line: 300,
              },
            })
          );
          buffer = [];
        };

        const insertImagesBefore = (y: number) => {
          while (images.length && images[0].y >= y) {
            const img = images.shift()!;
            flush();
            children.push(
              new Paragraph({
                alignment: AlignmentType.CENTER,
                spacing: { before: 120, after: 160 },
                children: [
                  new ImageRun({
                    type: 'png',
                    data: img.data,
                    transformation: {
                      width: Math.round(img.widthPt * 1.333),
                      height: Math.round(img.heightPt * 1.333),
                    },
                  } as any),
                ],
              })
            );
          }
        };

        for (let idx = 0; idx < lines.length; idx++) {
          const line = lines[idx];
          insertImagesBefore(line.y);
          const gap = prevY === null ? 0 : prevY - line.y;
          const bullet = line.text.match(BULLET);
          const numbered = line.text.match(NUMBERED);
          const isHeading = line.size >= bodySize * 1.3 && line.text.length < 140 && !bullet && !numbered;

          // Table detection: consecutive lines whose cells align on shared
          // column x positions (form label/value rows, data tables).
          // Continuation lines with fewer cells (wrapped cell text) join too.
          const rowCells = !isHeading ? isTableRow(line, bodySize) : null;
          if (rowCells) {
            const colXs: number[] = [];
            const addCols = (cells: Cell[]) =>
              cells.forEach((c) => {
                if (!colXs.some((x) => Math.abs(x - c.x) < 14)) colXs.push(c.x);
              });
            addCols(rowCells);
            const tableLines: { line: Line; cells: Cell[] }[] = [{ line, cells: rowCells }];
            let j = idx + 1;
            while (j < lines.length) {
              const nl = lines[j];
              if (lines[j - 1].y - nl.y > bodySize * 2.4) break;
              if (BULLET.test(nl.text) || NUMBERED.test(nl.text)) break;
              let nc = isTableRow(nl, bodySize);
              if (!nc && nl.size < bodySize * 1.45) {
                const cs = cellsForLine(nl).filter((c) => c.text);
                if (cs.length && cs.every((c) => colXs.some((x) => Math.abs(x - c.x) < 14))) nc = cs;
              }
              if (!nc) break;
              const shared = nc.filter((c) => colXs.some((x) => Math.abs(x - c.x) < 14)).length;
              const shortCells = nc.every((c) => c.text.length < 40);
              if (shared < Math.min(2, nc.length) && !(nc.length >= 2 && shortCells)) break;
              addCols(nc);
              if (colXs.length > 12) break;
              tableLines.push({ line: nl, cells: nc });
              j++;
            }
            if (tableLines.length >= 3 || (tableLines.length >= 2 && rowCells.length >= 3)) {
              flush();
              colXs.sort((a, b) => a - b);
              const border = { style: BorderStyle.SINGLE, size: 4, color: 'B0B0B0' };
              const headerBold = tableLines[0].cells.every((c) => c.segments.some((seg) => seg.bold));
              const colWidths = colXs.map((x, i) => {
                const next = i + 1 < colXs.length ? colXs[i + 1] : rightMargin;
                return Math.max(6, Math.round(((next - x) / Math.max(1, rightMargin - colXs[0])) * 100));
              });
              children.push(
                new Table({
                  width: { size: 100, type: WidthType.PERCENTAGE },
                  borders: { top: border, bottom: border, left: border, right: border, insideHorizontal: border, insideVertical: border },
                  rows: tableLines.map(({ cells }, r) => {
                    const byCol = new Map<number, Cell>();
                    for (const cell of cells) {
                      let best = 0;
                      colXs.forEach((x, i) => {
                        if (Math.abs(x - cell.x) < Math.abs(colXs[best] - cell.x)) best = i;
                      });
                      const existing = byCol.get(best);
                      if (existing) {
                        existing.segments.push(...cell.segments);
                        existing.text += ' ' + cell.text;
                      } else byCol.set(best, { ...cell, segments: [...cell.segments] });
                    }
                    return new TableRow({
                      tableHeader: r === 0,
                      children: colXs.flatMap((_, ci) => {
                        const cell = byCol.get(ci);
                        if (!cell && ci > 0 && Array.from(byCol.keys()).some((k) => k < ci && !Array.from(byCol.keys()).some((k2) => k2 > k && k2 < ci))) {
                          // covered by a spanning cell on its left
                          const leftKeys = Array.from(byCol.keys()).filter((k) => k < ci);
                          const nearest = Math.max(...leftKeys);
                          const nextKey = Array.from(byCol.keys()).filter((k) => k > nearest).sort((a, b) => a - b)[0];
                          if (nextKey === undefined || ci < nextKey) return [];
                        }
                        const occupied = Array.from(byCol.keys()).sort((a, b) => a - b);
                        const nextOccupied = occupied.find((k) => k > ci);
                        const span = cell ? (nextOccupied === undefined ? colXs.length - ci : nextOccupied - ci) : 1;
                        return [new TableCell({
                          columnSpan: span > 1 ? span : undefined,
                          width: { size: colWidths.slice(ci, ci + span).reduce((a, b) => a + b, 0), type: WidthType.PERCENTAGE },
                          shading: r === 0 && headerBold ? { type: ShadingType.CLEAR, fill: 'F2F2F2' } : undefined,
                          margins: { top: 40, bottom: 40, left: 60, right: 60 },
                          children: [
                            new Paragraph({
                              children: cell ? cellRuns(cell, r === 0 && headerBold) : [],
                              spacing: { after: 40, line: 276 },
                            }),
                          ],
                        })];
                      }),
                    });
                  }),
                })
              );
              children.push(new Paragraph({ spacing: { after: 80 }, children: [] }));
              prevY = lines[j - 1].y;
              idx = j - 1;
              continue;
            }
          }

          if (isHeading) {
            flush();
            children.push(
              new Paragraph({
                heading: line.size >= bodySize * 1.7 ? HeadingLevel.HEADING_1 : HeadingLevel.HEADING_2,
                children: runsFor(line),
                alignment:
                  Math.abs(line.x - (pg.width - line.endX)) < pg.width * 0.07 && line.x > 24
                    ? AlignmentType.CENTER
                    : undefined,
                spacing: {
                  before: Math.max(120, Math.min(720, Math.round((gap - line.size * 1.2) * 20))),
                  after: 120,
                },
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
          } else {
            const prev = buffer[buffer.length - 1];
            const sameBlock =
              prev &&
              gap <= bodySize * 1.75 &&
              Math.abs(line.x - prev.x) < bodySize * 2.5 &&
              Math.abs(line.size - prev.size) < 1.5;
            if (prev && !sameBlock) flush();
            if (!buffer.length) bufferGap = gap;
            buffer.push(line);
          }
          prevY = line.y;
        }
        insertImagesBefore(-Infinity);
        flush();
      });

      const firstPage = pages[0];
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
        sections: [
          {
            properties: {
              page: {
                size: (() => {
                  const w = firstPage?.width || 612;
                  const h = firstPage?.height || 792;
                  // docx swaps width/height for landscape, so pass the
                  // portrait dimensions with the landscape orientation.
                  return w > h
                    ? {
                        width: Math.round(h * 20),
                        height: Math.round(w * 20),
                        orientation: PageOrientation.LANDSCAPE,
                      }
                    : {
                        width: Math.round(w * 20),
                        height: Math.round(h * 20),
                        orientation: PageOrientation.PORTRAIT,
                      };
                })(),
                margin: {
                  top: 720,
                  bottom: 720,
                  left: Math.max(540, Math.min(1440, Math.round(docLeftMargin * 20))),
                  right: Math.max(540, Math.min(1440, Math.round(docLeftMargin * 20))),
                },
              },
            },
            headers: headerText
              ? { default: new Header({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: headerText, size: 18, color: '666666' })] })] }) }
              : undefined,
            footers: footerText
              ? { default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: footerText, size: 18, color: '666666' })] })] }) }
              : undefined,
            children,
          },
        ],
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
        This tool keeps your structure as close as it can: headings, paragraphs, lists, bold text,
        font sizes, simple tables as real Word tables, two-column reading order, images, repeated
        headers and footers, rotated landscape pages, certificate background design, and page breaks. Honest limit: exact layout, complex tables, exact
        fonts and colours are not copied, and scanned pages need OCR, which is not included. Check
        the Word file after download and tidy anything that moved.
      </p>
    </div>
  );
}
