import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import './globals.css'

export const metadata: Metadata = {
  title: 'ANP Baner Hills',
  icons: {
    icon: '/logo-anp-header.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <style>{`
html {
  font-family: ${GeistSans.style.fontFamily};
  --font-sans: ${GeistSans.variable};
  --font-mono: ${GeistMono.variable};
}
        `}</style>
        <script src='//forms.cdn.sell.do/t/685a6e705d8def7410424485.js'></script>
        <script dangerouslySetInnerHTML={{
          __html: `
            window.sell_do_form_successfully_submitted = function() {
              window.location.href = '/thank-you';
            };
          `
        }} />
      </head>
      <body>{children}</body>
    </html>
  )
}
