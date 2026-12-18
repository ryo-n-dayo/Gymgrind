import Link from 'next/link'
import { content } from '@/content'
import { localePath, locales, type Locale } from '@/i18n'

const languageNames: Record<Locale, string> = { ja: '日本語', en: 'English' }

export function Header({ locale, path }: { locale: Locale; path: string }) {
  const t = content[locale].header
  return (
    <header className="site-header">
      <Link className="brand" href={localePath(locale, '/')}>
        <span className="brand-mark">G</span>Gymgrind
      </Link>
      <div className="header-end">
        <nav className="site-nav" aria-label={t.menuLabel}>
          <Link href={localePath(locale, '/privacy')}>{t.privacy}</Link>
          <Link href={localePath(locale, '/support')}>{t.support}</Link>
        </nav>
        <LanguageSwitch locale={locale} path={path} />
      </div>
    </header>
  )
}

// A plain <a> rather than <Link>: Link would prefetch the ?lang= URL, and the proxy saves the language as soon as that URL is requested.
function LanguageSwitch({ locale, path }: { locale: Locale; path: string }) {
  return (
    <nav className="lang-switch" aria-label={content[locale].header.languageLabel}>
      {locales.map((option) => (
        <a
          key={option}
          href={`${localePath(option, path)}?lang=${option}`}
          hrefLang={option}
          lang={option}
          aria-current={option === locale ? 'true' : undefined}
        >
          {languageNames[option]}
        </a>
      ))}
    </nav>
  )
}
