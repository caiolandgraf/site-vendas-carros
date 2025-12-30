import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { CarCard } from '@/components/cars/CarCard'
import { getFeaturedCars } from '@/lib/data'
import { ArrowRight, Sparkles } from 'lucide-react'

export function FeaturedCars() {
  const featuredCars = getFeaturedCars()

  return (
    <section className="py-16 md:py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-blue-100/50 to-transparent rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-cyan-100/50 to-transparent rounded-full blur-3xl -z-10" />

      <div className="container mx-auto px-4">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-100 to-orange-100 text-amber-700 px-3 py-1 rounded-full text-sm font-medium mb-4">
              <Sparkles className="h-4 w-4" />
              <span>Seleção especial</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              Veículos em{' '}
              <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                Destaque
              </span>
            </h2>
            <p className="text-muted-foreground mt-2">
              Confira nossa seleção especial de veículos
            </p>
          </div>
          <Button
            asChild
            variant="outline"
            className="group border-2 hover:border-blue-400 hover:bg-blue-50 transition-all duration-300"
          >
            <Link href="/estoque">
              Ver todos
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {featuredCars.slice(0, 8).map(car => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      </div>
    </section>
  )
}
