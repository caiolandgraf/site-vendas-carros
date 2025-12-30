import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { ArrowRight, Shield, Star, Clock } from 'lucide-react'

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 min-h-[90vh] flex items-center">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }}
        />
      </div>

      {/* Gradient Orbs */}
      <div className="absolute top-20 left-20 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-20 w-80 h-80 bg-cyan-500/20 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 py-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-8 text-white">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-2 rounded-full text-sm font-medium">
              <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
              <span>Mais de 500 carros vendidos</span>
            </div>

            {/* Heading */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Encontre o carro{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                ideal
              </span>{' '}
              para você
            </h1>

            {/* Subtitle */}
            <p className="text-lg md:text-xl text-gray-300 max-w-xl">
              Veículos selecionados, revisados e com garantia. Qualidade e
              confiança para sua próxima conquista.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                asChild
                size="lg"
                className="text-base bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 border-0 shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-300 group"
              >
                <Link href="/estoque">
                  Ver carros disponíveis
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                className="text-base bg-white text-slate-900 hover:bg-gray-100 border-0 shadow-lg transition-all duration-300"
              >
                <Link href="/contato">Fale Conosco</Link>
              </Button>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap gap-6 pt-8 border-t border-white/10">
              <div className="flex items-center gap-2 text-sm text-gray-300">
                <div className="p-2 rounded-lg bg-green-500/20">
                  <Shield className="h-5 w-5 text-green-400" />
                </div>
                <span>Compra Segura</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-300">
                <div className="p-2 rounded-lg bg-blue-500/20">
                  <Star className="h-5 w-5 text-blue-400" />
                </div>
                <span>Veículos Revisados</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-300">
                <div className="p-2 rounded-lg bg-amber-500/20">
                  <Clock className="h-5 w-5 text-amber-400" />
                </div>
                <span>10+ Anos no Mercado</span>
              </div>
            </div>
          </div>

          {/* Car Image */}
          <div className="relative">
            {/* Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/30 to-cyan-500/30 rounded-full blur-3xl scale-75" />

            {/* Car Image Container */}
            <div className="relative">
              <Image
                src="https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80"
                alt="BMW Sedan de luxo"
                width={800}
                height={500}
                className="w-full h-auto object-contain drop-shadow-2xl"
                priority
              />

              {/* Floating Stats Card */}
              <div className="absolute -bottom-4 -left-4 md:bottom-8 md:left-0 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 shadow-xl">
                <div className="flex items-center gap-4">
                  <div className="text-center">
                    <p className="text-2xl md:text-3xl font-bold text-white">
                      500+
                    </p>
                    <p className="text-xs text-gray-300">Vendidos</p>
                  </div>
                  <div className="w-px h-12 bg-white/20" />
                  <div className="text-center">
                    <p className="text-2xl md:text-3xl font-bold text-white">
                      98%
                    </p>
                    <p className="text-xs text-gray-300">Satisfação</p>
                  </div>
                </div>
              </div>

              {/* Price Tag */}
              <div className="absolute -top-4 -right-4 md:top-4 md:right-0 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl px-4 py-2 shadow-xl shadow-green-500/25">
                <p className="text-xs text-white/80">A partir de</p>
                <p className="text-lg md:text-xl font-bold text-white">
                  R$ 89.900
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          preserveAspectRatio="none"
          className="w-full h-16 md:h-24"
        >
          <path
            d="M0,60 C360,120 1080,0 1440,60 L1440,120 L0,120 Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  )
}
