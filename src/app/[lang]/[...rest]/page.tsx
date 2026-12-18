import { notFound } from 'next/navigation'

// Catches every URL under /ja or /en that has no page, so it gets app/[lang]/not-found.tsx (with the site's look) instead of Next.js's plain 404
export default function UnknownPage() {
  notFound()
}
