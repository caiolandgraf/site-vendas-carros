'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { brands, fuelTypes, years } from '@/lib/data'
import { X, SlidersHorizontal } from 'lucide-react'

const priceRanges = [
  { label: 'Até R$ 100.000', min: 0, max: 100000 },
  { label: 'R$ 100.000 - R$ 150.000', min: 100000, max: 150000 },
  { label: 'R$ 150.000 - R$ 200.000', min: 150000, max: 200000 },
  { label: 'R$ 200.000 - R$ 300.000', min: 200000, max: 300000 },
  { label: 'Acima de R$ 300.000', min: 300000, max: 999999999 }
]

export function CarFilters() {
  const router = useRouter()
  const searchParams = useSearchParams()

  const currentBrand = searchParams.get('marca') || ''
  const currentYear = searchParams.get('ano') || ''
  const currentFuel = searchParams.get('combustivel') || ''
  const currentPrice = searchParams.get('preco') || ''

  const updateFilter = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString())
    if (value && value !== 'all') {
      params.set(key, value)
    } else {
      params.delete(key)
    }
    router.push(`/estoque?${params.toString()}`)
  }

  const clearFilters = () => {
    router.push('/estoque')
  }

  const hasFilters = currentBrand || currentYear || currentFuel || currentPrice
  const activeFilterCount = [
    currentBrand,
    currentYear,
    currentFuel,
    currentPrice
  ].filter(Boolean).length

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500">
            <SlidersHorizontal className="h-4 w-4 text-white" />
          </div>
          <h2 className="font-semibold text-lg">Filtros</h2>
          {activeFilterCount > 0 && (
            <span className="inline-flex items-center justify-center w-5 h-5 text-xs font-medium text-white bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full">
              {activeFilterCount}
            </span>
          )}
        </div>
        {hasFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearFilters}
            className="text-muted-foreground hover:text-red-500 hover:bg-red-50 transition-colors"
          >
            <X className="h-4 w-4 mr-1" />
            Limpar
          </Button>
        )}
      </div>

      <div className="space-y-5">
        {/* Marca */}
        <div className="space-y-2">
          <Label
            htmlFor="brand"
            className="text-sm font-medium flex items-center gap-2"
          >
            <span className="w-2 h-2 rounded-full bg-blue-500"></span>
            Marca
          </Label>
          <Select
            value={currentBrand || 'all'}
            onValueChange={value => updateFilter('marca', value)}
          >
            <SelectTrigger
              id="brand"
              className="border-gray-200 hover:border-blue-300 focus:border-blue-500 transition-colors"
            >
              <SelectValue placeholder="Todas as marcas" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas as marcas</SelectItem>
              {brands.map(brand => (
                <SelectItem key={brand} value={brand}>
                  {brand}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Ano */}
        <div className="space-y-2">
          <Label
            htmlFor="year"
            className="text-sm font-medium flex items-center gap-2"
          >
            <span className="w-2 h-2 rounded-full bg-cyan-500"></span>
            Ano
          </Label>
          <Select
            value={currentYear || 'all'}
            onValueChange={value => updateFilter('ano', value)}
          >
            <SelectTrigger
              id="year"
              className="border-gray-200 hover:border-cyan-300 focus:border-cyan-500 transition-colors"
            >
              <SelectValue placeholder="Todos os anos" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos os anos</SelectItem>
              {years.map(year => (
                <SelectItem key={year} value={year.toString()}>
                  {year}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Preço */}
        <div className="space-y-2">
          <Label
            htmlFor="price"
            className="text-sm font-medium flex items-center gap-2"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            Faixa de Preço
          </Label>
          <Select
            value={currentPrice || 'all'}
            onValueChange={value => updateFilter('preco', value)}
          >
            <SelectTrigger
              id="price"
              className="border-gray-200 hover:border-emerald-300 focus:border-emerald-500 transition-colors"
            >
              <SelectValue placeholder="Todas as faixas" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas as faixas</SelectItem>
              {priceRanges.map((range, index) => (
                <SelectItem key={index} value={`${range.min}-${range.max}`}>
                  {range.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Combustível */}
        <div className="space-y-2">
          <Label
            htmlFor="fuel"
            className="text-sm font-medium flex items-center gap-2"
          >
            <span className="w-2 h-2 rounded-full bg-amber-500"></span>
            Combustível
          </Label>
          <Select
            value={currentFuel || 'all'}
            onValueChange={value => updateFilter('combustivel', value)}
          >
            <SelectTrigger
              id="fuel"
              className="border-gray-200 hover:border-amber-300 focus:border-amber-500 transition-colors"
            >
              <SelectValue placeholder="Todos os tipos" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos os tipos</SelectItem>
              {fuelTypes.map(fuel => (
                <SelectItem key={fuel} value={fuel}>
                  {fuel}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="pt-4 border-t border-gray-100">
        <p className="text-xs text-muted-foreground text-center">
          Encontre o veículo ideal usando os filtros acima
        </p>
      </div>
    </div>
  )
}
