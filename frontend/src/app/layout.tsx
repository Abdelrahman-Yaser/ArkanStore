import type { Metadata } from 'next'
import { Playfair_Display, Lato } from 'next/font/google'
import './globals.css'
import { Providers } from '@/components/Providers'

const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair', display: 'swap' })
const lato = Lato({ subsets: ['latin'], weight: ['300', '400', '700', '900'], variable: '--font-lato', display: 'swap' })

export const metadata: Metadata = {
  title: "Arrkan — أركان | Premium Men's Fabric",
  description: 'Premium unstitched fabric collections. Shop wash & wear, premium light, and new arrivals.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${lato.variable}`}>
      <body className="font-body bg-white text-dark antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
