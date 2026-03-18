import { groq } from "next-sanity";

export const seoFragment = groq`
  seo {
    metaTitle,
    metaDescription,
    "ogImage": ogImage.asset->url
  }
`;

export const authorFragment = groq`
  author-> {
    name,
    "slug": slug.current,
    "image": image.asset->url,
    bio
  }
`;

export const portableTextFragment = groq`
  body[]{
    ...,
    _type == "image" => {
      ...,
      asset->{
        url,
        metadata {
          dimensions {
            width,
            height,
            aspectRatio
          }
        }
      }
    }
  }
`;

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
      _key,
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
      _key,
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
      _key,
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
      _key,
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
      _key,
      question,
      answer
    }
  }
`;

export const pageBySlugQuery = groq`
  *[_type == "page" && slug.current == $slug][0] {
    title,
    "slug": slug.current,
    ${seoFragment},
    sections[] {
      _key,
      ${sectionFragments}
    }
  }
`;

export const allPagesQuery = groq`
  *[_type == "page" && defined(slug.current)][].slug.current
`;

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
`;

export const postBySlugQuery = groq`
  *[_type == "post" && slug.current == $slug][0] {
    title,
    "slug": slug.current,
    excerpt,
    "mainImage": mainImage.asset->url,
    ${portableTextFragment},
    publishedAt,
    ${authorFragment},
    categories[]->{title, "slug": slug.current},
    ${seoFragment}
  }
`;

export const allPostSlugsQuery = groq`
  *[_type == "post" && defined(slug.current)][].slug.current
`;
