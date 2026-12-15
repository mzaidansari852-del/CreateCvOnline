import type { BlogBlock } from '@/types/blog';

/**
 * Text helpers for article bodies, with no dependency on the article collection.
 *
 * They live apart from `lib/blog.ts` so that client components — the admin editor's live
 * preview renders `BlogBody` in the browser — can use them without pulling every bundled
 * article into the client bundle along with them.
 */

/** Average adult reading speed for prose of this kind. Deliberately conservative. */
const WORDS_PER_MINUTE = 225;

/**
 * The minimal inline syntax article bodies may use: `[label](/path)`, `**strong**`
 * and `` `code` ``. `BlogBody` renders these; here they are stripped so that markup
 * never inflates a word count.
 */
export function stripInlineMarkup(text: string): string {
  return text
    .replace(/\[([^\]]+)\]\([^)\s]+\)/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1');
}

/** All human-readable text in a block, in reading order. */
export function blockText(block: BlogBlock): string {
  switch (block.type) {
    case 'paragraph':
      return block.text;
    case 'heading':
      return block.text;
    case 'list':
      return block.items.join(' ');
    case 'quote':
      return block.cite ? `${block.text} ${block.cite}` : block.text;
    case 'callout':
      return `${block.title} ${block.text}`;
    case 'table':
      return [...block.head, ...block.rows.flat()].join(' ');
    case 'checklist':
      return block.items.join(' ');
    case 'code':
      return block.code;
  }
}

export function countWords(body: BlogBlock[]): number {
  const text = stripInlineMarkup(body.map(blockText).join(' '));
  return text.split(/\s+/).filter((token) => /[\p{L}\p{N}]/u.test(token)).length;
}

/** Reading time is computed from the body — articles never hand-write it. */
export function estimateReadingMinutes(body: BlogBlock[]): number {
  return Math.max(1, Math.round(countWords(body) / WORDS_PER_MINUTE));
}

/** Lowercase ASCII words joined by hyphens: "Écrire un CV" → "ecrire-un-cv". */
export function slugify(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** URL slug for a category name, e.g. "ATS & applications" → "ats-applications". */
export function categorySlug(category: string): string {
  return slugify(category);
}

/** Anchor id for an in-article heading. Shared by `BlogBody` and the table of contents. */
export function headingId(text: string): string {
  return slugify(stripInlineMarkup(text));
}
