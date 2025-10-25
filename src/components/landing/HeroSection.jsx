/**
 * HeroSection - Landing Page
 * Hero section con métricas en vivo y video demo + registro abajo
 */

import { motion } from 'framer-motion'
import { Play, TrendingUp, DollarSign, Home, ChevronRight, Mail } from 'lucide-react'
import { useState, useEffect } from 'react'
import { trackDemoAgendada, trackTimeOnPage } from '../../lib/analytics'

export default function HeroSection({ onAgendarDemo, onNavigate }) {
  const [showVideo, setShowVideo] = useState(false)
  const [email, setEmail] = useState('')

  // Track tiempo en página para medir engagement
  useEffect(() => {
    const startTime = Date.now()

    return () => {
      const timeSpent = Math.floor((Date.now() - startTime) / 1000)
      trackTimeOnPage(timeSpent)
    }
  }, [])

  const metricas = [
    {
      icon: DollarSign,
      value: '$2.4B',
      label: 'MXN Analizados',
      color: 'teseo'
    },
    {
      icon: Home,
      value: '847',
      label: 'Terrenos Vendidos',
      color: 'success'
    },
    {
      icon: TrendingUp,
      value: '1,247',
      label: 'Simulaciones este mes',
      color: 'warning'
    }
  ]

  const handleStartSimulation = (e) => {
    e.preventDefault()
    if (email) {
      // Guardar email para pre-fill en el registro
      localStorage.setItem('datalpine_email_prefill', email)
    }
    // Track evento de demo agendada
    trackDemoAgendada('hero_quick_start')
    // Navegar directamente al checkout/registro
    onAgendarDemo()
  }

  const handleGoogleLogin = () => {
    // Placeholder para OAuth con Google
    alert('Google OAuth: Próximamente. Por ahora usa el formulario de registro.')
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
                Simulador Financiero Inmobiliario
              </span>
            </motion.div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Simulador Financiero Inmobiliario
              <span className="block glow-text mt-2 text-3xl md:text-4xl lg:text-5xl">
                Analiza Créditos Hipotecarios en 15 Minutos
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-industrial-300 mb-8 leading-relaxed">
              Calcula TIR, VAN, DTI y riesgo crediticio para terrenos, casas y desarrollos en México.
              Modelo profesional con integración INFONAVIT, FOVISSSTE e IMSS.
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
                      <Icon className={`text-${metrica.color}-400`} size={16} />
                      <span className={`text-2xl md:text-3xl font-bold text-${metrica.color}-400`}>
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
                onClick={() => {
                  trackDemoAgendada('hero_main_cta')
                  onAgendarDemo()
                }}
                className="btn-primary py-4 px-8 text-lg flex items-center justify-center gap-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span>Agendar Demo Personalizada</span>
                <ChevronRight size={20} />
              </motion.button>

              <motion.button
                onClick={() => setShowVideo(true)}
                className="btn-secondary py-4 px-8 text-lg flex items-center justify-center gap-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Play size={20} />
                <span>Ver Video Demo</span>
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
                O empieza tu simulación ahora:
              </p>

              <form onSubmit={handleStartSimulation} className="space-y-3">
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-industrial-400" size={18} />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="tu@email.com"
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
                  <span>Empezar Simulación</span>
                  <ChevronRight size={16} />
                </motion.button>

                {/* Google Button */}
                <motion.button
                  type="button"
                  onClick={handleGoogleLogin}
                  className="w-full py-3 px-6 bg-white hover:bg-industrial-100 text-industrial-900 rounded-lg font-semibold flex items-center justify-center gap-2 transition-colors text-sm"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  <span>Continuar con Google</span>
                </motion.button>
              </form>
            </motion.div>

            {/* Login Link */}
            <motion.div
              className="text-center sm:text-left"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <button
                onClick={() => onNavigate?.('login')}
                className="text-industrial-300 hover:text-teseo-400 text-sm transition-colors inline-flex items-center gap-2"
              >
                <span>¿Ya eres cliente?</span>
                <span className="font-semibold underline">Iniciar Sesión →</span>
              </button>
            </motion.div>

            {/* Trust Signals */}
            <motion.div
              className="mt-8 pt-8 border-t border-industrial-700"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              <p className="text-sm text-industrial-400 mb-3">
                Desarrollado por Teseo Data Lab
              </p>
              <div className="flex items-center gap-6 text-sm">
                <div className="flex items-center gap-2 text-success-400">
                  <div className="w-1.5 h-1.5 bg-success-400 rounded-full" />
                  <span>75% menos tiempo</span>
                </div>
                <div className="flex items-center gap-2 text-success-400">
                  <div className="w-1.5 h-1.5 bg-success-400 rounded-full" />
                  <span>25% más aprobaciones</span>
                </div>
                <div className="flex items-center gap-2 text-success-400">
                  <div className="w-1.5 h-1.5 bg-success-400 rounded-full" />
                  <span>90% menos errores</span>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Columna Derecha - Video/Screenshot Placeholder */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="relative aspect-video bg-gradient-to-br from-industrial-800 to-industrial-900 rounded-2xl overflow-hidden border border-industrial-700 shadow-2xl">
              {/* Placeholder para video/screenshot */}
              {showVideo ? (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <Play className="text-teseo-400 mx-auto mb-4" size={64} />
                    <p className="text-white text-lg">Video Demo Aquí</p>
                    <p className="text-industrial-400 text-sm mt-2">
                      Integrar video desde Vimeo/YouTube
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

            {/* Floating badge */}
            <motion.div
              className="absolute -top-4 -right-4 bg-gradient-to-br from-teseo-500 to-teseo-600 rounded-2xl p-4 shadow-xl"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8 }}
            >
              <p className="text-white font-bold text-2xl">$22.9M</p>
              <p className="text-white/80 text-xs">Ingresos Año 1</p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Background decorations */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-teseo-500/10 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-tech-500/10 rounded-full blur-3xl -z-10" />

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-5 -z-10" />
    </section>
  )
}
