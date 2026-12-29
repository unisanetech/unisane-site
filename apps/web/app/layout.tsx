import { SectionButton } from '@/components/shared/section-button'
import localFont from 'next/font/local'
import { SiteHeader } from '@/components/layouts/main-header'
import { SiteFooter } from '@/components/layouts/footer'
import { siteMetadata } from '@/lib/seo/config'
import './globals.css'

const geist = localFont({
  src: './fonts/geist.woff2',
  weight: '100 900',
  display: 'swap',
})
export const metadata = siteMetadata

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en-IN">
      <head>
        {/* eslint-disable-next-line @next/next/no-css-tags -- POS and the main site load the same public stylesheet. */}
        <link
          rel="stylesheet"
          href="/navigation/header.css"
          precedence="navigation"
        />
        {/* eslint-disable-next-line @next/next/no-css-tags -- Shared with the POS publication. */}
        <link
          rel="stylesheet"
          href="/navigation/footer.css"
          precedence="navigation"
        />
        <script type="module" src="/navigation/header.js" async />
        <script type="module" src="/navigation/footer.js" async />
      </head>
      <body className={geist.className}>
        <SectionButton className="skip" targetId="main">
          Skip to content
        </SectionButton>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  )
}
