import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'

// /og.png: the picture shown when a page is shared on X, LINE, Slack and so on (pageMetadata in i18n.ts points every page at it).
// It is drawn once at build time.
// The text is English only: the default font has no Japanese characters.
export const dynamic = 'force-static'

export async function GET() {
  const icon = await readFile(join(process.cwd(), 'src/assets/app-icon.png'))
  const iconSrc = `data:image/png;base64,${icon.toString('base64')}`
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          gap: 72,
          padding: '0 110px',
          background: 'linear-gradient(135deg, #12112f, #1c1b45)',
          color: '#f3f6ff',
        }}
      >
        <img src={iconSrc} width={300} height={300} alt="" style={{ borderRadius: 68, boxShadow: '0 30px 60px rgba(0, 0, 0, 0.45)' }} />
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 104, fontWeight: 800, letterSpacing: -4 }}>Gymgrind</div>
          <div style={{ marginTop: 8, fontSize: 42, fontWeight: 700, color: '#ff8a3d' }}>Workout logging for iPhone</div>
          <div style={{ marginTop: 28, fontSize: 30, color: '#aebbd1' }}>No account · On-device · No ads</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  )
}
