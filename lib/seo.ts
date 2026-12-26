import type { Metadata } from "next";

/** Set NEXT_PUBLIC_SITE_URL to your live address when you deploy. */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const pages = {
  "home": {
    "path": "/",
    "description": "HC ORIGINALS — the portfolio of Harshada Chandel: developer, designer and product manager."
  },
  "profiles": {
    "path": "/profiles/",
    "description": "Choose a side of Harshada Chandel's work to explore."
  },
  "developer": {
    "path": "/developer/",
    "description": "Harshada Chandel, AI/ML developer exploring intelligent systems, software engineering and emerging technology."
  },
  "designer": {
    "path": "/designer/",
    "description": "Harshada Chandel turns complex ideas into intuitive digital experiences through user-centred design."
  },
  "product-manager": {
    "path": "/product-manager/",
    "description": "Harshada Chandel connects users, technology and business thinking to build meaningful products."
  },
  "about": {
    "path": "/about/",
    "description": "About Harshada Chandel, the person behind HC ORIGINALS."
  },
  "projects": {
    "path": "/projects/",
    "description": "Featured projects by Harshada Chandel."
  },
  "cop-cultural": {
    "path": "/cop-cultural/",
    "description": "Cop Cultural: streetwear e-commerce website and mobile experience design."
  },
  "asr-aviation": {
    "path": "/asr-aviation/",
    "description": "ASR Aviation: aviation website and mobile application design."
  },
  "fundora": {
    "path": "/fundora/",
    "description": "Fundora: fintech investor and startup dashboard design."
  },
  "campus-adda": {
    "path": "/campus-adda/",
    "description": "Campus Adda: campus discovery and food ordering mobile app design."
  },
  "dunkel-braun": {
    "path": "/dunkel-braun/",
    "description": "Dunkel Braun: Shopify bakery website redesign and implementation."
  }
};

export function seo(key: keyof typeof pages, title: string): Metadata {
  const { path, description } = pages[key];
  return {
    metadataBase: new URL(siteUrl),
    title, description,
    alternates: { canonical: path },
    icons: { icon: "/icon.png", apple: "/icon.png" },
    openGraph: { title, description, url: path, siteName: "HC ORIGINALS", type: "website", images: ["/og.png"] },
    twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
  };
}
