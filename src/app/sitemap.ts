import type { MetadataRoute } from 'next'
import { localePath, locales, pagePaths, siteUrl } from '@/i18n'

const url = (path: string) => new URL(path, siteUrl).href

// Every page in both languages, each pointing at its other-language version
export default function sitemap(): MetadataRoute.Sitemap {
  return locales.flatMap((locale) =>
    pagePaths.map((path) => ({
      url: url(localePath(locale, path)),
      alternates: { languages: Object.fromEntries(locales.map((other) => [other, url(localePath(other, path))])) },
    })),
  )
}
