/**
 * DatapineServices - Landing Page de Servicios de Consultoría
 * Página para análisis de mercado econométrico y servicios data-driven
 */

import { motion } from 'framer-motion'
import { BarChart3, TrendingUp, Building2, Mail, ChevronRight, Play, HelpCircle, ChevronDown, Layers, Zap, MapPin, Target } from 'lucide-react'
import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'

export default function DatapineServices({ onNavigate }) {
  // Helper para obtener clases de color
  const getColorClass = (color) => {
    const colors = {
      success: 'text-success-400',
      tech: 'text-tech-400',
      warning: 'text-warning-400',
      teseo: 'text-teseo-400'
    }
    return colors[color] || 'text-white'
  }

  const services = [
    {
      icon: BarChart3,
      title: 'Análisis de Mercado Econométrico',
      description: 'Reporte completo con modelos hedónicos, análisis demográfico, proyecciones Monte Carlo y benchmarking de 15-25 proyectos competidores.',
      metrics: [
        { label: 'ROI Promedio', value: '+6.3%', color: 'success' },
        { label: 'Entrega', value: '15-20 días', color: 'tech' }
      ],
      price: 'Desde $150,000 MXN',
      link: 'analisis-mercado-guide'
    },
    {
      icon: Layers,
      title: 'Optimización de Producto Inmobiliario',
      description: 'Análisis con IA de tendencias visuales (Pinterest/Instagram), evaluación de 7 categorías de amenidades, y cálculo de ROI por cada feature.',
      metrics: [
        { label: 'Reducción CAC', value: '-18%', color: 'success' },
        { label: 'Velocidad Venta', value: '+8%', color: 'tech' }
      ],
      price: 'Desde $180,000 MXN',
      link: 'optimizacion-mix-guide'
    },
    {
      icon: Building2,
      title: 'Desarrollo de Producto Inmobiliario',
      description: 'Diseño completo de producto inmobiliario basado en modelos econométricos. Partiendo desde cero, generamos el mejor producto posible.',
      metrics: [
        { label: 'ROI vs Intuitivo', value: '+15%', color: 'success' },
        { label: 'Absorción', value: '+12%', color: 'tech' }
      ],
      price: 'Desde $220,000 MXN',
      link: 'desarrollo-producto-guide'
    },
    {
      icon: Zap,
      title: 'Algoritmo de Precios Dinámicos',
      description: 'Sistema de pricing inteligente con modelos hedónicos y simulaciones Monte Carlo. Ajusta precios según demanda, inventario y competencia.',
      metrics: [
        { label: 'Ganancia', value: '+3.6%', color: 'success' },
        { label: 'Share', value: '28%', color: 'warning' }
      ],
      price: 'Revenue Share (28%)',
      link: 'precios-dinamicos-guide'
    },
    {
      icon: MapPin,
      title: 'Análisis de Vocación de Terreno',
      description: 'Análisis de viabilidad para desarrollo habitacional, comercial, industrial o mixto. Incluye modelos econométricos de inversión y simulaciones Monte Carlo.',
      metrics: [
        { label: 'ROI Mejora', value: '+8.5%', color: 'success' },
        { label: 'Simulaciones', value: '10K+', color: 'tech' }
      ],
      price: 'Desde $195,000 MXN',
      link: 'vocacion-suelo-guide'
    },
    {
      icon: Target,
      title: 'Análisis de Inversión Inmobiliaria',
      description: 'Respaldo técnico para venta de terrenos premium. Análisis integral: viabilidad técnica, estudios de mercado, proyecciones econométricas y ventaja competitiva.',
      metrics: [
        { label: 'Fuentes Data', value: '50+', color: 'tech' },
        { label: 'ROI vs Mercado', value: '+15%', color: 'success' }
      ],
      price: 'Desde $195,000 MXN',
      link: 'analisis-inversion-guide'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-industrial-900 via-industrial-800 to-industrial-900 industrial-grid">
      {/* Hero Section */}
      <HeroSection onNavigate={onNavigate} />

      {/* Services Section */}
      <section className="py-20 px-4 bg-industrial-800" id="servicios">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Nuestros <span className="glow-text">Servicios</span>
            </h2>
            <p className="text-xl text-industrial-300 max-w-2xl mx-auto">
              Soluciones data-driven diseñadas para maximizar la rentabilidad
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="card-industrial p-8 hover:border-teseo-500 transition-all duration-300 flex flex-col"
                >
                  <div className="w-14 h-14 rounded-xl bg-teseo-500/20 flex items-center justify-center mb-4">
                    <Icon className="text-teseo-400" size={28} />
                  </div>

                  <h3 className="text-2xl font-bold mb-4 text-teseo-300">
                    {service.title}
                  </h3>

                  <p className="text-base text-industrial-300 mb-6 flex-grow">
                    {service.description}
                  </p>

                  {/* Metrics */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    {service.metrics.map((metric, i) => (
                      <div key={i} className="bg-industrial-800/50 p-4 rounded-lg">
                        <div className={`text-2xl font-bold ${getColorClass(metric.color)} mb-1`}>
                          {metric.value}
                        </div>
                        <div className="text-sm text-industrial-400">
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Price */}
                  <div className="mt-auto pt-6 border-t border-industrial-600">
                    <div className="text-2xl font-bold text-white mb-4">
                      {service.price}
                    </div>
                    <button
                      onClick={() => onNavigate(service.link)}
                      className="btn-primary w-full text-base py-3"
                    >
                      Más Información
                    </button>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ROI Calculator */}
      <ROICalculatorSection />

      {/* Cases Preview Section */}
      <CasesSection />

      {/* FAQ Section */}
      <FAQSectionComponent />

      {/* Final CTA */}
      <section className="py-20 px-4 bg-gradient-to-br from-teseo-900/20 via-industrial-800 to-tech-900/20">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
              ¿Listo para optimizar tu proyecto?
            </h2>
            <p className="text-xl text-industrial-300 mb-8 max-w-2xl mx-auto">
              Agenda una consulta gratuita y descubre cómo podemos ayudarte
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button className="btn-primary text-lg px-8 py-4">
                Agendar Consulta
              </button>
              <button
                onClick={() => onNavigate('simulador')}
                className="btn-secondary text-lg px-8 py-4"
              >
                Ver Simulador
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

// Hero Section Component
function HeroSection({ onNavigate }) {
  const [email, setEmail] = useState('')
  const [showVideo, setShowVideo] = useState(false)

  const metricas = [
    {
      icon: TrendingUp,
      value: '$2.4B',
      label: 'MXN Analizados',
      color: 'teseo-400'
    },
    {
      icon: Building2,
      value: '847',
      label: 'Proyectos Evaluados',
      color: 'success-400'
    },
    {
      icon: BarChart3,
      value: '+6.3%',
      label: 'ROI Promedio',
      color: 'warning-400'
    }
  ]

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Email submitted:', email)
  }

  return (
    <section className="relative min-h-[90vh] flex items-center py-20 px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Columna Izquierda - Texto */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 bg-teseo-500/10 border border-teseo-500/30 rounded-full mb-6"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
            >
              <div className="w-2 h-2 bg-teseo-400 rounded-full animate-pulse" />
              <span className="text-teseo-400 text-sm font-semibold">
                Análisis de Datos Inmobiliarios
              </span>
            </motion.div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Reduce el análisis de
              <span className="block glow-text mt-2">
                3 semanas a 48 horas
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-industrial-300 mb-8 leading-relaxed">
              Análisis de mercado econométrico, proyecciones financieras y optimización de pricing para desarrolladores inmobiliarios en México.
            </p>

            {/* Métricas Inline */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              {metricas.map((metrica, index) => {
                const Icon = metrica.icon
                return (
                  <motion.div
                    key={metrica.label}
                    className="text-center"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                  >
                    <div className="flex items-center justify-center gap-1 mb-1">
                      <Icon className={`text-${metrica.color}`} size={16} />
                      <span className={`text-2xl md:text-3xl font-bold text-${metrica.color}`}>
                        {metrica.value}
                      </span>
                    </div>
                    <p className="text-xs md:text-sm text-industrial-400">
                      {metrica.label}
                    </p>
                  </motion.div>
                )
              })}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <motion.button
                className="btn-primary py-4 px-8 text-lg flex items-center justify-center gap-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span>Agendar Consulta Gratuita</span>
                <ChevronRight size={20} />
              </motion.button>

              <motion.button
                onClick={() => setShowVideo(true)}
                className="btn-secondary py-4 px-8 text-lg flex items-center justify-center gap-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Play size={20} />
                <span>Ver Casos de Éxito</span>
              </motion.button>
            </div>

            {/* Registro Rápido */}
            <motion.div
              className="card-glass p-4 rounded-xl border border-teseo-500/30 mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <p className="text-sm text-industrial-300 mb-3 font-semibold">
                Recibe un análisis de mercado gratuito:
              </p>

              <form onSubmit={handleSubmit} className="space-y-3">
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-industrial-400" size={18} />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="tu@empresa.com"
                    className="w-full pl-10 pr-4 py-3 bg-industrial-800 border border-industrial-600 rounded-lg text-white placeholder-industrial-400 focus:outline-none focus:border-teseo-500 focus:ring-1 focus:ring-teseo-500/20 transition-all text-sm"
                    required
                  />
                </div>

                <motion.button
                  type="submit"
                  className="w-full btn-primary py-3 px-6 text-sm font-semibold flex items-center justify-center gap-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span>Solicitar Análisis Gratis</span>
                  <ChevronRight size={16} />
                </motion.button>
              </form>
            </motion.div>

            {/* Link al Simulador */}
            <motion.div
              className="mt-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <p className="text-sm text-industrial-400 text-center">
                ¿Quieres probar nuestro{' '}
                <button
                  onClick={() => onNavigate('simulador')}
                  className="text-teseo-400 hover:text-teseo-300 font-semibold underline decoration-teseo-500/30 underline-offset-4 hover:decoration-teseo-400 transition-all"
                >
                  Simulador Financiero Inmobiliario
                </button>
                ?
              </p>
            </motion.div>

            {/* Trust Signals */}
            <motion.div
              className="mt-8 pt-8 border-t border-industrial-700"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              <p className="text-sm text-industrial-400 mb-4 text-center">
                Desarrollado por Teseo Data Lab
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6 text-sm">
                <div className="flex items-center gap-2 text-success-400">
                  <div className="w-1.5 h-1.5 bg-success-400 rounded-full" />
                  <span>-18% CAC</span>
                </div>
                <div className="flex items-center gap-2 text-success-400">
                  <div className="w-1.5 h-1.5 bg-success-400 rounded-full" />
                  <span>+8% velocidad venta</span>
                </div>
                <div className="flex items-center gap-2 text-success-400">
                  <div className="w-1.5 h-1.5 bg-success-400 rounded-full" />
                  <span>94.2% precisión</span>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Columna Derecha - Video/Screenshot */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="relative aspect-video bg-gradient-to-br from-industrial-800 to-industrial-900 rounded-2xl overflow-hidden border border-industrial-700 shadow-2xl">
              {showVideo ? (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <Play className="text-teseo-400 mx-auto mb-4" size={64} />
                    <p className="text-white text-lg">Video Demo Aquí</p>
                    <p className="text-industrial-400 text-sm mt-2">
                      Integrar video de casos de éxito
                    </p>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => setShowVideo(true)}
                  className="absolute inset-0 flex items-center justify-center group cursor-pointer hover:bg-industrial-900/50 transition-all"
                >
                  <motion.div
                    className="w-20 h-20 bg-teseo-500 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Play className="text-white ml-1" size={32} />
                  </motion.div>
                </button>
              )}

              {/* Grid overlay decorativo */}
              <div className="absolute inset-0 opacity-10">
                <div className="grid grid-cols-8 grid-rows-6 h-full">
                  {[...Array(48)].map((_, i) => (
                    <div key={i} className="border border-industrial-600" />
                  ))}
                </div>
              </div>
            </div>

            {/* Floating badge ROI */}
            <motion.div
              className="absolute -top-4 -right-4 bg-gradient-to-br from-success-500 to-success-600 rounded-2xl p-4 shadow-xl"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8 }}
            >
              <p className="text-white font-bold text-2xl">+16.8%</p>
              <p className="text-white/80 text-xs">TIR Promedio</p>
            </motion.div>

            {/* Floating badge Projects */}
            <motion.div
              className="absolute -bottom-4 -left-4 bg-gradient-to-br from-teseo-500 to-teseo-600 rounded-2xl p-4 shadow-xl"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1 }}
            >
              <p className="text-white font-bold text-2xl">$42M</p>
              <p className="text-white/80 text-xs">VAN Promedio</p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Background decorations */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-teseo-500/10 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-tech-500/10 rounded-full blur-3xl -z-10" />
    </section>
  )
}

