import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { LOCALES } from '@/lib/i18n/locales';
import { SolidarityBanner } from '@/components/layout/SolidarityBanner';

/**
 * The solidarity bar: the language it speaks, and the two places it must not appear.
 *
 * The locale assertions go through the rendered component rather than reading the copy
 * table, for the reason `footer-locale.test.tsx` sets out at length — German copy that was
 * written, committed and never rendered, because the component asked `locale === 'fr'`.
 * A test that reads the table would have passed throughout.
 *
 * The exclusion assertions guard something with no visible symptom at all. `/print/[id]`
 * is what the PDF exporter drives Chromium through and `/template-preview/[slug]` is what
 * the preview generator screenshots; a bar rendered on either gets baked into exported
 * CVs and into all 56 template thumbnails. Nobody looks at those routes directly, so the
 * first report would be a user asking why their CV has a banner on it.
 */

const PATHS: Record<string, string> = {
  en: '/templates',
  fr: '/fr/modeles-de-cv',
  de: '/de/lebenslauf-vorlagen',
  nl: '/nl/cv-sjablonen',
};

const EXPECTED: Record<string, string> = {
  en: 'Free Palestine',
  fr: 'Palestine libre',
  de: 'Freies Palästina',
  nl: 'Vrij Palestina',
};

const pathname = vi.hoisted(() => ({ current: '/' }));
vi.mock('next/navigation', () => ({ usePathname: () => pathname.current }));

function renderAt(path: string) {
  pathname.current = path;
  return render(<SolidarityBanner />);
}

afterEach(cleanup);

describe('solidarity banner', () => {
  it.each(LOCALES)('speaks %s on a %s path', (locale) => {
    renderAt(PATHS[locale]!);
    expect(screen.getByText(EXPECTED[locale]!)).toBeTruthy();
  });

  it('shows on an ordinary page', () => {
    const { container } = renderAt('/pricing');
    expect(container.textContent).toContain('Free Palestine');
  });

  it.each([
    '/print/abc123',
    '/template-preview/modern-professional',
  ])('renders nothing on %s', (path) => {
    const { container } = renderAt(path);
    // Not "is hidden" — absent. The preview generator screenshots the DOM it is given.
    expect(container.innerHTML).toBe('');
  });

  it('draws the flag with its four colours', () => {
    const { container } = renderAt('/');
    const svg = container.querySelector('svg');
    expect(svg).toBeTruthy();
    const markup = svg!.outerHTML.toLowerCase();
    for (const colour of ['#000000', '#ffffff', '#007a3d', '#ce1126']) {
      expect(markup, `flag is missing ${colour}`).toContain(colour);
    }
    // The text carries the meaning, so the flag must not be announced a second time.
    expect(svg!.getAttribute('aria-hidden')).toBe('true');
  });

  it('is mounted in the root layout, where every route inherits it', () => {
    /*
     * The quiet one. Mounting it per-layout would leave any layout added later without it,
     * so it is mounted once at the root — and that single line is the whole reason "every
     * page" holds. If it moves, this says so.
     */
    const layout = readFileSync(join(process.cwd(), 'app/layout.tsx'), 'utf8');
    expect(layout).toContain('<SolidarityBanner />');
    expect(layout).toContain("from '@/components/layout/SolidarityBanner'");
  });
});
