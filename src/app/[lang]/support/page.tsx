import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { CopyEmail } from '@/components/copy-email'
import { Faq } from '@/components/faq'
import { Footer } from '@/components/footer'
import { Header } from '@/components/header'
import { content, supportEmail } from '@/content'
import { hasLocale, pageMetadata } from '@/i18n'

export async function generateMetadata({ params }: PageProps<'/[lang]/support'>): Promise<Metadata> {
  const { lang } = await params
  if (!hasLocale(lang)) return {}
  return pageMetadata(lang, '/support', content[lang].support.title, content[lang].support.description)
}

export default async function SupportPage({ params }: PageProps<'/[lang]/support'>) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()
  const t = content[lang].support
  return (
    <>
      <Header locale={lang} path="/support" />
      <main className="legal-page">
        <p className="eyebrow">Support</p>
        <h1>{t.heading}</h1>
        <p className="updated">{t.intro}</p>
        <div className="support-card">
          <h2>{t.contactHeading}</h2>
          <p>{t.contactBody}</p>
          <CopyEmail email={supportEmail} copyLabel={t.copyButton} copiedLabel={t.copiedLabel} />
        </div>
        <Faq items={t.faq} />
      </main>
      <Footer locale={lang} />
    </>
  )
}