// ROI Calculator Component
function ROICalculatorSection() {
  const [inversionInicial, setInversionInicial] = useState(50000000)
  const [tiempoAnalisis, setTiempoAnalisis] = useState(4)
  const [proyectosAnuales, setProyectosAnuales] = useState(5)

  const ahorroTiempo = ((tiempoAnalisis * 7 - 2) / (tiempoAnalisis * 7)) * 100
  const ahorroAnual = (225000 * proyectosAnuales) - (225000 * 12)
  const impactoIngresos = (inversionInicial * (6.3 / 100))

  const dataROI = [
    { mes: 'Ene', sinDatapine: 50, conDatapine: 53 },
    { mes: 'Feb', sinDatapine: 50, conDatapine: 56 },
    { mes: 'Mar', sinDatapine: 50, conDatapine: 59 },
    { mes: 'Abr', sinDatapine: 50, conDatapine: 62 },
    { mes: 'May', sinDatapine: 50, conDatapine: 65 },
    { mes: 'Jun', sinDatapine: 50, conDatapine: 68 }
  ]

  return (
    <section className="py-20 px-4 bg-industrial-900/50" id="roi">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Calcula tu <span className="glow-text">ROI Potencial</span>
          </h2>
          <p className="text-xl text-industrial-300 max-w-3xl mx-auto">
            Descubre cuánto podrías ahorrar y ganar con datos precisos
          </p>
        </motion.div>

        <div className="card-glass-strong p-8 rounded-2xl">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Left - Inputs */}
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-white mb-6">Tus Parámetros</h3>

              {/* Inversión Inicial */}
              <div>
                <label className="block text-sm font-semibold text-industrial-300 mb-2">
                  Inversión Inicial del Proyecto
                </label>
                <input
                  type="range"
                  min="10000000"
                  max="200000000"
                  step="5000000"
                  value={inversionInicial}
                  onChange={(e) => setInversionInicial(Number(e.target.value))}
                  className="slider-enganche w-full h-2 bg-industrial-700 rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between mt-2">
                  <span className="text-xs text-industrial-400">$10M</span>
                  <span className="text-lg font-bold text-teseo-400">
                    ${(inversionInicial / 1000000).toFixed(1)}M MXN
                  </span>
                  <span className="text-xs text-industrial-400">$200M</span>
                </div>
              </div>

              {/* Tiempo Análisis Tradicional */}
              <div>
                <label className="block text-sm font-semibold text-industrial-300 mb-2">
                  Tiempo Análisis Tradicional (semanas)
                </label>
                <input
                  type="range"
                  min="1"
                  max="12"
                  step="1"
                  value={tiempoAnalisis}
                  onChange={(e) => setTiempoAnalisis(Number(e.target.value))}
                  className="slider-enganche w-full h-2 bg-industrial-700 rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between mt-2">
                  <span className="text-xs text-industrial-400">1 sem</span>
                  <span className="text-lg font-bold text-tech-400">
                    {tiempoAnalisis} semanas
                  </span>
                  <span className="text-xs text-industrial-400">12 sem</span>
                </div>
              </div>

              {/* Proyectos Anuales */}
              <div>
                <label className="block text-sm font-semibold text-industrial-300 mb-2">
                  Proyectos Anuales
                </label>
                <input
                  type="range"
                  min="1"
                  max="20"
                  step="1"
                  value={proyectosAnuales}
                  onChange={(e) => setProyectosAnuales(Number(e.target.value))}
                  className="slider-enganche w-full h-2 bg-industrial-700 rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between mt-2">
                  <span className="text-xs text-industrial-400">1</span>
                  <span className="text-lg font-bold text-success-400">
                    {proyectosAnuales} proyectos
                  </span>
                  <span className="text-xs text-industrial-400">20</span>
                </div>
              </div>
            </div>

            {/* Right - Results */}
            <div>
              <h3 className="text-2xl font-bold text-white mb-6">Tu Impacto</h3>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-industrial-800/50 p-4 rounded-lg">
                  <p className="text-xs text-industrial-400 mb-1">Ahorro de Tiempo</p>
                  <p className="text-3xl font-bold text-success-400">
                    {ahorroTiempo.toFixed(0)}%
                  </p>
                  <p className="text-xs text-industrial-400 mt-1">
                    De {tiempoAnalisis * 7} días a 2 días
                  </p>
                </div>

                <div className="bg-industrial-800/50 p-4 rounded-lg">
                  <p className="text-xs text-industrial-400 mb-1">Ahorro Anual</p>
                  <p className="text-3xl font-bold text-tech-400">
                    ${(Math.abs(ahorroAnual) / 1000).toFixed(0)}K
                  </p>
                  <p className="text-xs text-industrial-400 mt-1">
                    vs consultorías tradicionales
                  </p>
                </div>

                <div className="bg-industrial-800/50 p-4 rounded-lg col-span-2">
                  <p className="text-xs text-industrial-400 mb-1">Impacto en ROI</p>
                  <p className="text-4xl font-bold text-teseo-400">
                    +${(impactoIngresos / 1000000).toFixed(1)}M
                  </p>
                  <p className="text-xs text-industrial-400 mt-1">
                    Con 6.3% incremento en rentabilidad
                  </p>
                </div>
              </div>

              {/* Chart */}
              <div className="bg-industrial-800/30 p-4 rounded-lg">
                <ResponsiveContainer width="100%" height={200}>
                  <AreaChart data={dataROI}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="mes" stroke="#9CA3AF" style={{ fontSize: '12px' }} />
                    <YAxis stroke="#9CA3AF" style={{ fontSize: '12px' }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#1F2937',
                        border: '1px solid #374151',
                        borderRadius: '8px'
                      }}
                    />
                    <Legend />
                    <Area
                      type="monotone"
                      dataKey="sinDatapine"
                      stroke="#6B7280"
                      fill="#374151"
                      name="Sin Datalpine"
                    />
                    <Area
                      type="monotone"
                      dataKey="conDatapine"
                      stroke="#8B5CF6"
                      fill="#6D28D9"
                      name="Con Datalpine"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// Cases Section Component
