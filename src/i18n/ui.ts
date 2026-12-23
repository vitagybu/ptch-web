/**
 * Fixed interface labels and URL scheme for both languages.
 * Editable content (texts, images, contacts) is in src/content/, not here.
 */
/** Company name shown in titles, footer and sharing. Change it here only. */
export const BRAND = 'Parqline';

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
    year: 'Období',
    client: 'Klient',
    location: 'Lokalita',
    scale: 'Rozsah',
    service: 'Naše služby',
    ourRole: 'Naše role',
    statusCurrent: 'Probíhající',
    statusCompleted: 'Realizované',
    featured: 'Projekty',
    gallery: 'Fotografie',
    partners: 'Spolupracujeme',
    projectsLead: 'Současné a realizované projekty společnosti Parqline v oblasti developmentu, investic a průmyslových nemovitostí.',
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
    formTopic: 'Téma',
    formName: 'Jméno a příjmení',
    formCompany: 'Firma',
    formOptional: '(nepovinné)',
    formEmail: 'E-mail',
    formMessage: 'Zpráva',
    formSubmit: 'Odeslat zprávu',
    formSending: 'Odesílám…',
    formPrivacy: 'Údaje z formuláře použijeme jen k odpovědi na vaši zprávu. Více v sekci',
    formSuccess: 'Děkujeme, zpráva byla odeslána. Ozveme se vám co nejdříve.',
    formInvalid: 'Vyplňte prosím jméno, platný e-mail a zprávu.',
    formError: 'Zprávu se nepodařilo odeslat. Zkuste to prosím za chvíli znovu.',
    thanksTitle: 'Děkujeme za zprávu',
    thanksText: 'Zpráva byla odeslána. Ozveme se vám co nejdříve.',
    notFoundTitle: 'Stránka nenalezena',
    notFoundText: 'Tato stránka neexistuje nebo byla přesunuta.',
    swipe: 'Posunout',
    copy: 'Kopírovat',
    copied: 'Zkopírováno',
  },
  en: {
    htmlLang: 'en',
    ogLocale: 'en_GB',
    skip: 'Skip to content',
    navAbout: 'About',
    navServices: 'Services',
    navProject: 'Project',
    navProjects: 'Projects',
    year: 'Period',
    client: 'Client',
    location: 'Location',
    scale: 'Scale',
    service: 'Our service',
    ourRole: 'Our role',
    statusCurrent: 'Ongoing',
    statusCompleted: 'Completed',
    featured: 'Projects',
    gallery: 'Photos',
    partners: 'Working with',
    projectsLead: 'Current and completed Parqline projects in development, investment and industrial real estate.',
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
    formTopic: 'Topic',
    formName: 'Full name',
    formCompany: 'Company',
    formOptional: '(optional)',
    formEmail: 'E-mail',
    formMessage: 'Message',
    formSubmit: 'Send message',
    formSending: 'Sending…',
    formPrivacy: 'We use the details from this form only to reply to your message. See our',
    formSuccess: 'Thank you, your message has been sent. We will get back to you soon.',
    formInvalid: 'Please fill in your name, a valid e-mail address and a message.',
    formError: 'Your message could not be sent. Please try again in a moment.',
    thanksTitle: 'Thank you for your message',
    thanksText: 'Your message has been sent. We will get back to you soon.',
    notFoundTitle: 'Page not found',
    notFoundText: 'This page does not exist or has been moved.',
    swipe: 'Swipe',
    copy: 'Copy',
    copied: 'Copied',
  },
} as const;

export const t = (lang: Lang) => ui[lang];

/** "3 fotografie", "6 fotografií", "1 photo", "4 photos". */
export const photoCount = (n: number, lang: Lang) =>
  lang === 'cs'
    ? `${n} ${n === 1 ? 'fotografie' : n < 5 ? 'fotografie' : 'fotografií'}`
    : `${n} ${n === 1 ? 'photo' : 'photos'}`;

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
  thanks: { cs: '/dekujeme/', en: '/en/thank-you/' },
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

/** Link to the contact form with the topic pre-filled (read by ContactForm). */
export function contactLink(lang: Lang, topic?: string) {
  const q = topic ? `?tema=${encodeURIComponent(topic)}` : '';
  return `${routes.home[lang]}${q}#${anchors.contact}`;
}

/** tel: link from a human-formatted number. */
export function tel(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, '')}`;
}
