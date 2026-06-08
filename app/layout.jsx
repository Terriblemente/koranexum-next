import { Syne, Inter } from 'next/font/google'
import './globals.css'

const syne = Syne({ subsets: ['latin'], weight: ['600','700','800'], variable: '--font-display' })
const inter = Inter({ subsets: ['latin'], weight: ['300','400','500'], variable: '--font-body' })

export const metadata = {
  title: 'KoraNexum — Plataforma ERP Municipal Inteligente',
  description: 'Sistema ERP vertical para municipalidades chilenas. Gestión de personas, empresas, contratos, credenciales y documentos en una sola plataforma con control de acceso granular.',
  keywords: ['ERP municipal', 'software municipalidades Chile', 'gestión pública', 'sistema municipal', 'KoraNexum', 'credencialización', 'gestión personas'],
  authors: [{ name: 'Patricio David Ahumada Araya' }],
  creator: 'Patricio Ahumada',
  openGraph: {
    type: 'website',
    locale: 'es_CL',
    url: 'https://koranexum.cl',
    siteName: 'KoraNexum',
    title: 'KoraNexum — Plataforma ERP Municipal Inteligente',
    description: 'Sistema ERP vertical para municipalidades chilenas. Gestión de personas, empresas, contratos y credenciales en un solo lugar.',
    images: [{ url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80', width: 1200, height: 630, alt: 'KoraNexum - ERP Municipal' }]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'KoraNexum — ERP Municipal para Chile',
    description: 'Gestión pública sin fricciones. Sistema ERP modular para municipalidades chilenas.',
  },
  robots: { index: true, follow: true },
  alternates: { canonical: 'https://koranexum.cl' }
}

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className={`${syne.variable} ${inter.variable}`}>
        {children}
      </body>
    </html>
  )
}
