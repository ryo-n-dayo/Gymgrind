import type { Metadata } from 'next'

export const locales = ['ja', 'en'] as const
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = 'ja'

export const siteUrl = 'https://gymgrind.vercel.app'
export const appStoreId = '6790394636'

// The picture for shares on social media, drawn by app/og.png/route.tsx
const shareImage = { url: '/og.png', width: 1200, height: 630, alt: 'Gymgrind — Workout logging for iPhone' }

// The pages of the site, for the sitemap
export const pagePaths = ['/', '/privacy', '/support'] as const

export const hasLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value)

// Japanese pages keep the unprefixed URLs they have always had (/privacy); English pages live under /en.
export const localePath = (locale: Locale, path: string) => (locale === defaultLocale ? path : path === '/' ? '/en' : `/en${path}`)

export function pageMetadata(locale: Locale, path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: localePath(locale, path),
      siteName: 'Gymgrind',
      locale: locale === 'ja' ? 'ja_JP' : 'en_US',
      type: 'website',
      images: [shareImage],
    },
    alternates: {
      canonical: localePath(locale, path),
      languages: { ja: localePath('ja', path), en: localePath('en', path), 'x-default': localePath(defaultLocale, path) },
    },
  }
}
