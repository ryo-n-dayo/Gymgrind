import Link from 'next/link'
import { content } from '@/content'
import { localePath, type Locale } from '@/i18n'

export function Footer({ locale }: { locale: Locale }) {
  const t = content[locale].footer
  return (
    <footer className="site-footer">
      © 2026 Gymgrind · <Link href={localePath(locale, '/privacy')}>{t.privacy}</Link> ·{' '}
      <Link href={localePath(locale, '/support')}>{t.support}</Link>
    </footer>
  )
}
