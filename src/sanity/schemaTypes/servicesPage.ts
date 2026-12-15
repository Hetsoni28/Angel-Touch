import { defineArrayMember, defineField, defineType } from 'sanity'
import { altField, captionField } from './fields'

/** Photos of the Services page itself. A service's own photos are in that Service Page. */
export const servicesPage = defineType({
  name: 'servicesPage',
  title: 'Services Page (Photos)',
  type: 'document',
  description: 'Keep only one of these. Everything here is optional.',
  fields: [
    defineField({
      name: 'heroPhoto',
      title: 'Top photo (Optional)',
      type: 'image',
      options: { hotspot: true },
      description:
        'The large photo at the top of the Services page. Use a wide, bright photo with the faces in the upper half, and set the focus point on them. If empty, the current photo stays.',
      fields: [altField],
    }),
    defineField({
      name: 'gallery',
      title: 'Photos from the studio (Optional)',
      type: 'array',
      options: { layout: 'grid' },
      of: [defineArrayMember({ type: 'image', options: { hotspot: true }, fields: [altField, captionField] })],
      description: 'Shown together under the services, in this order: drag to change it. If empty, this part is hidden.',
      validation: (Rule) => Rule.max(24).warning('Up to 24 photos keeps the page quick to open.'),
    }),
  ],
  preview: {
    select: { media: 'heroPhoto', first: 'gallery.0' },
    prepare: ({ media, first }) => ({ title: 'Services page', subtitle: 'Keep only one of these', media: media ?? first }),
  },
})
