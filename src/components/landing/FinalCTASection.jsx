/**
 * FinalCTASection - Call to Action Final
 * Última oportunidad para convertir antes del footer
 */

import { motion } from 'framer-motion'
import { Rocket, Calendar, Shield, Check } from 'lucide-react'

export default function FinalCTASection({ onAgendarDemo }) {
  const benefits = [
    "Cotizador personalizado en 72 horas",
    "Aliado de la Asociación Mexicana de Profesionales Inmobiliarios",
    "Garantía de satisfacción 30 días",
    "7%+ más de visitas promedio"
  ]

  return (
    <section className="py-20 px-4 relative overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <motion.div
          className="relative card-glass-strong p-12 md:p-16 text-center overflow-hidden"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          {/* Background gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-teseo-500/10 via-tech-500/10 to-success-500/10 -z-10" />

          {/* Rocket icon */}
          <motion.div
            className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-teseo-500 to-tech-500 mb-8"
            initial={{ scale: 0, rotate: -180 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", duration: 0.8 }}
          >
            <Rocket className="text-white" size={36} />
          </motion.div>

          {/* Headline */}
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            ¿Listo para <span className="glow-text">ahorrar 73%</span>?
          </h2>

          {/* Subheadline */}
          <p className="text-xl text-industrial-300 mb-8 max-w-2xl mx-auto">
            Reduce tu análisis financiero de 4 semanas a 15 minutos.
            Únete a las decenas de desarrolladores que ya confían en Datalpine.
          </p>

          {/* Benefits grid */}
          <div className="grid sm:grid-cols-2 gap-4 max-w-2xl mx-auto mb-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                className="flex items-center gap-3 text-left bg-industrial-800/30 rounded-lg p-4"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="w-6 h-6 rounded-full bg-success-500/20 flex items-center justify-center flex-shrink-0">
                  <Check className="text-success-400" size={14} />
                </div>
                <span className="text-white text-sm font-semibold">
                  {benefit}
                </span>
              </motion.div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <motion.button
              onClick={onAgendarDemo}
              className="btn-primary py-4 px-10 text-lg flex items-center gap-2 group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Calendar size={20} />
              <span>Agendar Demo Gratuita</span>
            </motion.button>

            <button className="btn-secondary py-4 px-10 text-lg">
              Ver Pricing
            </button>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-industrial-400">
            <div className="flex items-center gap-2">
              <Shield className="text-success-400" size={18} />
              <span>Datos 100% seguros</span>
            </div>
            <div className="w-1 h-1 bg-industrial-600 rounded-full" />
            <div className="flex items-center gap-2">
              <Check className="text-success-400" size={18} />
              <span>Soporte en español</span>
            </div>
            <div className="w-1 h-1 bg-industrial-600 rounded-full" />
            <div className="flex items-center gap-2">
              <Check className="text-success-400" size={18} />
              <span>Desarrollado por Teseo Data Lab</span>
            </div>
          </div>

          {/* Urgency badge */}
          <motion.div
            className="mt-8 inline-flex items-center gap-2 px-4 py-2 bg-warning-500/10 border border-warning-500/30 rounded-full"
            animate={{
              boxShadow: [
                '0 0 20px rgba(251, 191, 36, 0.2)',
                '0 0 30px rgba(251, 191, 36, 0.4)',
                '0 0 20px rgba(251, 191, 36, 0.2)'
              ]
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <div className="w-2 h-2 bg-warning-400 rounded-full animate-pulse" />
            <span className="text-warning-400 font-semibold text-sm">
              Mejora 7%+ tus visitas con análisis profesional de mercado
            </span>
          </motion.div>
        </motion.div>
      </div>

      {/* Background decorations */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-teseo-500/10 rounded-full blur-3xl -z-10" />
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-tech-500/10 rounded-full blur-3xl -z-10" />
    </section>
  )
}
