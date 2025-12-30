import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react'
import { ContactForm } from '@/components/forms/ContactForm'
import { Button } from '@/components/ui/button'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contato',
  description:
    'Entre em contato conosco. Estamos prontos para ajudá-lo a encontrar o veículo ideal.'
}

const contactInfo = [
  {
    icon: Phone,
    title: 'Telefone',
    content: '(11) 99999-9999',
    description: 'Ligue ou envie mensagem',
    gradient: 'from-blue-500 to-blue-600',
    bgColor: 'bg-blue-50',
    iconColor: 'text-blue-600'
  },
  {
    icon: Mail,
    title: 'E-mail',
    content: 'contato@autoelite.com.br',
    description: 'Resposta em até 24h',
    gradient: 'from-cyan-500 to-cyan-600',
    bgColor: 'bg-cyan-50',
    iconColor: 'text-cyan-600'
  },
  {
    icon: MapPin,
    title: 'Endereço',
    content: 'Av. Principal, 1234',
    description: 'São Paulo - SP',
    gradient: 'from-emerald-500 to-emerald-600',
    bgColor: 'bg-emerald-50',
    iconColor: 'text-emerald-600'
  },
  {
    icon: Clock,
    title: 'Horário',
    content: 'Seg a Sex: 8h - 18h',
    description: 'Sábado: 8h - 14h',
    gradient: 'from-amber-500 to-orange-500',
    bgColor: 'bg-amber-50',
    iconColor: 'text-amber-600'
  }
]

export default function ContatoPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Background */}
      <div className="absolute top-0 left-0 right-0 h-96 bg-gradient-to-b from-blue-50 via-cyan-50/50 to-transparent -z-10" />

      {/* Decorative orbs */}
      <div className="absolute top-40 left-10 w-72 h-72 bg-blue-200/30 rounded-full blur-3xl -z-10" />
      <div className="absolute top-60 right-10 w-80 h-80 bg-cyan-200/20 rounded-full blur-3xl -z-10" />

      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <MessageCircle className="h-4 w-4" />
            <span>Estamos aqui para ajudar</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            Entre em{' '}
            <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
              Contato
            </span>
          </h1>
          <p className="text-lg text-muted-foreground">
            Estamos prontos para ajudá-lo a encontrar o veículo ideal. Fale
            conosco!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold mb-6">
                Informações de{' '}
                <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                  Contato
                </span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {contactInfo.map((info, index) => (
                  <div
                    key={index}
                    className="group bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-lg hover:border-transparent transition-all duration-300 relative overflow-hidden"
                  >
                    {/* Background gradient on hover */}
                    <div
                      className={`absolute inset-0 ${info.bgColor} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                    />

                    <div className="relative z-10">
                      <div
                        className={`w-12 h-12 rounded-xl bg-gradient-to-br ${info.gradient} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}
                      >
                        <info.icon className="h-6 w-6 text-white" />
                      </div>
                      <h3 className="font-semibold text-lg">{info.title}</h3>
                      <p className="text-foreground font-medium mt-1">
                        {info.content}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {info.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* WhatsApp CTA */}
            <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl p-6 text-white shadow-lg">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-white/20 rounded-xl">
                  <MessageCircle className="h-8 w-8" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-lg">Prefere WhatsApp?</h3>
                  <p className="text-white/90 text-sm mt-1 mb-4">
                    Resposta rápida e atendimento personalizado pelo WhatsApp
                  </p>
                  <Button
                    asChild
                    className="bg-white text-green-600 hover:bg-white/90 shadow-md"
                  >
                    <a
                      href="https://wa.me/5511999999999"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Iniciar Conversa
                    </a>
                  </Button>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold">
                Nossa{' '}
                <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                  Localização
                </span>
              </h2>
              <div className="aspect-video rounded-2xl overflow-hidden bg-muted shadow-lg border border-gray-100">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.1975895595044!2d-46.65512668502358!3d-23.56139198467891!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59c8da0aa315%3A0xd59f9431f2c9776a!2sAv.%20Paulista%2C%20S%C3%A3o%20Paulo%20-%20SP!5e0!3m2!1spt-BR!2sbr!4v1635000000000!5m2!1spt-BR!2sbr"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Localização AutoElite"
                />
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <h2 className="text-2xl font-bold mb-6">
              Envie uma{' '}
              <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                Mensagem
              </span>
            </h2>
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-lg border border-gray-100">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
