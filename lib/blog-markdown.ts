import type { BlogBlock } from '@/types/blog';

/**
 * Turns the Markdown written in the admin editor into article blocks.
 *
 * Articles are stored and rendered as `BlogBlock[]`, never as HTML, so nothing typed in
 * the editor can inject markup into a public page. The admin writes Markdown because it is
 * quick to type; this parser maps the subset below onto the block types `BlogBody`
 * already renders, and anything it does not recognise becomes a plain paragraph.
 *
 *   ## Heading / ### Sub-heading      (a single `#` is read as `##`: the title is the h1)
 *   - item / * item                   bulleted list
 *   1. item                           numbered list
 *   - [ ] item / - [x] item           checklist
 *   > quote text                      quote; a last line starting with "— " is the source
 *   > [!info] Title                   callout (info, success or warning); the next
 *   > text…                           quoted lines are its text
 *   | a | b |  then  |---|---|        table, first row is the header
 *   ```lang … ```                     code block
 *
 * Inline: `[label](/path)`, `**bold**` and `` `code` `` — rendered by `BlogBody`.
 */

const CALLOUT = /^\[!(info|success|warning|tip|note)\]\s*(.*)$/i;

function isListLine(line: string): boolean {
  return /^\s*([-*+]|\d+[.)])\s+/.test(line);
}

function splitRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((cell) => cell.trim());
}

function isTableSeparator(line: string): boolean {
  return /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/.test(line);
}

export function markdownToBlocks(markdown: string): BlogBlock[] {
  const lines = markdown.replace(/\r\n?/g, '\n').split('\n');
  const blocks: BlogBlock[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i]!;
    const trimmed = line.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // Fenced code.
    const fence = /^```\s*([\w+-]*)\s*$/.exec(trimmed);
    if (fence) {
      const code: string[] = [];
      i++;
      while (i < lines.length && !/^```\s*$/.test(lines[i]!.trim())) code.push(lines[i++]!);
      i++; // closing fence (or end of input)
      blocks.push({ type: 'code', language: fence[1] || 'text', code: code.join('\n') });
      continue;
    }

    // Headings.
    const heading = /^(#{1,6})\s+(.+?)\s*#*$/.exec(trimmed);
    if (heading) {
      blocks.push({
        type: 'heading',
        level: heading[1]!.length >= 3 ? 3 : 2,
        text: heading[2]!,
      });
      i++;
      continue;
    }

    // Quotes and callouts.
    if (trimmed.startsWith('>')) {
      const quoted: string[] = [];
      while (i < lines.length && lines[i]!.trim().startsWith('>')) {
        quoted.push(lines[i]!.trim().replace(/^>\s?/, ''));
        i++;
      }
      const callout = CALLOUT.exec(quoted[0] ?? '');
      if (callout) {
        const kind = callout[1]!.toLowerCase();
        const tone = kind === 'success' || kind === 'warning' ? kind : 'info';
        blocks.push({
          type: 'callout',
          tone,
          title: callout[2]!.trim(),
          text: quoted.slice(1).filter(Boolean).join(' '),
        });
        continue;
      }
      const last = quoted[quoted.length - 1] ?? '';
      const cite = /^(—|--|-)\s+(.+)$/.exec(last);
      const body = (cite && quoted.length > 1 ? quoted.slice(0, -1) : quoted).filter(Boolean);
      blocks.push(
        cite && quoted.length > 1
          ? { type: 'quote', text: body.join(' '), cite: cite[2]! }
          : { type: 'quote', text: body.join(' ') },
      );
      continue;
    }

    // Tables: a row of pipes followed by a separator row.
    if (trimmed.startsWith('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1]!)) {
      const head = splitRow(trimmed);
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && lines[i]!.trim().startsWith('|')) {
        const cells = splitRow(lines[i]!);
        // Every row as wide as the header, so the table never renders ragged.
        rows.push(head.map((_, index) => cells[index] ?? ''));
        i++;
      }
      blocks.push({ type: 'table', head, rows });
      continue;
    }

    // Lists and checklists.
    if (isListLine(line)) {
      const items: string[] = [];
      const ordered = /^\s*\d+[.)]\s+/.test(line);
      let checklist = true;
      while (i < lines.length && isListLine(lines[i]!)) {
        let item = lines[i]!.replace(/^\s*([-*+]|\d+[.)])\s+/, '');
        i++;
        // A wrapped item continues on indented lines.
        while (i < lines.length && /^\s{2,}\S/.test(lines[i]!) && !isListLine(lines[i]!)) {
          item += ` ${lines[i]!.trim()}`;
          i++;
        }
        const box = /^\[( |x|X)\]\s+(.*)$/.exec(item);
        if (box) item = box[2]!;
        else checklist = false;
        items.push(item.trim());
      }
      blocks.push(
        checklist && !ordered
          ? { type: 'checklist', items }
          : ordered
            ? { type: 'list', ordered: true, items }
            : { type: 'list', items },
      );
      continue;
    }

    // Paragraph: consecutive plain lines.
    const text: string[] = [];
    while (i < lines.length) {
      const next = lines[i]!.trim();
      if (
        !next ||
        next.startsWith('#') ||
        next.startsWith('>') ||
        next.startsWith('```') ||
        isListLine(lines[i]!) ||
        (next.startsWith('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1]!))
      ) {
        break;
      }
      text.push(next);
      i++;
    }
    blocks.push({ type: 'paragraph', text: text.join(' ') });
  }

  return blocks;
}
