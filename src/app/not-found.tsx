import Link from 'next/link'
import { Home, ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <div className="container mx-auto px-4 py-24 flex flex-col items-center justify-center text-center">
      <div className="space-y-6 max-w-md">
        <h1 className="text-8xl font-bold text-primary">404</h1>
        <h2 className="text-2xl md:text-3xl font-semibold">
          Página não encontrada
        </h2>
        <p className="text-muted-foreground">
          A página que você está procurando não existe ou foi movida para outro
          endereço.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
          <Button asChild>
            <Link href="/">
              <Home className="mr-2 h-4 w-4" />
              Voltar ao Início
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/estoque">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Ver Estoque
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
