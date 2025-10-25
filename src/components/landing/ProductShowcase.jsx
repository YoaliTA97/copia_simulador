/**
 * ProductShowcase - Demostración del Producto
 * Screenshots y videos del simulador
 */

import { motion } from 'framer-motion'
import {
  Map, Calculator, TrendingUp, FileText,
  Shield, BarChart3, Target, ChevronRight
} from 'lucide-react'

export default function ProductShowcase() {
  const features = [
    {
      icon: Map,
      title: 'Mapa Interactivo de Terrenos',
      description: '20 lotes con información detallada, estado en tiempo real y selección directa',
      image: '/screenshots/imagen1.png',
      color: 'teseo'
    },
    {
      icon: Calculator,
      title: 'Configuración de Crédito',
      description: 'Wizard intuitivo con selectores de plazo, frecuencia de pago y tipo de crédito (FOVISSSTE, IMSS, INFONAVIT)',
      image: '/screenshots/imagen2.png',
      color: 'tech'
    },
    {
      icon: BarChart3,
      title: 'Dashboard Ejecutivo Completo',
      description: 'KPIs financieros clave: ROI, TIR, flujos de efectivo y evaluación de riesgo crediticio con score visual',
      image: '/screenshots/imagen 3.png',
      color: 'teseo'
    },
    {
      icon: Target,
      title: 'Tabla de Amortización Detallada',
      description: 'Desglose mes a mes de pagos, principal, intereses y balance. Exportable a Excel/PDF',
      image: '/screenshots/4.5 Tabla de amortizaciones.png',
      color: 'warning'
    },
    {
      icon: FileText,
      title: 'Documentos Profesionales',
      description: 'PDFs automáticos con branding, información del cliente, análisis financiero y evaluación de riesgo',
      image: '/screenshots/imagen 5.png',
      color: 'success'
    },
    {
      icon: TrendingUp,
      title: 'Historial y Seguimiento',
      description: 'Gestión completa de simulaciones guardadas con métricas, estados y capacidad de duplicar/exportar',
      image: '/screenshots/Captura de pantalla 2025-7 Historial y Status de Solicitud,.png',
      color: 'tech'
    }
  ]

  const stats = [
    { label: 'Componentes de Análisis', value: '18+' },
    { label: 'Variables Procesadas', value: '150+' },
    { label: 'Niveles de Riesgo', value: '5' },
    { label: 'Años de Proyección', value: '10' }
  ]

  return (
    <section className="py-20 px-4 relative overflow-hidden" id="producto">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Tecnología <span className="glow-text">Avanzada</span>
          </h2>
          <p className="text-xl text-industrial-300 max-w-3xl mx-auto mb-8">
            Modelo de riesgo y análisis de mercado inmobiliario diseñado para México
          </p>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                className="bg-industrial-800/50 border border-industrial-700 rounded-lg p-4"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <p className="text-3xl font-bold text-teseo-400 mb-1">{stat.value}</p>
                <p className="text-xs text-industrial-400">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Features Grid */}
        <div className="space-y-20">
          {features.map((feature, index) => {
            const Icon = feature.icon
            const isEven = index % 2 === 0

            return (
              <motion.div
                key={feature.title}
                className="grid md:grid-cols-2 gap-12 items-center"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
              >
                {/* Texto */}
                <div className={isEven ? 'md:order-1' : 'md:order-2'}>
                  <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl bg-${feature.color}-500/20 mb-4`}>
                    <Icon className={`text-${feature.color}-400`} size={28} />
                  </div>

                  <h3 className="text-3xl font-bold text-white mb-4">
                    {feature.title}
                  </h3>

                  <p className="text-lg text-industrial-300 mb-6 leading-relaxed">
                    {feature.description}
                  </p>

                  <motion.a
                    href="#demo"
                    className="inline-flex items-center gap-2 text-teseo-400 hover:text-teseo-300 font-semibold transition-colors"
                    whileHover={{ x: 5 }}
                  >
                    <span>Ver en acción</span>
                    <ChevronRight size={20} />
                  </motion.a>
                </div>

                {/* Screenshot */}
                <div className={isEven ? 'md:order-2' : 'md:order-1'}>
                  <motion.div
                    className="relative aspect-video bg-gradient-to-br from-industrial-800 to-industrial-900 rounded-2xl overflow-hidden border border-industrial-700 shadow-2xl"
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.3 }}
                  >
                    {/* Imagen real del producto */}
                    <img
                      src={feature.image}
                      alt={feature.title}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        // Fallback si la imagen no existe
                        e.currentTarget.style.display = 'none'
                        e.currentTarget.nextElementSibling.style.display = 'flex'
                      }}
                    />

                    {/* Placeholder (solo si la imagen no carga) */}
                    <div className="absolute inset-0 hidden items-center justify-center">
                      <div className="text-center p-8">
                        <Icon className={`text-${feature.color}-400 mx-auto mb-4`} size={64} />
                        <p className="text-white font-semibold mb-2">{feature.title}</p>
                        <p className="text-industrial-400 text-sm">
                          Screenshot del producto aquí
                        </p>
                      </div>
                    </div>

                    {/* Grid decorativo de fondo */}
                    <div className="absolute inset-0 opacity-10 pointer-events-none">
                      <div className="grid grid-cols-8 grid-rows-6 h-full">
                        {[...Array(48)].map((_, i) => (
                          <div key={i} className="border border-industrial-600" />
                        ))}
                      </div>
                    </div>

                    {/* Gradient overlay sutil */}
                    <div className={`absolute inset-0 bg-gradient-to-br from-${feature.color}-500/5 to-transparent pointer-events-none`} />
                  </motion.div>

                  {/* Floating badge */}
                  {index === 0 && (
                    <motion.div
                      className="absolute -top-4 -right-4 bg-gradient-to-br from-success-500 to-success-600 rounded-xl px-4 py-2 shadow-xl"
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 }}
                    >
                      <p className="text-white font-bold text-sm">100% Responsive</p>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Video Demo Section */}
        <motion.div
          className="mt-20 card-glass-strong p-12 text-center"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="text-3xl font-bold text-white mb-4">
            ¿Quieres ver el simulador en acción?
          </h3>
          <p className="text-xl text-industrial-300 mb-8">
            Video walkthrough completo de 3 minutos
          </p>

          <div className="aspect-video max-w-4xl mx-auto bg-gradient-to-br from-industrial-800 to-industrial-900 rounded-2xl overflow-hidden border border-industrial-700 shadow-2xl relative">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="w-20 h-20 bg-teseo-500 rounded-full flex items-center justify-center mx-auto mb-4 cursor-pointer hover:scale-110 transition-transform">
                  <svg className="w-10 h-10 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
                <p className="text-white text-lg font-semibold">Video Demo Completo</p>
                <p className="text-industrial-400 text-sm mt-2">
                  Integrar video desde Vimeo/YouTube/Loom
                </p>
              </div>
            </div>

            {/* Grid overlay */}
            <div className="absolute inset-0 opacity-5">
              <div className="grid grid-cols-12 grid-rows-8 h-full">
                {[...Array(96)].map((_, i) => (
                  <div key={i} className="border border-industrial-600" />
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Background decoration */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-tech-500/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-1/3 left-0 w-96 h-96 bg-teseo-500/5 rounded-full blur-3xl -z-10" />
    </section>
  )
}
