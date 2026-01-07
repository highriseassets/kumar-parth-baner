import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import './globals.css'

export const metadata: Metadata = {
  title: 'Kumar Parth Towers Baner | Luxury Residences in Pune',
  icons: {
    icon: [
      { url: '/kumarparthlogo.png' },
      { url: '/kumarparthlogo.png', sizes: '32x32', type: 'image/png' },
      { url: '/kumarparthlogo.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: '/kumarparthlogo.png',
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
        {/* Google tag (gtag.js) */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=AW-17090144693"></script>
        <script dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-17090144693');
          `
        }} />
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
