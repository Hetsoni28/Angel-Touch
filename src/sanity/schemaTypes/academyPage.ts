import { defineArrayMember, defineField, defineType } from 'sanity'
import { ACADEMY_TEXT } from '../../lib/academyText'
import { altField } from './fields'

const captionField = defineField({
  name: 'caption',
  title: 'Caption (Optional)',
  type: 'string',
  description: 'A few words shown under the photo, e.g. "Mixing a clay mask, Course 2".',
  validation: (Rule) => Rule.max(90).warning('Short captions read best, under 90 characters.'),
})

const EMPTY = 'If empty, the usual text is shown.'
const ITALIC = 'The last word is shown in italics.'

/** The words and photos of the Academy page itself. Everything about one course is in that Academy Course. */
export const academyPage = defineType({
  name: 'academyPage',
  title: 'Academy Page (Words & Photos)',
  type: 'document',
  description: 'Keep only one of these.',
  groups: [
    { name: 'words', title: 'Words', default: true },
    { name: 'photos', title: 'Photos' },
  ],
  fields: [
    defineField({
      name: 'heading',
      title: 'Big heading',
      type: 'text',
      rows: 2,
      group: 'words',
      description: `The large line on the top photo. Press Enter for a new line. ${ITALIC} ${EMPTY}`,
      initialValue: ACADEMY_TEXT.heading,
      validation: (Rule) => Rule.max(70).warning('Over 70 letters can cover faces in the photo.'),
    }),
    defineField({
      name: 'h1',
      title: 'Line under the heading (important for Google)',
      type: 'string',
      group: 'words',
      description: `What you teach and where. ${EMPTY}`,
      initialValue: ACADEMY_TEXT.h1,
      validation: (Rule) => Rule.max(90).warning('Keep it under 90 letters.'),
    }),
    defineField({
      name: 'intro',
      title: 'Intro',
      type: 'text',
      rows: 3,
      group: 'words',
      description: EMPTY,
      initialValue: ACADEMY_TEXT.intro,
      validation: (Rule) => Rule.max(240).warning('Over 240 letters can cover faces in the photo.'),
    }),
    defineField({
      name: 'coursesHeading',
      title: 'Course list: heading',
      type: 'string',
      group: 'words',
      description: `${ITALIC} ${EMPTY}`,
      initialValue: ACADEMY_TEXT.coursesHeading,
    }),
    defineField({
      name: 'coursesIntro',
      title: 'Course list: text',
      type: 'string',
      group: 'words',
      description: `The number of courses is put in front by itself. ${EMPTY}`,
      initialValue: ACADEMY_TEXT.coursesIntro,
    }),
    defineField({
      name: 'roomsHeading',
      title: 'Treatment rooms: heading',
      type: 'string',
      group: 'words',
      description: `${ITALIC} ${EMPTY}`,
      initialValue: ACADEMY_TEXT.roomsHeading,
    }),
    defineField({
      name: 'roomsText',
      title: 'Treatment rooms: text',
      type: 'text',
      rows: 4,
      group: 'words',
      description: EMPTY,
      initialValue: ACADEMY_TEXT.roomsText,
    }),
    defineField({
      name: 'points',
      title: 'Treatment rooms: points',
      type: 'array',
      group: 'words',
      description: `Four looks best. Drag to change the order. ${EMPTY}`,
      initialValue: ACADEMY_TEXT.points.map((p) => ({ _type: 'point', ...p })),
      validation: (Rule) => Rule.max(6),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'point',
          fields: [
            defineField({ name: 'title', title: 'Title', type: 'string', validation: (Rule) => Rule.required() }),
            defineField({ name: 'text', title: 'Text', type: 'text', rows: 2 }),
            defineField({
              name: 'drawing',
              title: 'Drawing',
              type: 'string',
              initialValue: 'bowl',
              options: {
                list: [
                  { title: 'Mixing bowl', value: 'bowl' },
                  { title: 'Lamp and bowl', value: 'lamp' },
                  { title: 'Diploma', value: 'diploma' },
                  { title: 'Curtained room', value: 'curtain' },
                ],
              },
            }),
          ],
          preview: { select: { title: 'title', subtitle: 'text' } },
        }),
      ],
    }),
    defineField({
      name: 'roomsNote',
      title: 'Treatment rooms: small note beside the button',
      type: 'string',
      group: 'words',
      description: EMPTY,
      initialValue: ACADEMY_TEXT.roomsNote,
    }),
    defineField({
      name: 'galleryHeading',
      title: 'Photo gallery: heading',
      type: 'string',
      group: 'words',
      description: `Shows when there are photos in the gallery. ${ITALIC} ${EMPTY}`,
      initialValue: ACADEMY_TEXT.galleryHeading,
    }),
    defineField({
      name: 'heroPhoto',
      group: 'photos',
      title: 'Top photo',
      type: 'image',
      options: { hotspot: true },
      description: 'The large photo at the top of the Academy page. Use a wide, bright photo with the faces in the upper half, and set the focus point on them. If empty, the current photo stays.',
      fields: [altField],
    }),
    defineField({
      name: 'roomsPhoto',
      group: 'photos',
      title: 'Treatment room photo',
      type: 'image',
      options: { hotspot: true },
      description: 'Shown beside the treatment rooms text. An upright photo works best. If empty, the current photo stays.',
      fields: [altField],
    }),
    defineField({
      name: 'gallery',
      group: 'photos',
      title: 'Photos from the academy',
      type: 'array',
      description:
        'Students practising, the rooms, certificates. They show together near the end of the page, in this order: drag to change it. Ask before adding a photo where a student can be recognised.',
      options: { layout: 'grid' },
      of: [defineArrayMember({ type: 'image', options: { hotspot: true }, fields: [altField, captionField] })],
      validation: (Rule) => Rule.max(24).warning('Up to 24 photos keeps the page quick to open.'),
    }),
  ],
  preview: {
    select: { media: 'heroPhoto', first: 'gallery.0', photos: 'gallery' },
    prepare: ({ media, first, photos }) => {
      const n = photos ? Object.keys(photos).length : 0
      return { title: 'Academy page', subtitle: n ? `${n} in the gallery` : 'Keep only one of these', media: media ?? first }
    },
  },
})
