import type { Metadata } from 'next'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Juicebox - Reality Check',
  description:
    'Compare your thoughts on technology with current industry opinions',
  icons: {
    icon: [
      {
        url: '/small-hexagon.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/small-hexagon.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/small-hexagon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/small-hexagon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang='en'>
      <body className='font-sans antialiased'>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
