import { Suspense } from 'react'
import { CarCard } from '@/components/cars/CarCard'
import { CarFilters } from '@/components/cars/CarFilters'
import { cars, filterCars } from '@/lib/data'
import { Car, Search } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Estoque',
  description:
    'Confira nosso estoque completo de veículos seminovos. Carros revisados e com garantia.'
}

interface EstoquePageProps {
  searchParams: Promise<{
    marca?: string
    ano?: string
    combustivel?: string
    preco?: string
  }>
}

async function CarGrid({
  searchParams
}: {
  searchParams: EstoquePageProps['searchParams']
}) {
  const params = await searchParams

  const filters: {
    brand?: string
    year?: number
    fuel?: string
    minPrice?: number
    maxPrice?: number
  } = {}

  if (params.marca) {
    filters.brand = params.marca
  }

  if (params.ano) {
    filters.year = parseInt(params.ano)
  }

  if (params.combustivel) {
    filters.fuel = params.combustivel
  }

  if (params.preco) {
    const [min, max] = params.preco.split('-').map(Number)
    filters.minPrice = min
    filters.maxPrice = max
  }

  const filteredCars =
    Object.keys(filters).length > 0 ? filterCars(filters) : cars

  if (filteredCars.length === 0) {
    return (
      <div className="col-span-full flex flex-col items-center justify-center py-16 text-center bg-white rounded-2xl shadow-sm border border-gray-100">
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-100 to-cyan-100 flex items-center justify-center mb-4">
          <Search className="h-8 w-8 text-blue-500" />
        </div>
        <p className="text-xl font-medium text-foreground">
          Nenhum veículo encontrado
        </p>
        <p className="text-sm text-muted-foreground mt-2 max-w-sm">
          Tente ajustar os filtros para encontrar mais opções de veículos
        </p>
      </div>
    )
  }

  return (
    <>
      <div className="col-span-full mb-4">
        <p className="text-sm text-muted-foreground">
          <span className="font-semibold text-blue-600">
            {filteredCars.length}
          </span>{' '}
          {filteredCars.length === 1
            ? 'veículo encontrado'
            : 'veículos encontrados'}
        </p>
      </div>
      {filteredCars.map(car => (
        <CarCard key={car.id} car={car} />
      ))}
    </>
  )
}

export default async function EstoquePage({ searchParams }: EstoquePageProps) {
  return (
    <div className="min-h-screen">
      {/* Hero Background */}
      <div className="absolute top-0 left-0 right-0 h-80 bg-gradient-to-b from-blue-50 via-cyan-50/50 to-transparent -z-10" />

      {/* Decorative orbs */}
      <div className="absolute top-40 right-20 w-72 h-72 bg-blue-200/30 rounded-full blur-3xl -z-10" />
      <div className="absolute top-60 left-20 w-64 h-64 bg-cyan-200/20 rounded-full blur-3xl -z-10" />

      <div className="container mx-auto px-4 py-12">
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Car className="h-4 w-4" />
            <span>Veículos disponíveis</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
            Nosso{' '}
            <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
              Estoque
            </span>
          </h1>
          <p className="text-muted-foreground mt-2">
            Encontre o veículo perfeito para você entre nossa seleção de carros
            revisados e com garantia
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <aside className="lg:col-span-1">
            <div className="sticky top-24">
              <Suspense
                fallback={
                  <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 animate-pulse">
                    <div className="h-6 bg-gray-200 rounded w-1/2 mb-6"></div>
                    <div className="space-y-4">
                      <div className="h-10 bg-gray-100 rounded"></div>
                      <div className="h-10 bg-gray-100 rounded"></div>
                      <div className="h-10 bg-gray-100 rounded"></div>
                      <div className="h-10 bg-gray-100 rounded"></div>
                    </div>
                  </div>
                }
              >
                <CarFilters />
              </Suspense>
            </div>
          </aside>

          {/* Car Grid */}
          <div className="lg:col-span-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              <Suspense
                fallback={
                  <>
                    {[...Array(6)].map((_, i) => (
                      <div
                        key={i}
                        className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden animate-pulse"
                      >
                        <div className="aspect-[16/10] bg-gray-200"></div>
                        <div className="p-4 space-y-3">
                          <div className="h-5 bg-gray-200 rounded w-3/4"></div>
                          <div className="h-7 bg-gray-100 rounded w-1/2"></div>
                          <div className="flex gap-3">
                            <div className="h-4 bg-gray-100 rounded w-16"></div>
                            <div className="h-4 bg-gray-100 rounded w-20"></div>
                          </div>
                          <div className="h-10 bg-gray-200 rounded mt-4"></div>
                        </div>
                      </div>
                    ))}
                  </>
                }
              >
                <CarGrid searchParams={searchParams} />
              </Suspense>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
