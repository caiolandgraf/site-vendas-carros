import Link from 'next/link'
import {
  Car,
  Phone,
  Mail,
  MapPin,
  Instagram,
  Facebook,
  Youtube
} from 'lucide-react'
import { Separator } from '@/components/ui/separator'

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'Estoque', href: '/estoque' },
  { name: 'Sobre', href: '/sobre' },
  { name: 'Contato', href: '/contato' }
]

export function Footer() {
  return (
    <footer className="bg-gradient-to-b from-gray-50 to-gray-100 border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo e Descrição */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-lg blur opacity-40 group-hover:opacity-60 transition-opacity" />
                <div className="relative bg-gradient-to-r from-blue-600 to-cyan-500 p-2 rounded-lg">
                  <Car className="h-5 w-5 text-white" />
                </div>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                AutoElite
              </span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Há mais de 10 anos oferecendo os melhores veículos com qualidade,
              segurança e transparência para você e sua família.
            </p>
          </div>

          {/* Links Rápidos */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
              Links Rápidos
            </h3>
            <nav className="flex flex-col gap-2">
              {navigation.map(item => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-sm text-muted-foreground hover:text-blue-600 transition-colors"
                >
                  {item.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contato */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
              Contato
            </h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm text-muted-foreground group">
                <div className="p-2 rounded-lg bg-blue-100 group-hover:bg-blue-200 transition-colors">
                  <Phone className="h-4 w-4 text-blue-600" />
                </div>
                <span>(11) 99999-9999</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground group">
                <div className="p-2 rounded-lg bg-cyan-100 group-hover:bg-cyan-200 transition-colors">
                  <Mail className="h-4 w-4 text-cyan-600" />
                </div>
                <span>contato@autoelite.com.br</span>
              </div>
              <div className="flex items-start gap-3 text-sm text-muted-foreground group">
                <div className="p-2 rounded-lg bg-emerald-100 group-hover:bg-emerald-200 transition-colors">
                  <MapPin className="h-4 w-4 text-emerald-600" />
                </div>
                <span>
                  Av. Principal, 1234
                  <br />
                  São Paulo - SP
                </span>
              </div>
            </div>
          </div>

          {/* Horário e Redes Sociais */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
              Horário de Funcionamento
            </h3>
            <div className="space-y-1 text-sm text-muted-foreground">
              <p>Segunda a Sexta: 8h às 18h</p>
              <p>Sábado: 8h às 14h</p>
              <p>Domingo: Fechado</p>
            </div>
            <div className="flex gap-3 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-gradient-to-br from-pink-500 via-purple-500 to-orange-400 text-white hover:shadow-lg hover:shadow-pink-500/25 transition-all duration-300 hover:scale-110"
              >
                <Instagram className="h-5 w-5" />
                <span className="sr-only">Instagram</span>
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-gradient-to-br from-blue-600 to-blue-500 text-white hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 hover:scale-110"
              >
                <Facebook className="h-5 w-5" />
                <span className="sr-only">Facebook</span>
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-gradient-to-br from-red-600 to-red-500 text-white hover:shadow-lg hover:shadow-red-500/25 transition-all duration-300 hover:scale-110"
              >
                <Youtube className="h-5 w-5" />
                <span className="sr-only">YouTube</span>
              </a>
            </div>
          </div>
        </div>

        <Separator className="my-8 bg-gradient-to-r from-transparent via-gray-300 to-transparent" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>© 2024 AutoElite. Todos os direitos reservados.</p>
          <p className="flex items-center gap-1">
            Desenvolvido com{' '}
            <span className="text-red-500 animate-pulse">❤️</span> para você
          </p>
        </div>
      </div>
    </footer>
  )
}
