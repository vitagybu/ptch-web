/**
 * Content model of the site.
 *
 * Every text and image an editor may change lives in src/content/ as YAML or
 * Markdown and is validated here at build time. The admin at /admin/ (Sveltia
 * CMS, configured in public/admin/config.yml) edits exactly these files, so
 * when a field is added here it must be added there too.
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** The four service areas. Labels are in src/i18n/ui.ts (`categories`). */
export const CATEGORIES = [
  'development-management',
  'own-investments',
  'brokerage',
  'tenant-representation',
] as const;
const category = z.enum(CATEGORIES);

/** An image stored in public/uploads. An empty src renders a placeholder. */
const image = z.object({
  src: z.string().default(''),
  alt: z.string().default(''),
  caption: z.string().optional(),
});

const link = z.object({
  label: z.string(),
  /** Topic pre-filled in the contact form. */
  emailSubject: z.string().optional(),
});

const seo = z.object({
  title: z.string(),
  description: z.string(),
  /** Image shown when the page is shared (1200 × 630 px). */
  ogImage: z.string().optional(),
});

/** Language-independent company data: contacts, legal details. */
const settings = defineCollection({
  loader: glob({ pattern: 'site.yaml', base: './src/content/settings' }),
  schema: z.object({
    person: z.object({
      name: z.string(),
      /** Leave empty to hide the phone number everywhere. */
      phone: z.string().default(''),
      email: z.string(),
      linkedin: z.string().default(''),
    }),
    company: z.object({
      legalName: z.string(),
      ico: z.string().default(''),
      dic: z.string().default(''),
      address: z.string().default(''),
      register: z.string().default(''),
    }),
  }),
});

/** Home page, one file per language: src/content/home/cs.yaml, en.yaml */
const home = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/home' }),
  schema: z.object({
    seo,
    hero: z.object({
      eyebrow: z.string(),
      title: z.string(),
      lead: z.string(),
      primaryCta: z.string(),
      secondaryCta: z.string(),
      /** Company principles shown under the title (optional, empty = hidden). */
      principles: z.array(z.string()).default([]),
      /** Photos under the ink-blue intro (optional, empty = plain ink blue). */
      slides: z.array(z.object({ src: z.string(), alt: z.string().default('') })).default([]),
    }),
    /** What we do: two groups of services side by side, no buttons. */
    services: z.object({
      eyebrow: z.string(),
      title: z.string(),
      pillars: z.array(
        z.object({
          title: z.string(),
          text: z.string(),
          /** The individual services of the group, one line each. */
          items: z.array(z.string()).default([]),
        }),
      ),
      /** Short sentence under both groups (optional). */
      note: z.string().optional(),
    }),
    projects: z.object({
      eyebrow: z.string(),
      title: z.string(),
      featuredLinkLabel: z.string(),
      allLinkLabel: z.string(),
    }),
    /** Partner companies with logos (logo optional: the name is shown instead). */
    partners: z
      .object({
        eyebrow: z.string(),
        title: z.string(),
        items: z
          .array(
            z.object({
              name: z.string(),
              role: z.string().default(''),
              url: z.string().default(''),
              logo: z.string().default(''),
            }),
          )
          .default([]),
      })
      .optional(),
    about: z.object({
      eyebrow: z.string(),
      title: z.string(),
      /** Paragraphs separated by an empty line. */
      text: z.string(),
      name: z.string(),
      role: z.string(),
      photo: image,
      careerLabel: z.string(),
      career: z.array(z.string()).default([]),
      linkedinLabel: z.string(),
    }),
    contact: z.object({
      eyebrow: z.string(),
      title: z.string(),
      text: z.string().optional(),
      /** Photo under ink blue behind the contact section (optional). */
      photo: z.object({ src: z.string().default(''), alt: z.string().default('') }).optional(),
    }),
  }),
});

/**
 * Projects and references: src/content/projects/<lang>/<slug>.md
 * The same slug in both language folders = one project in two languages.
 * `hasPage: true` gives the project its own detail page; the others are
 * listed with their key facts on the Projects page.
 */
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    /** Hidden from the website while true. */
    draft: z.boolean().default(false),
    /** Lower number = shown first. */
    order: z.number().default(10),
    /** Highlighted on the home page and at the top of the Projects page. */
    featured: z.boolean().default(false),
    hasPage: z.boolean().default(false),
    category,
    status: z.enum(['current', 'completed']),
    years: z.string(),
    client: z.string().optional(),
    location: z.string(),
    /** Order-of-magnitude size, e.g. "approx. 150 apartments". */
    scale: z.string().optional(),
    summary: z.string(),
    /** What the company did on the project. */
    ourRole: z.string().optional(),
    /** E.g. "Experience of the founder before the company". */
    note: z.string().optional(),
    image: image.default({ src: '', alt: '' }),

    // Detail page only
    phase: z.string().optional(),
    facts: z
      .array(z.object({ label: z.string(), value: z.string(), verified: z.boolean().default(false) }))
      .default([]),
    gallery: z.array(image).default([]),
    visualizations: z
      .object({
        /** Shown while there are no visualisations, e.g. "V přípravě". */
        pendingText: z.string().default(''),
        items: z.array(image.extend({ date: z.coerce.date() })).default([]),
      })
      .default({ pendingText: '', items: [] }),
    partners: z
      .array(z.object({ role: z.string(), name: z.string(), url: z.string().default(''), logo: z.string().default('') }))
      .default([]),
    cta: z.object({ title: z.string(), link }).optional(),
    seo: seo.optional(),
  }),
});

/** Simple text pages (privacy policy): src/content/pages/<lang>/<slug>.md */
const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    updated: z.coerce.date(),
  }),
});

export const collections = { settings, home, projects, pages };
