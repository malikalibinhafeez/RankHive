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
  color?: string;
  underline?: boolean;
  strike?: boolean;
  linkUrl?: string;
  y?: number;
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
  column?: 'L' | 'R' | 'F';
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

interface ReadyFile {
  url: string;
  outName: string;
  pages: number;
  text: string;
}

type ItemStatus = 'selected' | 'working' | 'ready' | 'error';

interface BatchItem {
  id: number;
  file: File;
  pageCount: number | null;
  status: ItemStatus;
  message: string;
  ready: ReadyFile | null;
  copied: boolean;
}

const MAX_BATCH_FILES = 10;

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function median(values: number[]): number {
  if (!values.length) return 11;
  const sorted = [...values].sort((a, b) => a - b);
  return sorted[Math.floor(sorted.length / 2)];
}

const BULLET = /^([•·▪◦*-])\s+(.*)$/;
const NUMBERED = /^(\d{1,3})(?:[.)]\s+|\t\s*|\s{2,})(.*)$/;

/** Numbered list item text, or null. Handles "1. text", "1<TAB>text" and a
 *  separate number segment ("1" + gap + "text"). The item text must contain
 *  letters, so numeric table rows like "45<TAB>60" are not list items. */
function numberedItemText(line: Line): string | null {
  const m = line.text.match(NUMBERED);
  if (m && /[A-Za-z]/.test(m[2]) && m[2].trim().length >= 3) return m[2].trim();
  const segs = line.segments.filter((seg) => seg.text.trim());
  if (segs.length >= 2 && /^\d{1,3}[.)]?$/.test(segs[0].text.trim()) && segs[1].x - segs[0].endX > 3) {
    const rest = segs.slice(1).map((seg) => seg.text).join(' ').replace(/\s+/g, ' ').trim();
    if (/[A-Za-z]/.test(rest) && rest.length >= 3) return rest;
  }
  return null;
}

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
  // Columns were detected at item level before line grouping: full-width
  // lines separate bands, inside a band read left column then right column.
  if (sorted.some((l) => l.column === 'L') && sorted.some((l) => l.column === 'R')) {
    const out: Line[] = [];
    let band: Line[] = [];
    const flushBand = () => {
      out.push(...band.filter((l) => l.column === 'L').sort((a, b) => b.y - a.y));
      out.push(...band.filter((l) => l.column === 'R').sort((a, b) => b.y - a.y));
      band = [];
    };
    for (const line of sorted) {
      if (line.column === 'L' || line.column === 'R') band.push(line);
      else {
        flushBand();
        out.push(line);
      }
    }
    flushBand();
    return out;
  }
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
  if (BULLET.test(line.text) || numberedItemText(line)) return null;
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


interface TextItemBox { x: number; y: number; width: number; size: number; str: string }

/**
 * Detect a genuine two-column prose layout from item positions, before line
 * grouping (grouping first merges same-height lines from both columns).
 * A column layout has a vertical gutter no prose item crosses, many items
 * starting at a shared left edge on each side, overlapping y ranges, and —
 * unlike form label/value rows or tables — left and right items rarely
 * share a baseline. Returns gutter centre x, or null.
 */
