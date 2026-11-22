'use client'

import { useState } from 'react'

// mailto: opens the visitor's default mail app (e.g. Outlook on Windows), so the address is shown as text with a copy button instead.
export function CopyEmail({ email, copyLabel, copiedLabel }: { email: string; copyLabel: string; copiedLabel: string }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try { await navigator.clipboard.writeText(email) } catch { return }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }
  return <div className="copy-email"><code>{email}</code><button type="button" className="button" onClick={copy} aria-live="polite">{copied ? copiedLabel : copyLabel}</button></div>
}