function CasesSection() {
  return (
    <section className="py-20 px-4 bg-industrial-800" id="casos">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            <span className="glow-text">Casos de Éxito</span>
          </h2>
          <p className="text-xl text-industrial-300 max-w-3xl mx-auto">
            Proyectos reales donde transformamos datos en resultados medibles
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="card-industrial p-8"
          >
            <div className="flex items-center gap-2 text-teseo-400 text-sm mb-3">
              <span>Desarrollo Residencial</span>
              <span>•</span>
              <span>2025</span>
            </div>
            <h3 className="text-3xl font-bold mb-2">Puerto Vallarta</h3>
            <p className="text-industrial-400 mb-6">Análisis Residencial - Jalisco</p>

            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="bg-industrial-800/50 p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-success-400 mb-1">+8.4%</div>
                <div className="text-xs text-industrial-400">ROI</div>
              </div>
              <div className="bg-industrial-800/50 p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-tech-400 mb-1">94.2%</div>
                <div className="text-xs text-industrial-400">Precisión</div>
              </div>
              <div className="bg-industrial-800/50 p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-teseo-400 mb-1">3M+</div>
                <div className="text-xs text-industrial-400">Data Points</div>
              </div>
            </div>

            <p className="text-sm text-industrial-300 mb-4">
              Modelo econométrico de precios hedónicos con análisis TOD y proyecciones Monte Carlo.
            </p>

            <div className="flex items-center gap-2 text-success-400 text-sm">
              <span>✓</span>
              <span>Absorción 23% más rápida de lo proyectado</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="card-industrial p-8"
          >
            <div className="flex items-center gap-2 text-teseo-400 text-sm mb-3">
              <span>Análisis de Inversión</span>
              <span>•</span>
              <span>2025</span>
            </div>
            <h3 className="text-3xl font-bold mb-2">Colima</h3>
            <p className="text-industrial-400 mb-6">Inversión Inmobiliaria - Colima</p>

            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="bg-industrial-800/50 p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-success-400 mb-1">16.8%</div>
                <div className="text-xs text-industrial-400">TIR</div>
              </div>
              <div className="bg-industrial-800/50 p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-success-400 mb-1">+$42M</div>
                <div className="text-xs text-industrial-400">VAN</div>
              </div>
              <div className="bg-industrial-800/50 p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-tech-400 mb-1">4.2</div>
                <div className="text-xs text-industrial-400">Payback</div>
              </div>
            </div>

            <p className="text-sm text-industrial-300 mb-4">
              Modelo financiero DCF con 5 escenarios y análisis de sensibilidad multivariable.
            </p>

            <div className="flex items-center gap-2 text-success-400 text-sm">
              <span>✓</span>
              <span>TIR real superó proyecciones en 2.1 puntos</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// FAQ Section Component
function FAQSectionComponent() {
  const [openIndex, setOpenIndex] = useState(null)

  const faqs = [
    {
      question: "¿Qué servicios ofrece Datalpine?",
      answer: "Ofrecemos análisis de mercado econométrico, desarrollo y optimización de producto inmobiliario, algoritmo de precios dinámicos, y análisis de vocación de terreno. Todos basados en modelos de data science aplicados al sector inmobiliario mexicano."
    },
    {
      question: "¿Cuánto tiempo toma un análisis de mercado?",
      answer: "Un análisis completo toma entre 15-20 días hábiles. Esto incluye recopilación de +3M data points, modelo econométrico, análisis demográfico, proyecciones Monte Carlo, y entrega de reporte ejecutivo con recomendaciones estratégicas."
    },
    {
      question: "¿Cuál es el ROI promedio de usar análisis de datos?",
      answer: "Nuestros clientes reportan en promedio: +6.3% de ROI en proyectos, -18% reducción en CAC (costo de adquisición de cliente), y +8% mayor velocidad de venta anual. Resultados varían según el tipo de proyecto y mercado."
    },
    {
      question: "¿Trabajan solo con grandes desarrolladores?",
      answer: "No. Trabajamos con desarrolladores de todos los tamaños. Nuestro modelo de pricing se adapta al tamaño del proyecto: desde $225,000 MXN para proyectos pequeños hasta modelos personalizados para desarrollos enterprise."
    },
    {
      question: "¿Qué incluye el análisis de mercado econométrico?",
      answer: "Incluye: análisis demográfico y socioeconómico de la zona, modelo de precios hedónicos, proyecciones de demanda con simulaciones Monte Carlo, análisis competitivo, benchmarking de 15-25 proyectos comparables, y recomendaciones de mezcla de productos y pricing."
    },
    {
      question: "¿Cómo funciona el algoritmo de precios dinámicos?",
      answer: "Es un sistema que ajusta precios en tiempo real según demanda, inventario disponible, competencia y factores de mercado. Trabaja como revenue share (28% de la ganancia incremental que genera, que históricamente es +3.6% adicional)."
    }
  ]

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="py-20 px-4 bg-industrial-900/50 relative overflow-hidden" id="faq">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-teseo-500/10 border border-teseo-500/30 rounded-full mb-4">
            <HelpCircle className="text-teseo-400" size={20} />
            <span className="text-teseo-400 text-sm font-semibold">Preguntas Frecuentes</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            ¿Tienes <span className="glow-text">dudas</span>?
          </h2>
          <p className="text-xl text-industrial-300">
            Respuestas a las preguntas más comunes sobre nuestros servicios
          </p>
        </motion.div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              className="card-glass-strong overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full p-6 flex items-center justify-between gap-4 text-left hover:bg-industrial-800/30 transition-colors"
              >
                <span className="font-semibold text-white text-lg">
                  {faq.question}
                </span>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown className="text-teseo-400 flex-shrink-0" size={24} />
                </motion.div>
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-6">
                      <p className="text-industrial-300 leading-relaxed border-t border-industrial-700 pt-4">
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* CTA después de FAQ */}
        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <p className="text-industrial-300 mb-4">
            ¿No encontraste tu respuesta?
          </p>
          <button className="btn-secondary py-3 px-6">
            Contactar Soporte
          </button>
        </motion.div>
      </div>

      {/* Background decoration */}
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-teseo-500/5 rounded-full blur-3xl -z-10" />
    </section>
  )
}
