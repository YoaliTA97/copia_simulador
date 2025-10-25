/**
 * HowItWorksSection - Cómo Funciona
 * Timeline de 3 pasos del wizard
 */

import { motion } from 'framer-motion'
import { MapPin, User, FileText, ArrowRight } from 'lucide-react'

export default function HowItWorksSection() {
  const steps = [
    {
      number: "01",
      icon: MapPin,
      title: "Selecciona tu Terreno",
      description: "Mapa interactivo con 20 lotes o ingreso manual de datos. Configura precio, enganche, plazo y tipo de crédito.",
      time: "2-3 minutos",
      color: "teseo",
      features: [
        "Mapa visual de lotes",
        "Slider de enganche 10-90%",
        "8 plazos disponibles (3-10 años)",
        "5 tipos de crédito"
      ]
    },
    {
      number: "02",
      icon: User,
      title: "Perfil del Cliente",
      description: "Ingresa datos del solicitante: nombre, contacto, edad, ingresos y comprobabilidad. El modelo de riesgo se calcula automáticamente.",
      time: "3-5 minutos",
      color: "tech",
      features: [
        "13 rangos de edad",
        "15 rangos de ingresos",
        "5 niveles de comprobabilidad",
        "Cálculo de riesgo automático"
      ]
    },
    {
      number: "03",
      icon: FileText,
      title: "Dashboard + Documento",
      description: "Obtén dashboard con 18 componentes de análisis: ROI, TIR, VPN, DTI, proyecciones de plusvalía y documento PDF profesional.",
      time: "10 minutos",
      color: "success",
      features: [
        "18 visualizaciones financieras",
        "Tabla de amortización completa",
        "Proyecciones a 10 años",
        "PDF listo para imprimir"
      ]
    }
  ]

  return (
    <section className="py-20 px-4 relative overflow-hidden" id="como-funciona">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            ¿Cómo <span className="glow-text">funciona</span>?
          </h2>
          <p className="text-xl text-industrial-300 max-w-2xl mx-auto mb-8">
            Wizard de 3 pasos que te lleva de la selección del terreno al análisis completo en 15 minutos
          </p>

          {/* Timeline total */}
          <div className="inline-flex items-center gap-4 bg-gradient-to-r from-teseo-500/20 to-success-500/20 border border-teseo-500/30 rounded-full px-6 py-3">
            <div className="w-3 h-3 bg-teseo-400 rounded-full animate-pulse" />
            <span className="text-white font-bold text-lg">15 minutos en total</span>
          </div>
        </motion.div>

        {/* Steps Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <motion.div
                key={index}
                className="relative"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
              >
                {/* Connector arrow (desktop only) */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-24 -right-4 z-10">
                    <ArrowRight className="text-industrial-600" size={32} />
                  </div>
                )}

                <div className="card-glass-strong p-6 h-full hover:scale-105 transition-transform duration-300">
                  {/* Number badge */}
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-${step.color}-500/20 mb-4`}>
                    <span className={`text-${step.color}-400 font-bold text-2xl`}>
                      {step.number}
                    </span>
                  </div>

                  {/* Icon + Title */}
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`w-10 h-10 rounded-lg bg-${step.color}-500/20 flex items-center justify-center`}>
                      <Icon className={`text-${step.color}-400`} size={20} />
                    </div>
                    <h3 className="text-2xl font-bold text-white">
                      {step.title}
                    </h3>
                  </div>

                  {/* Time estimate */}
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-industrial-800/50 rounded-full mb-4">
                    <div className="w-2 h-2 bg-success-400 rounded-full" />
                    <span className="text-xs text-industrial-300 font-semibold">
                      {step.time}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-industrial-300 mb-6 leading-relaxed">
                    {step.description}
                  </p>

                  {/* Features list */}
                  <ul className="space-y-2">
                    {step.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-industrial-400">
                        <div className={`w-1.5 h-1.5 rounded-full bg-${step.color}-400 mt-1.5 flex-shrink-0`} />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Interactive Demo CTA */}
        <motion.div
          className="card-glass p-8 text-center max-w-3xl mx-auto"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold text-white mb-4">
            ¿Quieres verlo en acción?
          </h3>
          <p className="text-industrial-300 mb-6">
            Agenda una demo personalizada de 30 minutos donde te mostramos el wizard completo con datos de tu proyecto
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-primary py-3 px-8">
              Agendar Demo Gratuita
            </button>
            <button className="btn-secondary py-3 px-8">
              Ver Video Demo (90s)
            </button>
          </div>
        </motion.div>
      </div>

      {/* Background decoration */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-tech-500/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-teseo-500/5 rounded-full blur-3xl -z-10" />
    </section>
  )
}
