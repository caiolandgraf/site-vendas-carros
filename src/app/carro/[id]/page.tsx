import { notFound } from 'next/navigation'
import Link from 'next/link'
import {
  ArrowLeft,
  Calendar,
  Fuel,
  Gauge,
  Car,
  Palette,
  DoorOpen,
  Settings,
  MessageCircle,
  Shield,
  CheckCircle
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { CarGallery } from '@/components/cars/CarGallery'
import { ContactForm } from '@/components/forms/ContactForm'
import { getCarById, formatPrice, formatMileage, cars } from '@/lib/data'
import type { Metadata } from 'next'

interface CarPageProps {
  params: Promise<{ id: string }>
}

export async function generateStaticParams() {
  return cars.map(car => ({
    id: car.id
  }))
}

export async function generateMetadata({
  params
}: CarPageProps): Promise<Metadata> {
  const { id } = await params
  const car = getCarById(id)

  if (!car) {
    return {
      title: 'Veículo não encontrado'
    }
  }

  return {
    title: car.name,
    description: car.description,
    openGraph: {
      title: car.name,
      description: car.description,
      images: [car.images[0]]
    }
  }
}

export default async function CarPage({ params }: CarPageProps) {
  const { id } = await params
  const car = getCarById(id)

  if (!car) {
    notFound()
  }

  const specs = [
    {
      icon: Calendar,
      label: 'Ano',
      value: car.year,
      color: 'text-blue-500',
      bg: 'bg-blue-50'
    },
    {
      icon: Gauge,
      label: 'Quilometragem',
      value: formatMileage(car.mileage),
      color: 'text-cyan-500',
      bg: 'bg-cyan-50'
    },
    {
      icon: Fuel,
      label: 'Combustível',
      value: car.fuel,
      color: 'text-amber-500',
      bg: 'bg-amber-50'
    },
    {
      icon: Settings,
      label: 'Câmbio',
      value: car.transmission,
      color: 'text-purple-500',
      bg: 'bg-purple-50'
    },
    {
      icon: Palette,
      label: 'Cor',
      value: car.color,
      color: 'text-pink-500',
      bg: 'bg-pink-50'
    },
    {
      icon: DoorOpen,
      label: 'Portas',
      value: car.doors,
      color: 'text-emerald-500',
      bg: 'bg-emerald-50'
    }
  ]

  const whatsappMessage = encodeURIComponent(
    `Olá! Tenho interesse no veículo: ${car.name} (${car.year}) - ${formatPrice(car.price)}. Gostaria de mais informações.`
  )
  const whatsappUrl = `https://wa.me/5511999999999?text=${whatsappMessage}`

  return (
    <div className="min-h-screen">
      {/* Hero Background */}
      <div className="absolute top-0 left-0 right-0 h-96 bg-gradient-to-b from-blue-50 via-cyan-50/50 to-transparent -z-10" />

      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Link
          href="/estoque"
          className="inline-flex items-center text-muted-foreground hover:text-blue-600 transition-colors mb-6 group"
        >
          <ArrowLeft className="h-4 w-4 mr-2 group-hover:-translate-x-1 transition-transform" />
          Voltar ao estoque
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Gallery - Left Side */}
          <div className="lg:col-span-3">
            <CarGallery images={car.images} alt={car.name} />
          </div>

          {/* Info - Right Side */}
          <div className="lg:col-span-2 space-y-6">
            {/* Header */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">
                    {car.brand}
                  </p>
                  <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
                    {car.name}
                  </h1>
                </div>
                {car.featured && (
                  <Badge className="bg-gradient-to-r from-amber-500 to-orange-500 border-0 shadow-md">
                    Destaque
                  </Badge>
                )}
              </div>
              <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent mt-4">
                {formatPrice(car.price)}
              </p>

              {/* Trust Badges */}
              <div className="flex flex-wrap gap-3 mt-4">
                <div className="inline-flex items-center gap-1.5 text-xs text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-full">
                  <Shield className="h-3.5 w-3.5" />
                  <span>Garantia inclusa</span>
                </div>
                <div className="inline-flex items-center gap-1.5 text-xs text-blue-700 bg-blue-50 px-3 py-1.5 rounded-full">
                  <CheckCircle className="h-3.5 w-3.5" />
                  <span>Revisado</span>
                </div>
              </div>
            </div>

            {/* Specs Grid */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h2 className="font-semibold text-lg mb-4">Especificações</h2>
              <div className="grid grid-cols-2 gap-3">
                {specs.map((spec, index) => (
                  <div
                    key={index}
                    className={`flex items-center gap-3 p-3 ${spec.bg} rounded-xl transition-all duration-300 hover:scale-[1.02]`}
                  >
                    <spec.icon className={`h-5 w-5 ${spec.color}`} />
                    <div>
                      <p className="text-xs text-muted-foreground">
                        {spec.label}
                      </p>
                      <p className="font-medium text-sm">{spec.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="space-y-3">
              <Button
                asChild
                size="lg"
                className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 border-0 shadow-lg hover:shadow-xl hover:shadow-green-500/25 transition-all duration-300 group"
              >
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="h-5 w-5 mr-2 group-hover:scale-110 transition-transform" />
                  Entrar em Contato via WhatsApp
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="w-full border-2 hover:border-blue-400 hover:bg-blue-50 transition-all duration-300"
              >
                <a href="#contato">Enviar Mensagem</a>
              </Button>
            </div>
          </div>
        </div>

        {/* Description and Features */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-12">
          {/* Description */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h2 className="text-xl font-semibold flex items-center gap-2 mb-4">
              <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500">
                <Car className="h-5 w-5 text-white" />
              </div>
              Descrição
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              {car.description}
            </p>
          </div>

          {/* Features */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h2 className="text-xl font-semibold mb-4">Características</h2>
            <div className="flex flex-wrap gap-2">
              {car.features.map((feature, index) => (
                <Badge
                  key={index}
                  variant="secondary"
                  className="text-sm bg-gradient-to-r from-blue-50 to-cyan-50 text-blue-700 border border-blue-100 hover:from-blue-100 hover:to-cyan-100 transition-colors cursor-default"
                >
                  {feature}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        {/* Contact Form Section */}
        <div id="contato" className="mt-16 max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold">
              Interessado neste{' '}
              <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                veículo
              </span>
              ?
            </h2>
            <p className="text-muted-foreground mt-2">
              Preencha o formulário abaixo e entraremos em contato
            </p>
          </div>
          <div className="bg-white rounded-2xl p-6 md:p-8 shadow-lg border border-gray-100">
            <ContactForm carName={car.name} />
          </div>
        </div>
      </div>
    </div>
  )
}
