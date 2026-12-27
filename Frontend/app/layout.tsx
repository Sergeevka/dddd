import type { Metadata, Viewport } from 'next'
import { Inter, Rubik } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin', 'cyrillic'], variable: '--font-inter' })
const rubik = Rubik({
  subsets: ['latin', 'cyrillic'],
  weight: ['500', '600', '700', '800', '900'],
  variable: '--font-rubik',
})

export const metadata: Metadata = {
  title: 'HELPER PLAYER',
  description: 'HELPER PLAYER — игровой лаунчер для RADMIR RP, HASSLE и инструментов.',
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#08080d',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ru" className={`${inter.variable} ${rubik.variable} bg-background`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
