import type { Metadata } from "next";
import { SITE_URL, siteConfig } from "@/lib/site";

type PageMetadata = {
  title: string;
  description: string;
  path: string;
};

export function createPageMetadata({
  title,
  description,
  path,
}: PageMetadata): Metadata {
  const url = `${SITE_URL}${path}`;

  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: siteConfig.name,
      locale: "en_CA",
      type: "website",
      images: [
        {
          url: `${SITE_URL}/images/og/og-image.svg`,
          width: 1200,
          height: 630,
          alt: `${siteConfig.name} website preview image`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${SITE_URL}/images/og/og-image.svg`],
    },
  };
}
