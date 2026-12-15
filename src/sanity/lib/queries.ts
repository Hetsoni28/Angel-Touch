import { groq } from 'next-sanity'
import { SEO_PROJECTION } from '@/lib/seo'

export const ALL_PRODUCTS_QUERY = groq`
  *[_type == "product"] {
    _id,
    name,
    "slug": slug.current,
    "category": category->name,
    "imageUrl": images[0].asset->url,
    "description": description[0].children[0].text,
    featured
  } | order(name asc)
`

export const ALL_CATEGORIES_QUERY = groq`
  *[_type == "productCategory"] {
    _id,
    name,
    "slug": slug.current
  } | order(name asc)
`


export const ALL_TREATMENTS_QUERY = groq`
  *[_type == "treatment"] {
    _id,
    name,
    "slug": slug.current,
    category,
    subcategory,
    duration,
    featured,
    description
  } | order(name asc)
`

export const ALL_MASTERCLASSES_QUERY = groq`
  *[_type == "masterclass"] {
    _id,
    title,
    "slug": slug.current,
    "imageUrl": coalesce(image.asset->url, mainImage.asset->url),
    "imageAlt": coalesce(image.alt, mainImage.alt),
    shortDescription,
    date,
    time,
    type,
    duration,
    price,
    capacity,
    isCancelled,
    category,
    "completedPhotoUrl": completedPhoto.asset->url,
    "completedPhotoAlt": completedPhoto.alt,
    completedNote
  } | order(date asc)
`

export const MASTERCLASS_BY_SLUG_QUERY = groq`
  *[_type == "masterclass" && slug.current == $slug][0] {
    _id,
    title,
    "slug": slug.current,
    "imageUrl": coalesce(image.asset->url, mainImage.asset->url),
    "imageAlt": coalesce(image.alt, mainImage.alt),
    shortDescription,
    description,
    whatYouWillLearn,
    whatIsIncluded,
    date,
    time,
    duration,
    price,
    capacity,
    isCancelled,
    "completedPhotoUrl": completedPhoto.asset->url,
    "completedPhotoAlt": completedPhoto.alt,
    completedNote,
    seo { ${SEO_PROJECTION} }
  }
`
// NOTE: recording links are not in Sanity. They are in Supabase and only read
// server-side after an access check (src/lib/recordings.ts).

/** A photo with what the page needs to place it: size, focus point and a tiny blurred preview. */
const PHOTO = `
  "url": asset->url,
  alt,
  caption,
  "width": asset->metadata.dimensions.width,
  "height": asset->metadata.dimensions.height,
  "blur": asset->metadata.lqip,
  "x": hotspot.x,
  "y": hotspot.y
`

export const ACADEMY_PAGE_QUERY = groq`
  *[_type == "academyPage"] | order(_updatedAt desc)[0] {
    heading, h1, intro, coursesHeading, coursesIntro, roomsHeading, roomsText, roomsNote, galleryHeading,
    points[] { drawing, title, text },
    heroPhoto { ${PHOTO} },
    roomsPhoto { ${PHOTO} },
    gallery[] { ${PHOTO} }
  }
`

export const ALL_ACADEMY_COURSES_QUERY = groq`
  *[_type == "academyCourse" && defined(name) && defined(num)] {
    _id,
    num,
    name,
    shortLabel,
    "slug": slug.current,
    group,
    categoryKey,
    duration,
    description,
    syllabus,
    subModules[]{ title, topics },
    photo { ${PHOTO} },
    gallery[] { ${PHOTO} },
    price,
    featured
  }
`

export const SERVICE_PAGES_QUERY = groq`
  *[_type == "servicePage" && defined(slug.current) && defined(name)] | order(order asc) {
    name,
    "slug": slug.current,
    title,
    description,
    h1,
    headline,
    summary,
    intro,
    categories,
    menuNote,
    image { ${PHOTO} },
    gallery[] { ${PHOTO} },
    reviews,
    "related": related[]->slug.current,
    serviceType
  }
`

export const SERVICES_PAGE_QUERY = groq`
  *[_type == "servicesPage"] | order(_updatedAt desc)[0] {
    heroPhoto { ${PHOTO} },
    gallery[] { ${PHOTO} }
  }
`

export const TREATMENT_MENU_QUERY = groq`
  *[_type == "treatment" && defined(name)] | order(name asc) {
    "id": _id,
    name,
    category,
    duration,
    description,
    keywords,
    photo { ${PHOTO} }
  }
`
