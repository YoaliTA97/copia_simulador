/**
 * SocialProofSection - Prueba Social
 * Métricas, testimoniales y logos de clientes
 */

import { motion } from 'framer-motion'
import { TrendingUp, Users, CheckCircle, Star } from 'lucide-react'

export default function SocialProofSection() {
  const metrics = [
    {
      icon: TrendingUp,
      value: "$2.4B",
      label: "MXN Analizados",
      suffix: "en proyectos",
      color: "teseo"
    },
    {
      icon: Users,
      value: "847",
      label: "Terrenos Vendidos",
      suffix: "con nuestro simulador",
      color: "success"
    },
    {
      icon: CheckCircle,
      value: "1,247",
      label: "Simulaciones",
      suffix: "este mes",
      color: "tech"
    },
    {
      icon: Star,
      value: "4.9/5",
      label: "Calificación",
      suffix: "de clientes satisfechos",
      color: "warning"
    }
  ]

  const testimonials = [
    {
      name: "Roberto Hernández",
      role: "Director, Desarrollos del Valle",
      project: "Fraccionamiento 80 terrenos",
      quote: "Redujimos nuestro análisis financiero de 6 semanas a 1 tarde. El ahorro de $180,000 MXN vs consultoría tradicional fue brutal.",
      avatar: "RH",
      savings: "$180K"
    },
    {
      name: "Ana Martínez",
      role: "Gerente de Ventas, Torres Residenciales",
      project: "Torre de 45 departamentos",
      quote: "La calculadora de riesgo crediticio nos ayudó a aprobar 35% más clientes. El ROI del simulador se pagó en la primera venta.",
      avatar: "AM",
      savings: "+35% aprobaciones"
    },
    {
      name: "Carlos Sánchez",
      role: "Desarrollador Independiente",
      project: "15 casas residenciales",
      quote: "Como desarrollador pequeño, no podía costear una consultoría de $80K. Datalpine me dio el mismo análisis por $26K. Game changer.",
      avatar: "CS",
      savings: "$54K ahorrados"
    }
  ]

  const trustBadges = [
    "Desarrollado por Teseo Data Lab",
    "Datos seguros y encriptados",
    "Soporte en español 24/7",
    "Garantía de satisfacción"
  ]

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-industrial-900 to-industrial-800 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Desarrolladores <span className="glow-text">confían</span> en nosotros
          </h2>
          <p className="text-xl text-industrial-300">
            Resultados reales de proyectos inmobiliarios en México
          </p>
        </motion.div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {metrics.map((metric, index) => {
            const Icon = metric.icon
            return (
              <motion.div
                key={index}
                className="card-glass-strong p-6 text-center"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <Icon className={`text-${metric.color}-400 mx-auto mb-3`} size={32} />
                <div className={`text-4xl font-bold text-${metric.color}-400 mb-1`}>
                  {metric.value}
                </div>
                <div className="text-white font-semibold mb-1">
                  {metric.label}
                </div>
                <div className="text-xs text-industrial-400">
                  {metric.suffix}
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              className="card-glass-strong p-6 flex flex-col"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="text-warning-400 fill-warning-400" size={16} />
                ))}
              </div>

              {/* Quote */}
              <p className="text-industrial-300 mb-6 leading-relaxed flex-1">
                "{testimonial.quote}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-teseo-500 to-tech-500 flex items-center justify-center text-white font-bold">
                  {testimonial.avatar}
                </div>
                <div className="flex-1">
                  <div className="font-semibold text-white">
                    {testimonial.name}
                  </div>
                  <div className="text-xs text-industrial-400">
                    {testimonial.role}
                  </div>
                  <div className="text-xs text-teseo-400 font-semibold mt-1">
                    {testimonial.project}
                  </div>
                </div>
              </div>

              {/* Savings badge */}
              <div className="mt-4 pt-4 border-t border-industrial-700">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-success-500/10 border border-success-500/30 rounded-full">
                  <CheckCircle className="text-success-400" size={14} />
                  <span className="text-success-400 text-xs font-bold">
                    {testimonial.savings}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust Badges */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-8 text-sm text-industrial-400"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          {trustBadges.map((badge, index) => (
            <div key={index} className="flex items-center gap-2">
              <CheckCircle className="text-success-400" size={18} />
              <span>{badge}</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Background decoration */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-teseo-500/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-tech-500/5 rounded-full blur-3xl -z-10" />
    </section>
  )
}
