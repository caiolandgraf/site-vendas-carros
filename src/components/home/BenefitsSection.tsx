import { Shield, CheckCircle, Users, Clock } from 'lucide-react'

const benefits = [
  {
    icon: Shield,
    title: 'Compra Segura',
    description:
      'Todos os veículos passam por rigorosa inspeção e possuem documentação verificada.',
    gradient: 'from-blue-500 to-blue-600',
    bgGradient: 'from-blue-50 to-blue-100',
    iconColor: 'text-blue-600'
  },
  {
    icon: CheckCircle,
    title: 'Veículos Revisados',
    description:
      'Revisão completa em oficina especializada antes da entrega ao cliente.',
    gradient: 'from-emerald-500 to-emerald-600',
    bgGradient: 'from-emerald-50 to-emerald-100',
    iconColor: 'text-emerald-600'
  },
  {
    icon: Users,
    title: 'Atendimento Personalizado',
    description:
      'Equipe treinada para encontrar o veículo perfeito para suas necessidades.',
    gradient: 'from-amber-500 to-orange-500',
    bgGradient: 'from-amber-50 to-orange-100',
    iconColor: 'text-amber-600'
  },
  {
    icon: Clock,
    title: 'Processo Ágil',
    description:
      'Financiamento facilitado e documentação resolvida em tempo recorde.',
    gradient: 'from-purple-500 to-purple-600',
    bgGradient: 'from-purple-50 to-purple-100',
    iconColor: 'text-purple-600'
  }
]

export function BenefitsSection() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-white via-blue-50/30 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            Por que escolher a{' '}
            <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
              AutoElite
            </span>
            ?
          </h2>
          <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
            Há mais de 10 anos oferecendo a melhor experiência na compra do seu
            veículo
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-2xl p-6 text-center space-y-4 shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100 hover:border-transparent overflow-hidden"
            >
              {/* Background gradient on hover */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${benefit.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
              />

              {/* Content */}
              <div className="relative z-10">
                <div
                  className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${benefit.gradient} shadow-lg group-hover:scale-110 transition-transform duration-300`}
                >
                  <benefit.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="font-semibold text-lg mt-4">{benefit.title}</h3>
                <p className="text-sm text-muted-foreground mt-2">
                  {benefit.description}
                </p>
              </div>

              {/* Decorative corner */}
              <div
                className={`absolute -bottom-10 -right-10 w-24 h-24 rounded-full bg-gradient-to-br ${benefit.gradient} opacity-10 group-hover:opacity-20 transition-opacity duration-500`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
