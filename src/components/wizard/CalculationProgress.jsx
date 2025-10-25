import { motion } from 'framer-motion'
import { Calculator, Zap, BarChart3, CheckCircle, TrendingUp } from 'lucide-react'

export default function CalculationProgress({ progress }) {
  const calculationSteps = [
    { icon: Calculator, label: 'Analizando datos del terreno', color: 'text-teseo-400' },
    { icon: Zap, label: 'Evaluando perfil crediticio', color: 'text-success-400' },
    { icon: BarChart3, label: 'Calculando condiciones financieras', color: 'text-tech-400' },
    { icon: TrendingUp, label: 'Proyectando ROI y plusvalía', color: 'text-warning-400' },
    { icon: CheckCircle, label: 'Generando recomendaciones', color: 'text-teseo-400' }
  ]

  const currentCalculationStep = Math.floor((progress / 100) * calculationSteps.length)

  return (
    <div className="min-h-screen bg-industrial-900 industrial-grid flex items-center justify-center px-4">
      <motion.div
        className="max-w-2xl w-full text-center"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
      >
        {/* ========== HEADER ========== */}
        <motion.div className="mb-12">
          <div className="flex items-center justify-center mb-6">
            {/* Icono giratorio */}
            <div className="w-16 h-16 bg-gradient-teseo rounded-xl flex items-center justify-center mr-4 neon-glow">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              >
                <Calculator className="text-white" size={32} />
              </motion.div>
            </div>

            {/* Título */}
            <h1 className="text-4xl font-bold text-white">
              Calculando tu <span className="glow-text">Crédito</span>
            </h1>
          </div>

          <p className="text-xl text-industrial-300">
            Procesando {calculationSteps.length} etapas de análisis con datos del mercado inmobiliario
          </p>
        </motion.div>

        {/* ========== CÍRCULO DE PROGRESO ========== */}
        <motion.div className="relative w-48 h-48 mx-auto mb-12">
          {/* SVG Circle */}
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
            {/* Background circle */}
            <circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke="rgba(71, 85, 105, 0.3)"
              strokeWidth="8"
            />

            {/* Progress circle */}
            <motion.circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke="url(#gradient)"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={283} // 2 * PI * 45
              initial={{ strokeDashoffset: 283 }}
              animate={{ strokeDashoffset: 283 - (283 * progress) / 100 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            />

            {/* Gradient definition */}
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="oklch(0.61 0.24 290)" />
                <stop offset="50%" stopColor="oklch(0.55 0.18 250)" />
                <stop offset="100%" stopColor="oklch(0.62 0.20 145)" />
              </linearGradient>
            </defs>
          </svg>

          {/* Center Content - Porcentaje */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <motion.div
                className="text-4xl font-bold text-white mb-2"
                key={progress}
                initial={{ scale: 1.2 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.3 }}
              >
                {progress}%
              </motion.div>
              <div className="text-sm text-industrial-300">Completado</div>
            </div>
          </div>

          {/* Glow effect */}
          <motion.div
            className="absolute inset-0 rounded-full opacity-30"
            animate={{
              boxShadow: [
                '0 0 20px rgba(139, 92, 246, 0.5)',
                '0 0 40px rgba(139, 92, 246, 0.8)',
                '0 0 20px rgba(139, 92, 246, 0.5)'
              ]
            }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.div>

        {/* ========== CALCULATION STEPS ========== */}
        <motion.div className="space-y-4 mb-12">
          {calculationSteps.map((step, index) => {
            const StepIcon = step.icon
            const isCompleted = index < currentCalculationStep
            const isActive = index === currentCalculationStep
            const isUpcoming = index > currentCalculationStep

            return (
              <motion.div
                key={index}
                className={`
                  flex items-center justify-center space-x-4 py-3 px-6 rounded-xl
                  transition-all duration-500
                  ${
                    isActive
                      ? 'bg-teseo-500/10 border border-teseo-500/30'
                      : isCompleted
                      ? 'bg-success-500/5 border border-success-500/20'
                      : 'bg-industrial-800/50 border border-industrial-600/30'
                  }
                `}
              >
                {/* Icon */}
                <div
                  className={`
                  w-8 h-8 rounded-full flex items-center justify-center
                  ${
                    isCompleted
                      ? 'bg-success-500'
                      : isActive
                      ? 'bg-teseo-500'
                      : 'bg-industrial-600'
                  }
                `}
                >
                  {isCompleted ? (
                    <CheckCircle className="text-white" size={16} />
                  ) : isActive ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    >
                      <StepIcon className="text-white" size={16} />
                    </motion.div>
                  ) : (
                    <StepIcon className="text-industrial-400" size={16} />
                  )}
                </div>

                {/* Label */}
                <span
                  className={`
                  font-medium transition-colors duration-300
                  ${
                    isActive
                      ? 'text-teseo-300'
                      : isCompleted
                      ? 'text-success-300'
                      : 'text-industrial-400'
                  }
                `}
                >
                  {step.label}
                </span>

                {/* Dots animados (solo en activo) */}
                {isActive && (
                  <motion.div className="flex space-x-1">
                    <motion.div
                      className="w-2 h-2 bg-teseo-400 rounded-full"
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 0.8, repeat: Infinity, delay: 0 }}
                    />
                    <motion.div
                      className="w-2 h-2 bg-teseo-400 rounded-full"
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 0.8, repeat: Infinity, delay: 0.2 }}
                    />
                    <motion.div
                      className="w-2 h-2 bg-teseo-400 rounded-full"
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 0.8, repeat: Infinity, delay: 0.4 }}
                    />
                  </motion.div>
                )}
              </motion.div>
            )
          })}
        </motion.div>

        {/* ========== FUN FACT ========== */}
        <motion.div className="card-glass p-6 text-left max-w-lg mx-auto">
          <h3 className="text-white font-semibold mb-3 flex items-center">
            <div className="w-6 h-6 bg-teseo-500/20 rounded-full flex items-center justify-center mr-2">
              💡
            </div>
            ¿Sabías que?
          </h3>
          <p className="text-industrial-300 text-sm">
            Los terrenos en Tulancingo tienen una plusvalía promedio anual de
            <span className="text-success-400 font-semibold"> 12.8%</span>, superando el promedio nacional.
            Con un crédito bien estructurado, tu inversión puede crecer significativamente en pocos años.
          </p>
        </motion.div>
      </motion.div>
    </div>
  )
}
