import type { Locale } from '@/lib/i18n/locales';

export interface BlogAuthor {
  name: string;
  role: string;
  avatarInitials: string;
}

export type BlogBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'heading'; level: 2 | 3; text: string }
  | { type: 'list'; ordered?: boolean; items: string[] }
  | { type: 'quote'; text: string; cite?: string }
  | { type: 'callout'; tone: 'info' | 'success' | 'warning'; title: string; text: string }
  | { type: 'table'; head: string[]; rows: string[][] }
  | { type: 'checklist'; items: string[] }
  | { type: 'code'; language: string; code: string };

export interface BlogPost {
  slug: string;
  /**
   * The language the article is written in.
   *
   * Absent means English, so the ten articles that predate translation need no edit and
   * no article is filed under a language because a field was copied from its neighbour.
   *
   * Articles are not translations of one another. A French article answers a question
   * French applicants ask — whether to put a photo on a CV has one answer in Paris and
   * another in London — which is why there is no pairing here and no `hreflang` between
   * them. `TRANSLATED_PATHS` in `lib/i18n/locales.ts` records why an unpaired page is
   * better off claiming nothing.
   */
  locale?: Locale;
  title: string;
  /** Used verbatim as the meta description — keep to ~155 characters. */
  description: string;
  excerpt: string;
  category: string;
  tags: string[];
  publishedAt: string;
  updatedAt: string;
  readingMinutes: number;
  author: BlogAuthor;
  /** Rendered as an FAQPage JSON-LD block and an on-page accordion. */
  faq?: { question: string; answer: string }[];
  body: BlogBlock[];
  related: string[];
}
