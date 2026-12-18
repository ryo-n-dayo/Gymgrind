import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import '../globals.css'
import { content } from '@/content'
import { appStoreId, hasLocale, locales, siteUrl } from '@/i18n'

export const dynamicParams = false

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }))
}

export async function generateMetadata({ params }: LayoutProps<'/[lang]'>): Promise<Metadata> {
  const { lang } = await params
  if (!hasLocale(lang)) return {}
  return {
    metadataBase: new URL(siteUrl),
    title: content[lang].home.title,
    description: content[lang].home.description,
    itunes: { appId: appStoreId },
  }
}

export default async function RootLayout({ children, params }: LayoutProps<'/[lang]'>) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()
  // data-scroll-behavior: globals.css scrolls smoothly, and this tells Next.js not to animate the jump to the top when moving between pages
  return (
    <html lang={lang} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  )
}
