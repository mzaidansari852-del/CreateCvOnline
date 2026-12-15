import { describe, expect, it } from 'vitest';

import { createDefaultCustomization, createSampleCV } from '@/lib/cv/defaults';
import { CV_DOCUMENT_CSS } from '@/lib/cv/document-css';
import { languageLabel, skillLabel } from '@/lib/cv/format';
import { TEMPLATES, templateDefaults } from '@/lib/cv/template-registry';
import { renderCVHtml } from '@/lib/pdf/render';
import { contactHeading, setCvLanguage } from '@/lib/i18n/cv-labels';

/**
 * Regressions found by rendering every template with test CVs and reading the PDFs back.
 */
describe('level words follow the CV language', () => {
  it('translates skill and language levels', () => {
    expect(skillLabel('advanced', 'fr')).toBe('Avancé');
    expect(skillLabel('advanced', 'de')).toBe('Fortgeschritten');
    expect(skillLabel('advanced')).toBe('Advanced');
    expect(languageLabel('native', 'fr')).toBe('Langue maternelle');
    expect(languageLabel('native', 'de')).toBe('Muttersprache');
    expect(languageLabel('native', 'nl')).toBe('Moedertaal');
    expect(languageLabel('native')).toBe('Native / bilingual');
  });

  it('prints no English level word in a French CV, on any template', async () => {
    const english =
      /\b(Beginner|Elementary|Intermediate|Advanced|Native \/ bilingual|Full professional|Professional working|Limited working)\b/;
    for (const template of TEMPLATES) {
      const cv = setCvLanguage(createSampleCV(), 'fr');
      const html = await renderCVHtml({
        cv,
        customization: createDefaultCustomization({ ...templateDefaults(template) }),
      });
      const body = html.slice(html.indexOf('<body>'));
      expect(body, template.slug).not.toMatch(english);
    }
  });
});

describe('printed document', () => {
  it('says Kontakt in German and labels the page with the CV language', async () => {
    expect(contactHeading('de')).toBe('Kontakt');
    const cv = setCvLanguage(createSampleCV(), 'de');
    const html = await renderCVHtml({ cv, customization: createDefaultCustomization() });
    expect(html).toContain('<html lang="de">');
  });

  it('caps letter-spacing where PDF text extraction still reads whole words', async () => {
    // From 0.12em Chromium's PDF output is read back as "E D U C A T I O N".
    for (const template of TEMPLATES) {
      const html = await renderCVHtml({
        cv: createSampleCV(),
        customization: createDefaultCustomization({
          ...templateDefaults(template),
          headingCase: 'uppercase',
        }),
      });
      for (const [, value] of html.matchAll(/letter-spacing:\s*([\d.]+)em/g)) {
        expect(Number(value), template.slug).toBeLessThanOrEqual(0.1);
      }
    }
  });

  it('keeps a heading with its first entry, except beside it in a grid', () => {
    expect(CV_DOCUMENT_CSS).toContain('.cv-section-title + *');
    expect(CV_DOCUMENT_CSS).toContain('.cv-section[style*="display:grid"] .cv-section-title');
  });
});
