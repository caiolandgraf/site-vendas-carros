import Image from 'next/image'
import { Shield, Users, Award, Heart } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Sobre Nós',
  description:
    'Conheça a AutoElite. Há mais de 10 anos oferecendo os melhores veículos com qualidade, segurança e transparência.'
}

const values = [
  {
    icon: Shield,
    title: 'Transparência',
    description:
      'Atuamos com total honestidade em todas as negociações, garantindo que você tenha todas as informações necessárias.'
  },
  {
    icon: Users,
    title: 'Atendimento',
    description:
      'Nossa equipe é treinada para oferecer um atendimento personalizado, entendendo suas necessidades.'
  },
  {
    icon: Award,
    title: 'Qualidade',
    description:
      'Todos os nossos veículos passam por rigorosa inspeção antes de serem disponibilizados para venda.'
  },
  {
    icon: Heart,
    title: 'Compromisso',
    description:
      'Nos comprometemos com a sua satisfação, oferecendo suporte mesmo após a compra do veículo.'
  }
]

export default function SobrePage() {
  return (
    <div className="container mx-auto px-4 py-12">
      {/* Hero Section */}
      <div className="max-w-3xl mx-auto text-center mb-16">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
          Sobre a AutoElite
        </h1>
        <p className="text-lg text-muted-foreground">
          Há mais de 10 anos conectando pessoas aos seus sonhos sobre rodas
        </p>
      </div>

      {/* Story Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
        <div className="relative aspect-[4/3] rounded-xl overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=800&q=80"
            alt="AutoElite Showroom"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
        <div className="space-y-6">
          <h2 className="text-2xl md:text-3xl font-bold">Nossa História</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              A AutoElite nasceu em 2014 com um objetivo claro: transformar a
              experiência de compra de veículos seminovos em algo simples,
              transparente e seguro.
            </p>
            <p>
              Fundada por apaixonados pelo mundo automotivo, nossa empresa
              cresceu baseada em valores sólidos de honestidade e respeito ao
              cliente. Acreditamos que comprar um carro deve ser uma experiência
              prazerosa, não estressante.
            </p>
            <p>
              Ao longo desses anos, já realizamos mais de 5.000 vendas e
              construímos uma reputação sólida no mercado. Nossos clientes
              voltam e nos recomendam porque sabem que podem confiar na AutoElite.
            </p>
          </div>
        </div>
      </div>

      {/* Mission & Vision */}
      <div className="bg-secondary/30 rounded-2xl p-8 md:p-12 mb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">Nossa Missão</h2>
            <p className="text-muted-foreground">
              Proporcionar a melhor experiência na compra de veículos seminovos,
              oferecendo carros de qualidade, atendimento excepcional e total
              transparência em todas as etapas do processo.
            </p>
          </div>
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">Nossa Visão</h2>
            <p className="text-muted-foreground">
              Ser reconhecida como a principal referência em venda de veículos
              seminovos da região, destacando-nos pela confiança, qualidade e
              inovação no atendimento ao cliente.
            </p>
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div className="mb-20">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Nossos Valores</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Os princípios que guiam cada decisão e ação da nossa equipe
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => (
            <div
              key={index}
              className="bg-background border rounded-xl p-6 space-y-4 hover:shadow-md transition-shadow"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10">
                <value.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold text-lg">{value.title}</h3>
              <p className="text-sm text-muted-foreground">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-primary text-primary-foreground rounded-2xl p-8 md:p-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <p className="text-3xl md:text-4xl font-bold">10+</p>
            <p className="text-sm md:text-base opacity-90 mt-1">
              Anos de Experiência
            </p>
          </div>
          <div>
            <p className="text-3xl md:text-4xl font-bold">5.000+</p>
            <p className="text-sm md:text-base opacity-90 mt-1">
              Veículos Vendidos
            </p>
          </div>
          <div>
            <p className="text-3xl md:text-4xl font-bold">98%</p>
            <p className="text-sm md:text-base opacity-90 mt-1">
              Clientes Satisfeitos
            </p>
          </div>
          <div>
            <p className="text-3xl md:text-4xl font-bold">50+</p>
            <p className="text-sm md:text-base opacity-90 mt-1">
              Veículos em Estoque
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
