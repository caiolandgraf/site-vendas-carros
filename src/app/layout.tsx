import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { WhatsAppButton } from '@/components/layout/WhatsAppButton'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter'
})

export const metadata: Metadata = {
  title: {
    default: 'AutoElite | Carros Seminovos de Qualidade',
    template: '%s | AutoElite'
  },
  description:
    'Encontre o carro ideal para você. Veículos selecionados, revisados e com garantia. Qualidade e confiança para sua próxima conquista.',
  keywords: [
    'carros',
    'seminovos',
    'usados',
    'veículos',
    'comprar carro',
    'venda de carros',
    'concessionária'
  ],
  authors: [{ name: 'AutoElite' }],
  creator: 'AutoElite',
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: 'https://autoelite.com.br',
    siteName: 'AutoElite',
    title: 'AutoElite | Carros Seminovos de Qualidade',
    description:
      'Encontre o carro ideal para você. Veículos selecionados, revisados e com garantia.'
  },
  robots: {
    index: true,
    follow: true
  }
}

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.variable} font-sans antialiased`}>
        <div className="flex min-h-screen flex-col">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
        <WhatsAppButton />
      </body>
    </html>
  )
}