function detectColumnSplit(items: TextItemBox[], pageWidth: number): number | null {
  let best: { split: number; score: number } | null = null;
  for (let gx = pageWidth * 0.28; gx < pageWidth * 0.62; gx += 4) {
    const gutterEnd = gx + 18;
    const left = items.filter((it) => it.x + it.width <= gx);
    const right = items.filter((it) => it.x >= gutterEnd);
    const crossing = items.filter((it) => it.x < gutterEnd && it.x + it.width > gx);
    if (left.length < 6 || right.length < 6) continue;
    if (crossing.length > Math.max(2, items.length * 0.12)) continue;
    // Right items should start at a shared column edge.
    const rightEdge = median(right.map((it) => it.x));
    if (right.filter((it) => Math.abs(it.x - rightEdge) < 8).length < right.length * 0.65) continue;
    const leftEdge = median(left.map((it) => it.x));
    if (left.filter((it) => Math.abs(it.x - leftEdge) < 8).length < left.length * 0.4) continue;
    // Prose, not short form labels/values.
    if (left.reduce((n, it) => n + it.str.length, 0) / left.length < 18) continue;
    if (right.reduce((n, it) => n + it.str.length, 0) / right.length < 18) continue;
    // Y ranges must overlap (side-by-side columns).
    const lTop = Math.max(...left.map((it) => it.y)), lBot = Math.min(...left.map((it) => it.y));
    const rTop = Math.max(...right.map((it) => it.y)), rBot = Math.min(...right.map((it) => it.y));
    if (Math.min(lTop, rTop) - Math.max(lBot, rBot) < 60) continue;
    // Form/table rows share baselines across the gutter; columns do not.
    const shared = right.filter((r) => left.some((l) => Math.abs(l.y - r.y) < 3)).length;
    if (shared > right.length * 0.6) continue; // form/table rows share ~all baselines
    const score = Math.min(left.length, right.length) - crossing.length * 2;
    if (!best || score > best.score) best = { split: gx + 9, score };
  }
  return best ? best.split : null;
}

interface ColoredRun { text: string; color: string }
interface UnderlineStroke { x1: number; x2: number; y: number } // display coords, y from bottom

/**
 * Walk the operator list once to recover what getTextContent drops:
 * fill colour per shown text run (red words etc.) and thin horizontal
 * strokes drawn under text (underlines). Table borders are longer and sit
 * further from the baseline, so they are filtered later by distance/width.
 */
