/**
 * Dashboard Principal - Página después del Login
 * Centro de acceso a todos los módulos del sistema
 */

import { motion } from 'framer-motion'
import { Calculator, FileText, TrendingUp, Users, Settings, ChevronRight } from 'lucide-react'

export default function MainDashboard({ onNavigate, currentUser }) {
  const modules = [
    {
      id: 'simulator',
      title: 'Simulador de Crédito',
      description: 'Crea simulaciones financieras con análisis avanzado de riesgo y ROI',
      icon: Calculator,
      color: 'teseo',
      stats: { label: 'Crear nueva', value: 'simulación' },
      gradient: 'from-teseo-500 to-purple-500'
    },
    {
      id: 'solicitudes',
      title: 'Solicitudes de Crédito',
      description: 'Gestiona y da seguimiento a las solicitudes de crédito de clientes',
      icon: FileText,
      color: 'tech',
      stats: { label: 'Gestionar', value: 'solicitudes' },
      gradient: 'from-tech-500 to-cyan-500'
    },
    {
      id: 'history',
      title: 'Historial de Simulaciones',
      description: 'Consulta simulaciones guardadas con filtros y búsqueda avanzada',
      icon: TrendingUp,
      color: 'success',
      stats: { label: 'Ver', value: 'historial' },
      gradient: 'from-success-500 to-emerald-500'
    },
    {
      id: 'clients',
      title: 'Base de Clientes',
      description: 'Administra la información de tus clientes y prospectos',
      icon: Users,
      color: 'warning',
      stats: { label: 'Gestionar', value: 'clientes' },
      gradient: 'from-warning-500 to-yellow-500',
      disabled: true
    }
  ]

  // Mensaje de bienvenida basado en la hora
  const getGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return '¡Buenos días'
    if (hour < 18) return '¡Buenas tardes'
    return '¡Buenas noches'
  }

  return (
    <div className="min-h-[calc(100vh-64px-200px)] px-4 py-12">
      <div className="max-w-7xl mx-auto">
        {/* Header de bienvenida */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">
            {getGreeting()}, <span className="glow-text">{currentUser.nombre.split(' ')[0]}</span>! 👋
          </h1>
          <p className="text-xl text-industrial-300">
            ¿Qué te gustaría hacer hoy?
          </p>
        </motion.div>

        {/* Grid de Módulos */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {modules.map((module, index) => {
            const Icon = module.icon
            const isDisabled = module.disabled

            return (
              <motion.div
                key={module.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <motion.button
                  onClick={() => !isDisabled && onNavigate(module.id)}
                  disabled={isDisabled}
                  className={`
                    w-full card-glass-strong p-8 text-left transition-all group
                    ${isDisabled
                      ? 'opacity-50 cursor-not-allowed'
                      : 'hover:shadow-2xl cursor-pointer'
                    }
                  `}
                  whileHover={!isDisabled ? { y: -5, scale: 1.02 } : {}}
                  whileTap={!isDisabled ? { scale: 0.98 } : {}}
                >
                  <div className="flex items-start justify-between mb-6">
                    <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${module.gradient} flex items-center justify-center`}>
                      <Icon className="text-white" size={32} />
                    </div>

                    {!isDisabled && (
                      <motion.div
                        className={`w-10 h-10 rounded-lg bg-${module.color}-500/20 flex items-center justify-center`}
                        whileHover={{ scale: 1.1, rotate: 5 }}
                      >
                        <ChevronRight className={`text-${module.color}-400`} size={24} />
                      </motion.div>
                    )}

                    {isDisabled && (
                      <span className="px-3 py-1 bg-industrial-700 text-industrial-400 text-xs font-semibold rounded-full">
                        Próximamente
                      </span>
                    )}
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-3">
                    {module.title}
                  </h3>

                  <p className="text-industrial-300 mb-6 leading-relaxed">
                    {module.description}
                  </p>

                  <div className="flex items-center gap-2 text-sm">
                    <span className={`text-${module.color}-400 font-semibold`}>
                      {module.stats.label}
                    </span>
                    <span className="text-industrial-400">{module.stats.value}</span>
                    {!isDisabled && (
                      <ChevronRight className={`text-${module.color}-400 ml-auto group-hover:translate-x-1 transition-transform`} size={20} />
                    )}
                  </div>
                </motion.button>
              </motion.div>
            )
          })}
        </div>

        {/* Quick Stats */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {[
            { label: 'Simulaciones', value: '24', color: 'teseo' },
            { label: 'Solicitudes', value: '12', color: 'tech' },
            { label: 'Aprobadas', value: '8', color: 'success' },
            { label: 'Clientes', value: '45', color: 'warning' }
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              className="card-glass p-4 text-center"
              whileHover={{ scale: 1.05 }}
              transition={{ delay: index * 0.05 }}
            >
              <div className={`text-3xl font-bold text-${stat.color}-400 mb-1`}>
                {stat.value}
              </div>
              <div className="text-sm text-industrial-400">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Info Card del Usuario */}
        <motion.div
          className="mt-12 card-glass-strong p-6 flex items-center justify-between"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-teseo-500/20 border border-teseo-500/50 flex items-center justify-center">
              <span className="text-teseo-400 text-xl font-bold">
                {currentUser.nombre.charAt(0)}
              </span>
            </div>
            <div>
              <p className="text-white font-semibold">{currentUser.nombre}</p>
              <p className="text-industrial-400 text-sm">{currentUser.rol}</p>
            </div>
          </div>

          <button
            className="btn-secondary text-sm flex items-center gap-2 opacity-50 cursor-not-allowed"
            disabled
          >
            <Settings size={18} />
            <span>Configuración</span>
          </button>
        </motion.div>
      </div>
    </div>
  )
}
