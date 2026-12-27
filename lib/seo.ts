import type { Metadata } from "next"

export const SITE_URL = "https://www.heycella.com"
export const SITE_NAME = "CELLA"
export const SITE_DESCRIPTION =
  "I’m Marcella Bava, the Sydney creator behind CELLA. I make food and travel content for businesses that take socials seriously. See my work with Merivale, KitchenAid and Placemaking NSW."

export const DEFAULT_SOCIAL_IMAGE = {
  url: "/share-image",
  alt: "CELLA. Content that books. For businesses that take socials seriously.",
  width: 1200,
  height: 630,
}

type PageMetadata = {
  title: string
  description: string
  path: string
  image?: string
  imageAlt?: string
}

export function createPageMetadata({ title, description, path, image, imageAlt }: PageMetadata): Metadata {
  const socialImage = image ? { url: image, alt: imageAlt ?? title } : DEFAULT_SOCIAL_IMAGE

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_AU",
      siteName: SITE_NAME,
      url: path,
      title,
      description,
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [socialImage],
    },
  }
}