async function parsePageGraphics(pdfjs: any, page: any, viewportTransform: Matrix, pageHeight: number): Promise<{ runs: ColoredRun[]; underlines: UnderlineStroke[] }> {
  const runs: ColoredRun[] = [];
  const underlines: UnderlineStroke[] = [];
  try {
    const ops = await page.getOperatorList();
    const OPS = pdfjs.OPS;
    let ctm: Matrix = [1, 0, 0, 1, 0, 0];
    let fill = '000000';
    const stack: { ctm: Matrix; fill: string }[] = [];
    const hex = (v: number) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0').toUpperCase();
    for (let i = 0; i < ops.fnArray.length; i++) {
      const fn = ops.fnArray[i];
      const args = ops.argsArray[i];
      if (fn === OPS.save) stack.push({ ctm: [...ctm] as Matrix, fill });
      else if (fn === OPS.restore) { const st = stack.pop(); if (st) { ctm = st.ctm; fill = st.fill; } }
      else if (fn === OPS.transform) ctm = multiply(args as Matrix, ctm);
      else if (fn === OPS.setFillRGBColor) fill = hex(args[0]) + hex(args[1]) + hex(args[2]);
      else if (fn === OPS.setFillGray) fill = hex(args[0] * 255).repeat(3);
      else if (fn === OPS.setFillCMYKColor) {
        const [c, m, y, k] = [args[0], args[1], args[2], args[3]];
        fill = hex(255 * (1 - c) * (1 - k)) + hex(255 * (1 - m) * (1 - k)) + hex(255 * (1 - y) * (1 - k));
      } else if (fn === OPS.showText || fn === OPS.showSpacedText) {
        const glyphs = Array.isArray(args[0]) ? args[0] : [];
        const text = glyphs.map((g: any) => (typeof g === 'object' && g !== null ? g.unicode || '' : typeof g === 'string' ? g : '')).join('');
        if (text) runs.push({ text, color: fill });
      } else if (fn === OPS.constructPath) {
        // args: [pathOps, coords, minMax]; ops 13=moveTo 14=lineTo 19=rectangle
        const pathOps: number[] = args[0] || [];
        const coords: number[] = args[1] || [];
        const m = multiply(ctm, viewportTransform);
        const pt = (x: number, y: number) => ({ x: m[0] * x + m[2] * y + m[4], y: pageHeight - (m[1] * x + m[3] * y + m[5]) });
        let ci = 0;
        let cur: { x: number; y: number } | null = null;
        for (const op of pathOps) {
          if (op === 13) { cur = pt(coords[ci], coords[ci + 1]); ci += 2; }
          else if (op === 14) {
            const nxt = pt(coords[ci], coords[ci + 1]); ci += 2;
            if (cur && Math.abs(nxt.y - cur.y) < 1.5 && Math.abs(nxt.x - cur.x) > 8) {
              underlines.push({ x1: Math.min(cur.x, nxt.x), x2: Math.max(cur.x, nxt.x), y: cur.y });
            }
            cur = nxt;
          } else if (op === 19) {
            const [rx, ry, rw, rh] = [coords[ci], coords[ci + 1], coords[ci + 2], coords[ci + 3]]; ci += 4;
            if (Math.abs(rh) < 2.5 && Math.abs(rw) > 8) {
              const a = pt(rx, ry); const b = pt(rx + rw, ry + rh);
              underlines.push({ x1: Math.min(a.x, b.x), x2: Math.max(a.x, b.x), y: a.y });
            }
            cur = null;
          } else if (op === 15 || op === 18) { ci += 6; cur = null; }
          else if (op === 16) { ci += 4; cur = null; }
          else if (op === 17) { cur = null; }
        }
      }
    }
  } catch {
    // Colour/underline recovery is best-effort.
  }
  return { runs, underlines };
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
  const [items, setItems] = useState<BatchItem[]>([]);
  const [working, setWorking] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [progress, setProgress] = useState<{
    fileIndex: number;
    totalFiles: number;
    fileName: string;
    current: number;
    total: number;
  } | null>(null);
  const [notice, setNotice] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const itemsRef = useRef<BatchItem[]>([]);
  const nextId = useRef(1);

  useEffect(() => {
    itemsRef.current = items;
  }, [items]);

  useEffect(
    () => () => {
      itemsRef.current.forEach((item) => {
        if (item.ready) URL.revokeObjectURL(item.ready.url);
      });
    },
    []
  );

  function updateItem(id: number, patch: Partial<BatchItem>) {
    setItems((prev) => prev.map((item) => (item.id === id ? { ...item, ...patch } : item)));
  }

  function clearItems() {
    itemsRef.current.forEach((item) => {
      if (item.ready) URL.revokeObjectURL(item.ready.url);
    });
    setItems([]);
    setProgress(null);
    setNotice('');
  }

  async function chooseFiles(pickedList: File[]) {
    if (!pickedList.length) return;
    clearItems();
    const pdfs = pickedList.filter((f) => /\.pdf$/i.test(f.name) || f.type === 'application/pdf');
    const skipped = pickedList.length - pdfs.length;
    const chosen = pdfs.slice(0, MAX_BATCH_FILES);
    if (!chosen.length) {
      setNotice('Those files are not PDFs. Please choose files that end in .pdf.');
      return;
    }
    const batch: BatchItem[] = chosen.map((file) => ({
      id: nextId.current++,
      file,
      pageCount: null,
      status: 'selected',
      message: '',
      ready: null,
      copied: false,
    }));
    setItems(batch);
    const notes: string[] = [];
    if (skipped) notes.push(`${skipped} non-PDF file${skipped === 1 ? '' : 's'} skipped.`);
    if (pdfs.length > MAX_BATCH_FILES)
      notes.push(`Only the first ${MAX_BATCH_FILES} PDFs are queued, so your browser stays responsive.`);
    setNotice(
      notes.join(' ') ||
        (batch.length === 1
          ? 'PDF selected. Press Convert to Word when you are ready.'
          : `${batch.length} PDFs selected. Press Convert ${batch.length} files when you are ready.`)
    );
    // Page counts are best-effort, read locally one file at a time.
    for (const item of batch) {
      try {
        const pdfjs = await import('pdfjs-dist');
        pdfjs.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs';
        const data = new Uint8Array(await item.file.arrayBuffer());
        const pdf = await pdfjs.getDocument({ data }).promise;
        updateItem(item.id, { pageCount: pdf.numPages });
        await pdf.destroy();
      } catch {
        // Leave page count unknown; conversion will report real errors.
      }
    }
  }

  async function convertOne(
    file: File,
    onPage: (current: number, total: number) => void
  ): Promise<ReadyFile> {
      const pdfjs = await import('pdfjs-dist');
      pdfjs.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs';
      const data = new Uint8Array(await file.arrayBuffer());
      const pdf = await pdfjs.getDocument({ data }).promise;

      const pages: PageData[] = [];
      const allSizes: number[] = [];
      let totalChars = 0;

      for (let p = 1; p <= pdf.numPages; p++) {
        onPage(p, pdf.numPages);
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
        const graphics = await parsePageGraphics(pdfjs, page, vt, pageHeight);
        const linkRects: { url: string; x1: number; x2: number; y1: number; y2: number }[] = [];
        try {
          const annotations = await page.getAnnotations();
          for (const annotation of annotations) {
            const url = annotation?.url || annotation?.unsafeUrl;
            if (annotation?.subtype !== 'Link' || !url || !Array.isArray(annotation.rect)) continue;
            const [rx1, ry1, rx2, ry2] = annotation.rect;
            const corners = [
              [rx1, ry1],
              [rx1, ry2],
              [rx2, ry1],
              [rx2, ry2],
            ].map(([x, y]) => ({
              x: vt[0] * x + vt[2] * y + vt[4],
              y: vt[1] * x + vt[3] * y + vt[5],
            }));
            linkRects.push({
              url: String(url),
              x1: Math.min(...corners.map((c) => c.x)),
              x2: Math.max(...corners.map((c) => c.x)),
              y1: pageHeight - Math.max(...corners.map((c) => c.y)),
              y2: pageHeight - Math.min(...corners.map((c) => c.y)),
            });
          }
        } catch {
          // Link annotations are best-effort.
        }
        // Match operator-list text runs (with fill colour) to text items in
        // drawing order; one item can contain several coloured sub-runs.
        const runQueue = [...graphics.runs];
        const rawItems = content.items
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
          });
        const items = rawItems.map((it) => {
          // Consume coloured runs covering this item's text.
          const subs: { text: string; color: string }[] = [];
          let remaining = it.str;
          while (remaining.length && runQueue.length) {
            const run = runQueue[0];
            const runText = run.text;
            if (!runText.trim()) { runQueue.shift(); continue; }
            if (remaining.startsWith(' ') && !runText.startsWith(' ')) {
              subs.push({ text: ' ', color: run.color });
              remaining = remaining.slice(1);
              continue;
            }
            if (remaining.startsWith(runText)) {
              subs.push({ text: runText, color: run.color });
              remaining = remaining.slice(runText.length);
              runQueue.shift();
            } else if (runText.startsWith(remaining)) {
              subs.push({ text: remaining, color: run.color });
              runQueue[0] = { text: runText.slice(remaining.length), color: run.color };
              remaining = '';
            } else break;
          }
          if (remaining) subs.push({ text: remaining, color: '000000' });
          return { ...it, subs };
        });
        const columnSplit = detectColumnSplit(items, pageWidth);
        const columnOf = (it: { x: number; width: number }): 'L' | 'R' | 'F' =>
          columnSplit === null ? 'F' : it.x + it.width <= columnSplit ? 'L' : it.x >= columnSplit ? 'R' : 'F';
        const sortedItems = [...items].sort((a, b) => b.y - a.y || a.x - b.x);
        sortedItems.forEach((it) => allSizes.push(it.size));
        totalChars += items.reduce((sum, it) => sum + it.str.length, 0);

        const rawLines: Line[] = [];
        for (const it of sortedItems) {
          const col = columnOf(it);
          // Group only within the same column, with a tight baseline
          // tolerance so a heading never merges with the next column's
          // first line a few points lower/higher.
          const line = rawLines.find(
            (l) => (l.column || 'F') === col && Math.abs(l.y - it.y) < Math.min(3.2, Math.max(1.8, it.size * 0.3))
          );
          const totalLen = Math.max(1, it.str.length);
          let charPos = 0;
          const segments: Segment[] = it.subs
            .filter((sub) => sub.text.length)
            .map((sub) => {
              const segX = it.x + (it.width * charPos) / totalLen;
              charPos += sub.text.length;
              const segEndX = it.x + (it.width * charPos) / totalLen;
              const strokeOverlaps = (u: UnderlineStroke) =>
                u.x2 - u.x1 < pageWidth * 0.55 &&
                Math.min(u.x2, segEndX) - Math.max(u.x1, segX) > (segEndX - segX) * 0.5;
              const underline = graphics.underlines.some(
                (u) => strokeOverlaps(u) && it.y - u.y > -1.5 && it.y - u.y < it.size * 0.4
              );
              const strike = graphics.underlines.some(
                (u) => strokeOverlaps(u) && u.y - it.y > it.size * 0.18 && u.y - it.y < it.size * 0.62
              );
              const segCenterX = (segX + segEndX) / 2;
              const linkUrl = linkRects.find(
                (r) => segCenterX >= r.x1 - 2 && segCenterX <= r.x2 + 2 && it.y >= r.y1 - 3 && it.y <= r.y2 + 3
              )?.url;
              return {
                x: segX,
                endX: segEndX,
                size: it.size,
                bold: it.bold,
                italic: it.italic,
                font: it.font,
                text: sub.text,
                color: sub.color,
                underline,
                strike,
                linkUrl,
                y: it.y,
              };
            });
          if (line) {
            line.segments.push(...segments);
            line.size = Math.max(line.size, it.size);
          } else {
            rawLines.push({
              y: it.y,
              x: it.x,
              endX: it.x + it.width,
              size: it.size,
              pageWidth,
              pageHeight,
              segments,
              text: '',
              column: col,
            });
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
          rawLines.filter((l) => l.text).flatMap((l) => (columnSplit === null ? splitColumns(l) : [l])),
          pageWidth
        );
        const pageChars = items.reduce((sum, it) => sum + it.str.length, 0);
        const images = await extractImages(pdfjs, page, pageWidth, pageHeight, vt, pageChars);
        pages.push({ lines, images, width: pageWidth, height: pageHeight });
      }

      if (totalChars < 20) {
        await pdf.destroy().catch(() => undefined);
        throw new Error(
          'No readable text was found in this PDF. It is probably a scanned image, and this tool does not include OCR, so it cannot read scanned pages. Try a PDF that contains real text, or run OCR on the scan first.'
        );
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
      // Keep a trailing page number as a placeholder so it can become a
      // real Word PAGE field instead of being stripped.
      const pageNumTemplate = (t: string) => t.replace(/\b\d+\s*$/, '\u0001').trim();
      for (const pg of pages) {
        pg.lines = pg.lines.filter((l) => {
          const isEdge = l.y > pg.height - 64 || l.y < 64;
          if (isEdge && repeated.has(norm(l.text))) {
            if (l.y > pg.height - 64 && !headerText) headerText = pageNumTemplate(l.text);
            if (l.y < 64 && !footerText) footerText = pageNumTemplate(l.text);
            return false;
          }
          return true;
        });
      }

      const {
        AlignmentType,
        BorderStyle,
        Document,
        ExternalHyperlink,
        Footer,
        Header,
        HeadingLevel,
        ImageRun,
        LevelFormat,
        Packer,
        PageBreak,
        PageNumber,
        PageOrientation,
        Paragraph,
        ShadingType,
        Table,
        TableCell,
        TableRow,
        Tab,
        TabStopType,
        TextRun,
        UnderlineType,
        WidthType,
      } = await import('docx');

      const runForSegment = (s: Segment, text: string, forceBold = false) => {
        const run = new TextRun({
          text,
          bold: s.bold || forceBold,
          italics: s.italic,
          font: s.font,
          color: s.color || '000000',
          underline: s.underline || s.linkUrl ? { type: UnderlineType.SINGLE } : undefined,
          strike: s.strike || undefined,
          size: Math.max(16, Math.min(72, Math.round(s.size * 2))),
        });
        return s.linkUrl ? new ExternalHyperlink({ link: s.linkUrl, children: [run] }) : run;
      };

      const runsFor = (line: Line, overrideText?: string) => {
        if (overrideText !== undefined) {
          const linked = line.segments.find((seg) => seg.linkUrl && overrideText.includes(seg.text.trim()));
          const first = linked || line.segments[0];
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
            const prev = cell.segments[i - 1];
            const wrappedLine = s.y !== undefined && prev.y !== undefined && Math.abs(s.y - prev.y) > 2;
            const gap = s.x - prev.endX;
            if ((wrappedLine || gap > s.size * 0.18) && !text.startsWith(' ')) text = ' ' + text;
          }
          return runForSegment(s, text, forceBold);
        });

      const children: any[] = [];
      const leftMargins = pages.flatMap((pg) => (pg.lines.length ? [Math.min(...pg.lines.map((l) => l.x))] : []));
      const docLeftMargin = leftMargins.length ? median(leftMargins) : 72;

      pages.forEach((pg, pageIndex) => {
        if (pageIndex > 0) children.push(new Paragraph({ children: [new PageBreak()] }));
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
          const numberedText = numberedItemText(line);
          const numbered = numberedText ? { 2: numberedText } : null;
          const allBold = line.segments.length > 0 && line.segments.every((seg) => seg.bold || !seg.text.trim());
          const isHeading =
            line.text.length < 140 &&
            !bullet &&
            (line.size >= bodySize * 1.3 || (allBold && line.size >= bodySize * 1.18)) &&
            // A numbered line at body size is a list item; a larger/bold
            // numbered line is a section heading and keeps its number.
            (!numbered || line.size >= bodySize * 1.18);

          // Table detection: consecutive lines whose cells align on shared
          // column x positions (form label/value rows, data tables).
          // Continuation lines with fewer cells (wrapped cell text) join too.
          let rowCells = !isHeading ? isTableRow(line, bodySize) : null;
          // Merged-cell table: a single-cell row (spanning all columns)
          // directly above aligned multi-cell rows starts the table.
          if (!rowCells && !isHeading && !bullet && !numbered && idx + 2 < lines.length) {
            const single = cellsForLine(line).filter((c) => c.text);
            const n1 = isTableRow(lines[idx + 1], bodySize);
            const n2 = isTableRow(lines[idx + 2], bodySize);
            if (
              single.length === 1 &&
              single[0].text.length < 80 &&
              n1 && n2 && n1.length >= 2 && rowsAlign(n1, n2) &&
              line.y - lines[idx + 1].y <= bodySize * 2.4 &&
              single[0].x >= n1[0].x - 14 &&
              single[0].x <= n1[n1.length - 1].x + 14
            ) {
              rowCells = single;
            }
          }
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
              if (BULLET.test(nl.text) || numberedItemText(nl)) break;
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
            if (tableLines.length >= 3 || (tableLines.length >= 2 && rowCells.length >= 2 && tableLines.every((t) => t.cells.every((c) => c.text.length < 60)))) {
              flush();
              colXs.sort((a, b) => a - b);
              const border = { style: BorderStyle.SINGLE, size: 4, color: 'B0B0B0' };
              const headerBold = tableLines[0].cells.length >= 2 && tableLines[0].cells.every((c) => c.segments.some((seg) => seg.bold));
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
            const listLevel = line.x > docLeftMargin + bodySize * 1.8 ? 1 : 0;
            children.push(
              new Paragraph({
                children: runsFor(line, itemText),
                bullet: bullet ? { level: listLevel } : undefined,
                numbering: numbered ? { reference: 'pdf-numbered-list', level: listLevel } : undefined,
                indent: { left: 540 + listLevel * 360, hanging: 270 },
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

      const edgeRuns = (template: string) => {
        const parts = template.split('\u0001');
        const runs: any[] = [];
        parts.forEach((part, i) => {
          if (part) runs.push(new TextRun({ text: part, size: 18, color: '666666' }));
          if (i < parts.length - 1) {
            runs.push(new TextRun({ children: [PageNumber.CURRENT], size: 18, color: '666666' }));
          }
        });
        return runs;
      };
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
                {
                  level: 1,
                  format: LevelFormat.DECIMAL,
                  text: '%2.',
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
              ? { default: new Header({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: edgeRuns(headerText) })] }) }
              : undefined,
            footers: footerText
              ? { default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: edgeRuns(footerText) })] }) }
              : undefined,
            children,
          },
        ],
      });
      const blob = await Packer.toBlob(doc);
      const outName = file.name.replace(/\.pdf$/i, '') + '.docx';
      const extractedText = pages
        .map((pg) => pg.lines.map((line) => line.text).join('\n'))
        .join('\n\n')
        .trim();
      onPage(pdf.numPages, pdf.numPages);
      const result: ReadyFile = {
        url: URL.createObjectURL(blob),
        outName,
        pages: pdf.numPages,
        text: extractedText,
      };
      await pdf.destroy().catch(() => undefined);
      return result;
  }

  async function convertAll() {
    const queue = items;
    if (!queue.length || working) return;
    setWorking(true);
    setNotice('');
    let done = 0;
    for (let i = 0; i < queue.length; i++) {
      const item = queue[i];
      if (item.ready) URL.revokeObjectURL(item.ready.url);
      updateItem(item.id, { status: 'working', ready: null, copied: false, message: '' });
      try {
        const ready = await convertOne(item.file, (current, total) =>
          setProgress({
            fileIndex: i + 1,
            totalFiles: queue.length,
            fileName: item.file.name,
            current,
            total,
          })
        );
        updateItem(item.id, { status: 'ready', ready, pageCount: ready.pages });
        done++;
      } catch (err: any) {
        updateItem(item.id, {
          status: 'error',
          message:
            err?.name === 'PasswordException'
              ? 'This PDF is password protected, so the browser cannot read it. Remove the password first, then convert the unlocked copy.'
              : err?.message ||
                'Something went wrong while reading this PDF. Try a smaller file, or a PDF with real text instead of scanned pages.',
        });
      }
    }
    setProgress(null);
    setWorking(false);
    setNotice(
      queue.length === 1
        ? done
          ? 'Your Word file is ready. Press Download Word file to save it.'
          : ''
        : `${done} of ${queue.length} files converted. Download each Word file with its own button — nothing downloads automatically.`
    );
  }

  function download(item: BatchItem) {
    if (!item.ready) return;
    const a = document.createElement('a');
    a.href = item.ready.url;
    a.download = item.ready.outName;
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  async function copyExtractedText(item: BatchItem) {
    if (!item.ready?.text) return;
    try {
      await navigator.clipboard.writeText(item.ready.text);
    } catch {
      const area = document.createElement('textarea');
      area.value = item.ready.text;
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      area.remove();
    }
    updateItem(item.id, { copied: true });
  }

  function convertAnother() {
    clearItems();
    inputRef.current?.click();
  }

  const anyReady = items.some((item) => item.ready);

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
      <div
        role="button"
        tabIndex={0}
        aria-label="Choose PDF files to convert to Word"
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') inputRef.current?.click(); }}
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          const picked = Array.from(e.dataTransfer.files || []);
          if (picked.length) chooseFiles(picked);
        }}
        className={`cursor-pointer rounded-2xl border-2 border-dashed p-10 text-center transition-colors ${dragOver ? 'border-gold bg-gold/10' : 'border-white/20 hover:border-gold/50'}`}
      >
        <p className="text-white text-lg font-semibold">Drop your PDFs here, or click to choose files</p>
        <p className="text-muted text-sm mt-2">
          Free, no sign-up, no watermark. Convert up to {MAX_BATCH_FILES} PDFs at once.
          Your files stay on your device and are never uploaded.
        </p>
      </div>

      <div className="mt-3 flex items-start gap-3 rounded-xl border border-gold/40 bg-gold/10 px-4 py-3">
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="mt-0.5 h-5 w-5 shrink-0 text-gold"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 22s8-3.6 8-10V5l-8-3-8 3v7c0 6.4 8 10 8 10z" />
          <path d="m9 11.5 2 2 4-4" />
        </svg>
        <p className="text-sm leading-relaxed text-white">
          <span className="font-semibold text-gold">Privacy proof:</span> works even if you
          disconnect internet after loading this page — 0 bytes uploaded. Conversion runs
          entirely in your browser.
        </p>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="application/pdf,.pdf"
        multiple
        className="hidden"
        onChange={(e) => {
          const picked = Array.from(e.target.files || []);
          if (picked.length) chooseFiles(picked);
          e.target.value = '';
        }}
      />

      {items.length > 0 && (
        <ul className="mt-4 space-y-3">
          {items.map((item) => (
            <li key={item.id} className="rounded-xl border border-white/10 bg-black/20 p-4">
              <p className="text-sm text-white">
                <span className="font-semibold">{item.file.name}</span>
                <span className="text-muted">
                  {' '}· {formatBytes(item.file.size)}
                  {item.pageCount !== null
                    ? ` · ${item.pageCount} page${item.pageCount === 1 ? '' : 's'}`
                    : ' · reading page count...'}
                </span>
              </p>
              {item.status === 'working' && (
                <p className="text-muted text-sm mt-2">Converting in your browser. Nothing is uploaded.</p>
              )}
              {item.status === 'error' && <p className="text-sm mt-2 text-red-400">{item.message}</p>}
              {item.status === 'ready' && item.ready && (
                <>
                  <p className="text-sm mt-2 text-green-300">
                    Ready: <span className="font-semibold">{item.ready.outName}</span> ({item.ready.pages} page{item.ready.pages === 1 ? '' : 's'})
                  </p>
                  <div className="mt-3 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => download(item)}
                      className="rounded-full bg-green-400 px-6 py-3 font-semibold text-black transition-opacity hover:opacity-90"
                    >
                      Download Word file
                    </button>
                    <button
                      type="button"
                      onClick={() => copyExtractedText(item)}
                      className="rounded-full border border-white/20 px-6 py-3 font-semibold text-white transition-colors hover:border-gold/60 hover:text-gold"
                    >
                      {item.copied ? 'Text copied' : 'Copy extracted text'}
                    </button>
                  </div>
                </>
              )}
            </li>
          ))}
        </ul>
      )}

      {items.length > 0 && !working && (
        <div className="mt-4 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={convertAll}
            className="rounded-full bg-gold px-6 py-3 font-semibold text-black transition-opacity hover:opacity-90"
          >
            {items.length === 1 ? 'Convert to Word' : `Convert ${items.length} files`}
          </button>
          {anyReady && (
            <button
              type="button"
              onClick={convertAnother}
              className="rounded-full border border-white/20 px-6 py-3 font-semibold text-white transition-colors hover:border-gold/60 hover:text-gold"
            >
              Convert another
            </button>
          )}
        </div>
      )}
      {working && (
        <>
          <button type="button" disabled className="mt-4 rounded-full bg-gold/50 px-6 py-3 font-semibold text-black">
            Converting...
          </button>
          {progress && (
            <div className="mt-4" aria-live="polite">
              <div className="flex justify-between text-sm text-muted">
                <span>
                  {progress.totalFiles > 1
                    ? `File ${progress.fileIndex} of ${progress.totalFiles} (${progress.fileName}) — `
                    : ''}
                  Reading page {progress.current} of {progress.total}
                </span>
                <span>{Math.round((progress.current / progress.total) * 100)}%</span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gold transition-all duration-300"
                  style={{ width: `${Math.round((progress.current / progress.total) * 100)}%` }}
                />
              </div>
            </div>
          )}
        </>
      )}

      {notice && <p className="text-muted text-sm mt-4">{notice}</p>}
      {anyReady && (
        <p className="text-muted text-sm mt-3">
          Nothing downloads until you press a Download button. Open each file in Word or Google
          Docs and check the layout before you share it.
        </p>
      )}
      <p className="text-muted text-sm mt-4 leading-relaxed">
        This tool keeps your structure as close as it can: headings, paragraphs, lists, bold text,
        font sizes, simple tables as real Word tables, two-column reading order, images, repeated
        headers and footers, rotated landscape pages, certificate background design, and page breaks. Honest limit: exact layout, complex tables and exact
        fonts are not copied, and scanned pages need OCR, which is not included. Check
        the Word file after download and tidy anything that moved.
      </p>
    </div>
  );
}
