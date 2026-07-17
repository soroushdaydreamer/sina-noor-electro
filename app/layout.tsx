import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Vazirmatn } from 'next/font/google'
import './globals.css'

const vazirmatn = Vazirmatn({ 
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-vazirmatn'
})

export const metadata: Metadata = {
  title: 'سینانور الکترو',
  description: 'سیستم مدیریت انبار و فروشگاه الکتریکی',
  generator: 'v0.app',
  manifest: '/manifest.json',
  applicationName: 'سینانور الکترو',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'سینانور الکترو',
  },
  icons: {
    icon: [
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    shortcut: '/icon.png',
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#ffffff',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fa" dir="rtl" className={vazirmatn.className}>
      <body className="antialiased font-sans">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
