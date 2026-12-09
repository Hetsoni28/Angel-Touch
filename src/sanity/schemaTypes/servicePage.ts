import { defineType, defineField, defineArrayMember } from 'sanity'
import { slugOptions, slugValidation, altField } from './fields'
import { CATEGORY_MAP } from '../../lib/treatmentCategories'

/**
 * A dedicated service page on the website: /services/<slug>.
 * The treatment list on the page comes live from the Treatments in the
 * categories chosen below; everything else on the page is edited here.
 */
export const servicePage = defineType({
  name: 'servicePage',
  title: 'Service Page',
  type: 'document',
  groups: [
    { name: 'content', title: 'Page content', default: true },
    { name: 'seo', title: 'Google / SEO' },
    { name: 'links', title: 'Menu, reviews & links' },
  ],
  fields: [
    defineField({
      name: 'name',
      title: 'Service name',
      type: 'string',
      group: 'content',
      description: 'Short name used in menus, cards and breadcrumbs, e.g. "Hair spa & keratin".',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Page address (slug)',
      type: 'slug',
      group: 'content',
      description: 'The page lives at angeltouch.in/services/<slug>. Changing it changes the address, so avoid changing it once the page is live.',
      options: slugOptions('name'),
      validation: slugValidation,
    }),
    defineField({
      name: 'order',
      title: 'Order on the Services page',
      type: 'number',
      group: 'content',
      description: '1 appears first.',
      validation: (Rule) => Rule.required().integer().min(1),
    }),
    defineField({
      name: 'h1',
      title: 'Main heading (H1)',
      type: 'string',
      group: 'content',
      description: 'Service + location, e.g. "Hair Spa & Keratin Treatments in Satellite, Ahmedabad". Important for Google.',
      validation: (Rule) => Rule.required().max(90),
    }),
    defineField({
      name: 'headline',
      title: 'Large headline',
      type: 'string',
      group: 'content',
      description: 'The big line under the heading. Its last word is shown in green italics.',
      validation: (Rule) => Rule.required().max(70),
    }),
    defineField({
      name: 'summary',
      title: 'One-line summary',
      type: 'string',
      group: 'content',
      description: 'Shown on the Services page card and in "You may also like".',
      validation: (Rule) => Rule.required().max(100),
    }),
    defineField({
      name: 'intro',
      title: 'Introduction (paragraphs)',
      type: 'array',
      group: 'content',
      of: [defineArrayMember({ type: 'text', rows: 4 })],
      description: 'Two or three short paragraphs: what the service is, and how Angel Touch does it. Only true facts; no medical promises.',
      validation: (Rule) => Rule.required().min(1).max(4),
    }),
    defineField({
      name: 'image',
      title: 'Photo',
      type: 'image',
      group: 'content',
      options: { hotspot: true },
      fields: [altField],
      description: 'Optional. Must not show other brands’ product labels.',
    }),
    defineField({
      name: 'title',
      title: 'Google title',
      type: 'string',
      group: 'seo',
      description: 'Shown in Google results; " | Angel Touch" is added automatically. Keep it under 46 characters.',
      validation: (Rule) => Rule.required().max(46).warning('Long titles get cut off in Google results.'),
    }),
    defineField({
      name: 'description',
      title: 'Google description',
      type: 'text',
      rows: 3,
      group: 'seo',
      description: 'Shown under the title in Google results. Up to 160 characters.',
      validation: (Rule) => Rule.required().max(160).warning('Google cuts descriptions after about 160 characters.'),
    }),
    defineField({
      name: 'serviceType',
      title: 'Service type (for Google)',
      type: 'string',
      group: 'seo',
      description: 'Plain service category, e.g. "Hair treatment", "Bridal makeup".',
    }),
    defineField({
      name: 'categories',
      title: 'Treatment categories to list',
      type: 'array',
      group: 'links',
      of: [defineArrayMember({ type: 'string' })],
      options: {
        list: Object.entries(CATEGORY_MAP).map(([value, title]) => ({ value, title })),
      },
      description: 'The page shows every Treatment in these categories as its menu.',
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: 'menuNote',
      title: 'Note under the menu',
      type: 'string',
      group: 'links',
      description: 'Optional, e.g. "We also do hair colouring; ask on WhatsApp."',
    }),
    defineField({
      name: 'reviews',
      title: 'Google reviews to quote (reviewer names)',
      type: 'array',
      group: 'links',
      of: [defineArrayMember({ type: 'string' })],
      description: 'Exact reviewer names from the website’s Guest reviews list, e.g. "Vidhi S.".',
    }),
    defineField({
      name: 'related',
      title: 'Related services ("You may also like")',
      type: 'array',
      group: 'links',
      of: [defineArrayMember({ type: 'reference', to: [{ type: 'servicePage' }] })],
      validation: (Rule) => Rule.max(3),
    }),
  ],
  orderings: [{ title: 'Order on the Services page', name: 'orderAsc', by: [{ field: 'order', direction: 'asc' }] }],
  preview: {
    select: { title: 'name', order: 'order', slug: 'slug.current', media: 'image' },
    prepare: ({ title, order, slug, media }) => ({
      title: `${order ? `${order}. ` : ''}${title || 'Untitled service'}`,
      subtitle: slug ? `/services/${slug}` : 'No address yet',
      media,
    }),
  },
})
