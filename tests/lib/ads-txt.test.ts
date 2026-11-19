import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import { describe, expect, it } from 'vitest';

/**
 * `/ads.txt`, and the two ways it silently stops working.
 *
 * AdSense verifies a site by fetching `https://<domain>/ads.txt` and looking for the
 * publisher line. Nothing in the product reads this file, no page links to it and no user
 * ever sees it — so if it is moved, reformatted or routed through something that answers
 * with a redirect, the only symptom is that approval quietly never happens, weeks later,
 * with no error anywhere.
 *
 * Both failure modes are checked here: the file's content, and its exemption from the proxy.
 */

const root = process.cwd();
const read = (path: string) => readFileSync(join(root, path), 'utf8');

/** The publisher id Google issued for this site. Wrong digits read as "not your site". */
const PUBLISHER = 'pub-2218703411357265';

describe('ads.txt', () => {
  it('is served from the site root', () => {
    // `public/` is what Next serves verbatim at `/`. Anywhere else and the fetch 404s.
    expect(existsSync(join(root, 'public/ads.txt'))).toBe(true);
  });

  it('carries the publisher line in the format the spec requires', () => {
    const text = read('public/ads.txt');
    const line = text
      .split('\n')
      .map((l) => l.trim())
      .find((l) => l.includes(PUBLISHER));

    expect(line, `no line mentioning ${PUBLISHER}`).toBeTruthy();
    /*
     * `<domain>, <publisher id>, <relationship>, <certification authority id>` — the four
     * comma-separated fields of the IAB ads.txt spec. A missing field or a stray character
     * makes the line unparseable, and an unparseable line is treated as absent.
     */
    const fields = (line as string).split(',').map((f) => f.trim());
    expect(fields).toEqual([
      'google.com',
      PUBLISHER,
      'DIRECT',
      'f08c47fec0942fa0',
    ]);
  });

  it('ends with a newline and holds nothing else', () => {
    const text = read('public/ads.txt');
    expect(text.endsWith('\n')).toBe(true);
    // Any future line is fine, but a stray BOM or HTML would break parsing outright.
    expect(text.startsWith('google.com')).toBe(true);
    expect(text).not.toContain('<');
  });

  it('is exempt from the proxy, like robots.txt and sitemap.xml', () => {
    /*
     * The quiet one. The proxy sets a locale cookie and can 308 a path it recognises; a
     * verifier that asked for plain text and got a redirect simply records a failure. The
     * matcher is a negative lookahead, so the filename has to appear inside it.
     */
    const proxy = read('proxy.ts');
    const matcher = /matcher:\s*\[([\s\S]*?)\]/.exec(proxy)?.[1] ?? '';
    expect(matcher).toContain('ads.txt');
    // The two it rides along with, as a check that this assertion is reading the right list.
    expect(matcher).toContain('robots.txt');
    expect(matcher).toContain('sitemap.xml');
  });
});
