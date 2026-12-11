// app/robots.ts
import type { MetadataRoute } from 'next'

const SITE_URL = process.env.NEXT_PUBLIC_URL || 'https://courrier.mesupres.mg'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/api/',
          '/message/',   // Pages privées / authentifiée
        ],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}