import type { Metadata, Viewport } from 'next'
import {
  Anton,
  Archivo,
  Inter,
  Instrument_Serif,
  JetBrains_Mono,
  Montserrat,
} from 'next/font/google'
import { LanguageProvider } from '@/lib/language-context'
import './globals.css'
// Chargé APRÈS globals.css : ne contient que des règles < 768px (cf. en-tête du fichier)
import './mobile.css'

const anton = Anton({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-anton',
  display: 'swap',
})

const archivo = Archivo({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-archivo',
  display: 'swap',
})

const instrumentSerif = Instrument_Serif({
  weight: '400',
  style: ['normal', 'italic'],
  subsets: ['latin'],
  variable: '--font-instrument-serif',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
})

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-montserrat',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Nicolas Jan-Correia · Portfolio 2026',
  description:
    "Portfolio de Nicolas Jan-Correia — Étudiant ESSEC · Dauphine PSL — Master SIREN. À l'intersection du sport, de la stratégie de marque, des médias et de la data.",
}

/* Mobile · couleur de la barre d'adresse (Safari iOS / Chrome Android) alignée
 * sur le fond crème du site. `maximumScale` volontairement laissé libre pour ne
 * pas bloquer le zoom d'accessibilité. */
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#f3ede0',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="fr"
      data-scroll-behavior="smooth"
      className={`${anton.variable} ${archivo.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} ${montserrat.variable} ${inter.variable} scroll-smooth`}
    >
      <body className="bg-bg text-fg font-sans antialiased overflow-x-hidden">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  )
}
