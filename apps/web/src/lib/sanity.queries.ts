import {groq} from 'next-sanity'

// ========================
// FRAGMENTS
// ========================

export const seoFragment = groq`
  seo {
    metaTitle,
    metaDescription,
    "ogImage": ogImage.asset->url
  }
`

export const authorFragment = groq`
  author-> {
    name,
    "slug": slug.current,
    "image": image.asset->url,
    bio
  }
`

export const sectionFragments = groq`
  _type == 'hero' => {
    _type,
    heading,
    subtitle,
    "image": image.asset->url,
    cta { heading, subtitle, buttonLabel, buttonUrl },
    secondaryCta { heading, subtitle, buttonLabel, buttonUrl }
  },
  _type == 'features' => {
    _type,
    heading,
    subtitle,
    featureList[] {
      title,
      description,
      icon
    }
  },
  _type == 'pricing' => {
    _type,
    heading,
    subtitle,
    plans[] {
      name,
      price,
      interval,
      description,
      features,
      highlighted,
      cta { heading, subtitle, buttonLabel, buttonUrl }
    }
  },
  _type == 'testimonial' => {
    _type,
    heading,
    testimonials[] {
      quote,
      name,
      role,
      company,
      "avatar": avatar.asset->url
    }
  },
  _type == 'cta' => {
    _type,
    heading,
    subtitle,
    buttonLabel,
    buttonUrl
  },
  _type == 'logoCloud' => {
    _type,
    heading,
    logos[] {
      name,
      "image": image.asset->url,
      url
    }
  },
  _type == 'faq' => {
    _type,
    heading,
    subtitle,
    items[] {
      question,
      answer
    }
  }
`

// ========================
// QUERIES
// ========================

export const pageBySlugQuery = groq`
  *[_type == "page" && slug.current == $slug][0] {
    title,
    "slug": slug.current,
    ${seoFragment},
    sections[] {
      ${sectionFragments}
    }
  }
`

export const allPagesQuery = groq`
  *[_type == "page" && defined(slug.current)][].slug.current
`

export const allPostsQuery = groq`
  *[_type == "post" && defined(slug.current)] | order(publishedAt desc) {
    title,
    "slug": slug.current,
    excerpt,
    "mainImage": mainImage.asset->url,
    publishedAt,
    ${authorFragment},
    categories[]->{title, "slug": slug.current}
  }
`

export const postBySlugQuery = groq`
  *[_type == "post" && slug.current == $slug][0] {
    title,
    "slug": slug.current,
    excerpt,
    "mainImage": mainImage.asset->url,
    body,
    publishedAt,
    ${authorFragment},
    categories[]->{title, "slug": slug.current},
    ${seoFragment}
  }
`

export const allPostSlugsQuery = groq`
  *[_type == "post" && defined(slug.current)][].slug.current
`
