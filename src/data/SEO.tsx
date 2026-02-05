import type { Metadata } from "next";

export interface SEOProps {
  title: string;
  description?: string;
  image?: string;
  url?: string;
}

export function generateMetadata(props: SEOProps): Metadata {
  const {
    title,
    description = "Showcasing premium projects and categories",
    image = "/og-image.jpg",
    url = "https://www.fidsor.com",
  } = props;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url,
      images: [{ url: image }],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
