import type { BlogAuthor } from '@/types/blog';

/**
 * Editorial personas used as article bylines.
 *
 * These are in-house editorial identities, not individual contributors' personal
 * accounts — a byline here means the article was written and reviewed by the
 * CreateCVOnline editorial desk under that remit.
 */

export const editorialTeam: BlogAuthor = {
  name: 'The CreateCVOnline editorial team',
  role: 'CV writing desk',
  avatarInitials: 'CC',
};

export const hiringDesk: BlogAuthor = {
  name: 'Marcus Reid',
  role: 'Hiring practices editor',
  avatarInitials: 'MR',
};

export const regionalDesk: BlogAuthor = {
  name: 'Leila Fassi',
  role: 'Regional careers editor',
  avatarInitials: 'LF',
};

/**
 * The French-language byline.
 *
 * A team identity rather than another named persona: a French article signed "Marcus
 * Reid, Hiring practices editor" puts an English name and an English job title on a page
 * written for readers in France, which reads as a translated import — which is exactly
 * what these articles are not.
 */
export const redactionFr: BlogAuthor = {
  name: 'La rédaction CreateCVOnline',
  role: 'Conseils CV et candidature',
  avatarInitials: 'CC',
};

/**
 * The German-language byline, a team identity for the same reason as `redactionFr`: an
 * English name and job title on a page written for German applicants reads as an import.
 */
export const redaktionDe: BlogAuthor = {
  name: 'Die CreateCVOnline-Redaktion',
  role: 'Lebenslauf und Bewerbung',
  avatarInitials: 'CC',
};

/** The founder's own byline, for articles written personally. */
export const saadTriss: BlogAuthor = {
  name: 'Saad Triss',
  role: 'Founder, CreateCVOnline',
  avatarInitials: 'ST',
};

/**
 * Every byline an article can carry, by a stable key.
 *
 * Articles written in the admin console store the key rather than a copy of the author,
 * so renaming a desk here renames it on every article that uses it.
 */
export const BLOG_AUTHORS = {
  editorialTeam,
  hiringDesk,
  regionalDesk,
  redactionFr,
  redaktionDe,
  saadTriss,
} as const satisfies Record<string, BlogAuthor>;

export type BlogAuthorKey = keyof typeof BLOG_AUTHORS;
