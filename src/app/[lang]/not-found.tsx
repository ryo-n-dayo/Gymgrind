import Link from 'next/link'

// Shown for any page that does not exist. Next.js does not give a not-found page the URL's language, so it speaks both.
export default function NotFound() {
  return (
    <>
      <header className="site-header">
        <Link className="brand" href="/">
          <span className="brand-mark">G</span>Gymgrind
        </Link>
      </header>
      <main className="legal-page">
        <p className="eyebrow">404</p>
        <h1 lang="ja">ページが見つかりません</h1>
        <p className="updated" lang="en">Page not found</p>
        <div className="not-found-links">
          <Link className="button" href="/" lang="ja">トップへ戻る</Link>
          <Link className="button" href="/en" lang="en">Back to home</Link>
        </div>
      </main>
    </>
  )
}
