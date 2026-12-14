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

/** An image stored in public/uploads. An empty src renders a placeholder. */
const image = z.object({
  src: z.string().default(''),
  alt: z.string().default(''),
  caption: z.string().optional(),
});

const link = z.object({
  label: z.string(),
  /** Subject pre-filled in the visitor's e-mail program. */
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
      phone: z.string(),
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
      image,
    }),
    services: z.object({
      eyebrow: z.string(),
      title: z.string(),
      items: z.array(
        z.object({ title: z.string(), text: z.string(), link }),
      ),
    }),
    project: z.object({
      eyebrow: z.string(),
      linkLabel: z.string(),
    }),
    founder: z.object({
      eyebrow: z.string(),
      name: z.string(),
      role: z.string(),
      bio: z.string(),
      photo: image,
      linkedinLabel: z.string(),
    }),
    contact: z.object({
      eyebrow: z.string(),
      title: z.string(),
      text: z.string(),
    }),
  }),
});

/**
 * Projects: src/content/projects/<lang>/<slug>.md
 * The same slug in both language folders = one project in two languages.
 */
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    /** Hidden from the website while true. */
    draft: z.boolean().default(false),
    /** Lower number = shown first. */
    order: z.number().default(1),
    type: z.string(),
    phase: z.string(),
    location: z.string(),
    scale: z.string(),
    summary: z.string(),
    heroImage: image,
    currentPhoto: image,
    map: image.extend({ attribution: z.string().optional() }),
    /** Only facts with verified: true are published. */
    facts: z
      .array(z.object({ label: z.string(), value: z.string(), verified: z.boolean().default(false) }))
      .default([]),
    status: z.object({
      heading: z.string(),
      lastStep: z.string(),
      openQuestion: z.string(),
      updated: z.coerce.date(),
    }),
    /** Future visualisations; each is labelled and dated on the page. */
    visualizations: z
      .array(image.extend({ date: z.coerce.date() }))
      .default([]),
    cta: z.object({ title: z.string(), link }),
    seo,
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
