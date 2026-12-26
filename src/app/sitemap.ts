import type { MetadataRoute } from 'next'
import { CONFIG } from '@/content'

export const dynamic = 'force-static'

const legalPaths = [
  '/terms',
  '/support/slamshut',
  '/privacy-policies/animefilter',
  '/privacy-policies/lumenis',
  '/privacy-policies/oneiro',
  '/privacy-policies/plopiter',
  '/privacy-policies/reel',
  '/privacy-policies/slamshut',
  '/privacy-policies/spooky',
  '/privacy-policies/toyz',
  '/privacy-policies/ubb-orar/en',
  '/privacy-policies/ubb-orar/ro',
  '/privacy-policies/vivid'
]

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: CONFIG.url,
      images: CONFIG.apps.flatMap(app => app.shot ? [CONFIG.url + app.shot] : [])
    },
    ...legalPaths.map(path => ({ url: CONFIG.url + path }))
  ]
}
