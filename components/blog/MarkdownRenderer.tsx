import type { ReactNode } from 'react';
import Link from 'next/link';
import ReactMarkdown, { type Components } from 'react-markdown';

interface MarkdownRendererProps {
  content: string;
}

type Block =
  | { type: 'table'; headers: string[]; rows: string[][] }
  | { type: 'checklist'; items: string[] }
  | { type: 'callout'; text: string }
  | { type: 'markdown'; text: string };

function splitBlocks(raw: string): Block[] {
  const normalized = raw.replace(/\r\n/g, '\n').trim();
  const lines = normalized.split('\n');
  const blocks: Block[] = [];
  let i = 0;
  let mdBuffer: string[] = [];

  const flushMd = () => {
    const text = mdBuffer.join('\n').trim();
    if (text) {
      blocks.push({ type: 'markdown', text });
    }
    mdBuffer = [];
  };

  while (i < lines.length) {
    const line = lines[i].trim();

    // Detect Markdown pipe table (header + separator |---|)
    if (
      line.startsWith('|') &&
      i + 1 < lines.length &&
      /^\|[\s:|-]+\|$/.test(lines[i + 1].trim())
    ) {
      flushMd();
      const parseRow = (rowLine: string) =>
        rowLine
          .trim()
          .replace(/^\|/, '')
          .replace(/\|$/, '')
          .split('|')
          .map((cell) => cell.trim());

      const headers = parseRow(line);
      i += 2; // skip header and separator
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        rows.push(parseRow(lines[i]));
        i++;
      }
      blocks.push({ type: 'table', headers, rows });
      continue;
    }

    // Detect checklist items (- [ ] ...)
    if (line.startsWith('- [ ] ')) {
      flushMd();
      const items: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('- [ ] ')) {
        items.push(lines[i].trim().slice(6).trim());
        i++;
      }
      blocks.push({ type: 'checklist', items });
      continue;
    }

    // Detect blockquote callout (> ...)
    if (line.startsWith('> ')) {
      flushMd();
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('> ')) {
        quoteLines.push(lines[i].trim().slice(2).trim());
        i++;
      }
      blocks.push({ type: 'callout', text: quoteLines.join(' ') });
      continue;
    }

    mdBuffer.push(lines[i]);
    i++;
  }

  flushMd();
  return blocks;
}

const markdownComponents: Components = {
  a: ({ href = '', children }: { href?: string; children?: ReactNode }) => {
    if (href.startsWith('/')) {
      return (
        <Link href={href} className="text-gold hover:text-gold-light underline underline-offset-2 transition-colors">
          {children}
        </Link>
      );
    }
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-gold hover:text-gold-light underline underline-offset-2 transition-colors"
      >
        {children}
      </a>
    );
  },
};

export default function MarkdownRenderer({ content }: MarkdownRendererProps) {
  const blocks = splitBlocks(content);

  return (
    <div className="prose-dark max-w-none space-y-4">
      {blocks.map((block, index) => {
        if (block.type === 'table') {
          return (
            <div key={index} className="my-6 overflow-x-auto rounded-2xl border border-white/10 bg-white/5">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-white/10 bg-gold/10">
                    {block.headers.map((header, hIdx) => (
                      <th key={hIdx} className="px-4 py-3 font-semibold text-white">
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {block.rows.map((row, rIdx) => (
                    <tr key={rIdx} className="border-b border-white/5 last:border-0">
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
          );
        }

        if (block.type === 'checklist') {
          return (
            <div key={index} className="my-6 glass-card p-6 border-gold/20">
              <ul className="!list-none !pl-0 space-y-2.5 !mb-0">
                {block.items.map((item, cIdx) => (
                  <li key={cIdx} className="flex items-start gap-3 text-sm text-muted">
                    <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 rounded border border-gold/50 bg-gold/10" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        }

        if (block.type === 'callout') {
          return (
            <div key={index} className="my-4 rounded-2xl border border-gold/30 bg-gold/5 p-5 text-sm leading-relaxed text-white/90">
              <ReactMarkdown components={markdownComponents}>{block.text}</ReactMarkdown>
            </div>
          );
        }

        return (
          <ReactMarkdown key={index} components={markdownComponents}>
            {block.text}
          </ReactMarkdown>
        );
      })}
    </div>
  );
}
