/**
 * The article registry — exactly one line per article.
 *
 * Adding an article to the blog is two steps and no more:
 *
 *   1. create `content/blog/<slug>.ts` with a `BlogPost` as its default export;
 *   2. add one line below.
 *
 * Nothing else in the app needs to change: the index page, the sitemap-facing
 * helpers in `lib/blog.ts`, `generateStaticParams` and the related-post links all
 * read from `content/blog/index.ts`, which collects everything exported here.
 *
 * Order is irrelevant — `index.ts` sorts by publication date. Keep the lines
 * alphabetical so a missing article is obvious at a glance.
 */

export { default as accrocheCv } from './accroche-cv';
export { default as anschreiben } from './anschreiben';
export { default as atsCvGuide } from './ats-cv-guide';
export { default as ausbildungBewerbung } from './ausbildung-bewerbung';
export { default as bewerbungsfoto } from './bewerbungsfoto';
export { default as commonCvMistakes } from './common-cv-mistakes';
export { default as cvAlternance } from './cv-alternance';
export { default as cvExamplesByRole } from './cv-examples-by-role';
export { default as cvForInternationalJobs } from './cv-for-international-jobs';
export { default as cvForManagersAndExecutives } from './cv-for-managers-and-executives';
export { default as cvForMoroccoAndMena } from './cv-for-morocco-and-mena';
export { default as cvForSoftwareEngineers } from './cv-for-software-engineers';
export { default as cvForStudentsAndGraduates } from './cv-for-students-and-graduates';
export { default as cvFrancaisRegles } from './cv-francais-regles';
export { default as cvReconversion } from './cv-reconversion';
export { default as cvSansExperience } from './cv-sans-experience';
export { default as howToWriteAProfessionalCv } from './how-to-write-a-professional-cv';
export { default as howToWriteAProfessionalSummary } from './how-to-write-a-professional-summary';
export { default as kurzprofilLebenslauf } from './kurzprofil-lebenslauf';
export { default as lebenslaufAufbau } from './lebenslauf-aufbau';
export { default as lettreDeMotivation } from './lettre-de-motivation';
export { default as lueckenImLebenslauf } from './luecken-im-lebenslauf';
export { default as photoSurCv } from './photo-sur-cv';
