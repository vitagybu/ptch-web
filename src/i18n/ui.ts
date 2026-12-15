/**
 * Fixed interface labels and URL scheme for both languages.
 * Editable content (texts, images, contacts) is in src/content/, not here.
 */
export const languages = { cs: 'Čeština', en: 'English' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'cs';

export const ui = {
  cs: {
    htmlLang: 'cs',
    ogLocale: 'cs_CZ',
    skip: 'Přeskočit na obsah',
    navAbout: 'O nás',
    navServices: 'Činnosti',
    navProject: 'Projekt',
    navProjects: 'Projekty',
    illustrationPraha: 'Praha',
    illustrationOlomouc: 'Olomouc',
    year: 'Období',
    client: 'Klient',
    location: 'Lokalita',
    scale: 'Rozsah',
    service: 'Naše služby',
    ourRole: 'Naše role',
    statusCurrent: 'Probíhající',
    statusCompleted: 'Realizované',
    featured: 'Hlavní projekt',
    gallery: 'Lokalita',
    partners: 'Spolupracujeme',
    projectsLead: 'Současné a realizované projekty PT.CH v oblasti developmentu, investic a průmyslových nemovitostí.',
    references: 'Další projekty a reference',
    navContact: 'Kontakt',
    menu: 'Menu',
    close: 'Zavřít',
    mainNav: 'Hlavní navigace',
    langNav: 'Jazyk',
    phone: 'Telefon',
    email: 'E-mail',
    photoPending: 'Fotografie bude doplněna',
    updated: 'Aktualizováno',
    lastStep: 'Poslední potvrzený krok',
    openQuestion: 'Otevřená otázka',
    visualization: 'Vizualizace',
    visualizationNote: 'Ilustrativní vizualizace, stav k',
    keyFacts: 'Základní údaje',
    site: 'Lokalita',
    privacy: 'Ochrana osobních údajů',
    ico: 'IČO',
    dic: 'DIČ',
    backHome: 'Zpět na hlavní stránku',
    projectsTitle: 'Projekty',
    notFoundTitle: 'Stránka nenalezena',
    notFoundText: 'Tato stránka neexistuje nebo byla přesunuta.',
  },
  en: {
    htmlLang: 'en',
    ogLocale: 'en_GB',
    skip: 'Skip to content',
    navAbout: 'About',
    navServices: 'Services',
    navProject: 'Project',
    navProjects: 'Projects',
    illustrationPraha: 'Prague',
    illustrationOlomouc: 'Olomouc',
    year: 'Period',
    client: 'Client',
    location: 'Location',
    scale: 'Scale',
    service: 'Our service',
    ourRole: 'Our role',
    statusCurrent: 'Ongoing',
    statusCompleted: 'Completed',
    featured: 'Main project',
    gallery: 'Location',
    partners: 'Working with',
    projectsLead: 'Current and completed PT.CH projects in development, investment and industrial real estate.',
    references: 'Other projects and references',
    navContact: 'Contact',
    menu: 'Menu',
    close: 'Close',
    mainNav: 'Main navigation',
    langNav: 'Language',
    phone: 'Phone',
    email: 'E-mail',
    photoPending: 'Photo coming soon',
    updated: 'Updated',
    lastStep: 'Last confirmed step',
    openQuestion: 'Open question',
    visualization: 'Visualisation',
    visualizationNote: 'Illustrative visualisation as of',
    keyFacts: 'Key facts',
    site: 'Site',
    privacy: 'Privacy policy',
    ico: 'Company ID',
    dic: 'VAT ID',
    backHome: 'Back to home page',
    projectsTitle: 'Projects',
    notFoundTitle: 'Page not found',
    notFoundText: 'This page does not exist or has been moved.',
  },
} as const;

export const t = (lang: Lang) => ui[lang];

/** Names of the four service areas, used on project cards. */
export const categories = {
  'development-management': { cs: 'Řízení developerských projektů', en: 'Development Management' },
  'own-investments': { cs: 'Vlastní investice', en: 'Own Investments' },
  brokerage: { cs: 'Zprostředkování průmyslových nemovitostí', en: 'Industrial Real Estate Brokerage' },
  'tenant-representation': { cs: 'Zastupování nájemců a řízení fit-outu', en: 'Tenant Representation & Fit-Out Management' },
} as const;

/** URL scheme. Keep CZ and EN paths in sync here only. */
export const routes = {
  home: { cs: '/', en: '/en/' },
  projects: { cs: '/projekty/', en: '/en/projects/' },
  project: (slug: string) => ({ cs: `/projekty/${slug}/`, en: `/en/projects/${slug}/` }),
  privacy: { cs: '/ochrana-soukromi/', en: '/en/privacy/' },
} as const;

/** Section anchors on the home page (stable in both languages). */
export const anchors = {
  about: 'o-nas',
  services: 'cinnosti',
  projects: 'projekty',
  contact: 'kontakt',
} as const;

export function formatDate(date: Date, lang: Lang) {
  return new Intl.DateTimeFormat(lang === 'cs' ? 'cs-CZ' : 'en-GB', {
    day: 'numeric',
    month: lang === 'cs' ? 'numeric' : 'long',
    year: 'numeric',
  }).format(date);
}

/** mailto: link with a pre-filled subject. */
export function mailto(email: string, subject?: string) {
  return subject ? `mailto:${email}?subject=${encodeURIComponent(subject)}` : `mailto:${email}`;
}

/** tel: link from a human-formatted number. */
export function tel(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, '')}`;
}
