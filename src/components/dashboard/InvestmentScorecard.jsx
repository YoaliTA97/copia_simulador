import { motion } from 'framer-motion'
import { Award, TrendingUp, Shield, Droplet, DollarSign, Home } from 'lucide-react'

export default function InvestmentScorecard({ resultado, formData }) {
  // Calcular scores individuales (0-100)
  const calculateScores = () => {
    // 1. Rentabilidad Score (basado en ROI y plusvalía)
    const roi = resultado.analisisROI?.metricas?.roiAnualPromedio || 0
    const rentabilidadScore = Math.min(100, (roi / 30) * 100) // 30% ROI = score 100

    // 2. Riesgo Score (basado en nivel de riesgo del modelo)
    const nivelRiesgo = resultado.evaluacionRiesgo?.nivelRiesgo || 'Medio'
    const riesgoScore = nivelRiesgo === 'Riesgo Bajo' ? 95
                      : nivelRiesgo === 'Riesgo Medio' ? 75
                      : nivelRiesgo === 'Riesgo Alto' ? 45
                      : 25

    // 3. Liquidez Score (basado en relación pago/ingreso)
    const pagoMensual = resultado.calculoFinanciero?.pagoPeriodicoPrincipal || 0
    const ingresoEstimado = getIngresoMensual(formData.rangoIngresos)
    const relacionPagoIngreso = (pagoMensual / ingresoEstimado) * 100
    const liquidezScore = relacionPagoIngreso <= 30 ? 95
                        : relacionPagoIngreso <= 40 ? 80
                        : relacionPagoIngreso <= 50 ? 65
                        : relacionPagoIngreso <= 60 ? 45
                        : 25

    // 4. Plusvalía Score (basado en zona)
    const zona = formData.zonaLote || 'Estándar'
    const plusvaliaScore = zona === 'Premium' ? 95
                         : zona === 'Intermedia' ? 80
                         : 70

    // 5. Asequibilidad Score (relación precio/ingreso anual)
    const precioTerreno = resultado.condicionesCredito?.precioTerreno || 0
    const ingresoAnual = ingresoEstimado * 12
    const relacionPrecioIngreso = precioTerreno / ingresoAnual
    const asequibilidadScore = relacionPrecioIngreso <= 3 ? 95
                             : relacionPrecioIngreso <= 4 ? 80
                             : relacionPrecioIngreso <= 5 ? 65
                             : relacionPrecioIngreso <= 6 ? 50
                             : 30

    // Score General (promedio ponderado)
    const scoreGeneral = Math.round(
      (rentabilidadScore * 0.25) +
      (riesgoScore * 0.25) +
      (liquidezScore * 0.20) +
      (plusvaliaScore * 0.15) +
      (asequibilidadScore * 0.15)
    )

    return {
      general: scoreGeneral,
      rentabilidad: Math.round(rentabilidadScore),
      riesgo: Math.round(riesgoScore),
      liquidez: Math.round(liquidezScore),
      plusvalia: Math.round(plusvaliaScore),
      asequibilidad: Math.round(asequibilidadScore)
    }
  }

  const getIngresoMensual = (rangoIngresos) => {
    const rangos = {
      'Menos de 10K': 8000,
      '10-15K': 12500,
      '15-20K': 17500,
      '20-25K': 22500,
      '25-30K': 27500,
      '30-35K': 32500,
      '35-40K': 37500,
      '40-45K': 42500,
      '45-50K': 47500,
      '50-55K': 52500,
      '55-60K': 57500,
      '60-65K': 62500,
      '65-70K': 67500,
      '70-75K': 72500,
      'Más de 75K': 80000
    }
    return rangos[rangoIngresos] || 27500
  }

  const getScoreColor = (score) => {
    if (score >= 80) return { color: 'emerald', emoji: '🟢', label: 'Excelente' }
    if (score >= 60) return { color: 'blue', emoji: '🟡', label: 'Bueno' }
    if (score >= 40) return { color: 'amber', emoji: '🟠', label: 'Regular' }
    return { color: 'red', emoji: '🔴', label: 'Bajo' }
  }

  const getStarRating = (score) => {
    if (score >= 90) return '⭐⭐⭐⭐⭐'
    if (score >= 75) return '⭐⭐⭐⭐'
    if (score >= 60) return '⭐⭐⭐'
    if (score >= 40) return '⭐⭐'
    return '⭐'
  }

  const scores = calculateScores()
  const generalInfo = getScoreColor(scores.general)

  const metrics = [
    {
      key: 'rentabilidad',
      label: 'Rentabilidad',
      icon: TrendingUp,
      score: scores.rentabilidad,
      description: 'Potencial de ganancia'
    },
    {
      key: 'riesgo',
      label: 'Riesgo',
      icon: Shield,
      score: scores.riesgo,
      description: 'Nivel de seguridad'
    },
    {
      key: 'liquidez',
      label: 'Liquidez',
      icon: Droplet,
      score: scores.liquidez,
      description: 'Capacidad de pago'
    },
    {
      key: 'plusvalia',
      label: 'Plusvalía',
      icon: Home,
      score: scores.plusvalia,
      description: 'Crecimiento esperado'
    },
    {
      key: 'asequibilidad',
      label: 'Asequibilidad',
      icon: DollarSign,
      score: scores.asequibilidad,
      description: 'Accesibilidad financiera'
    }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="dashboard-panel">
        <div className="flex items-center mb-2">
          <Award className="text-teseo-400 mr-2" size={24} />
          <h3 className="text-xl font-bold text-white">Investment Scorecard</h3>
        </div>
        <p className="text-sm text-industrial-400">
          Evaluación integral de tu inversión
        </p>
      </div>

      {/* Score General - Hero Card */}
      <motion.div
        className="dashboard-panel bg-gradient-to-br from-teseo-500/20 via-industrial-800 to-industrial-900 border-2 border-teseo-500/50 relative overflow-hidden"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        {/* Background glow effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-teseo-500/10 to-transparent opacity-50"></div>

        <div className="relative z-10">
          <div className="text-center mb-6">
            <p className="text-sm text-teseo-300 font-semibold mb-2">SCORE GENERAL DE INVERSIÓN</p>

            {/* Circular Score Display */}
            <div className="relative inline-block">
              <svg className="w-48 h-48" viewBox="0 0 200 200">
                {/* Background circle */}
                <circle
                  cx="100"
                  cy="100"
                  r="85"
                  fill="none"
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth="12"
                />
                {/* Progress circle */}
                <motion.circle
                  cx="100"
                  cy="100"
                  r="85"
                  fill="none"
                  stroke="url(#scoreGradient)"
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeDasharray={`${2 * Math.PI * 85}`}
                  strokeDashoffset={`${2 * Math.PI * 85 * (1 - scores.general / 100)}`}
                  transform="rotate(-90 100 100)"
                  initial={{ strokeDashoffset: 2 * Math.PI * 85 }}
                  animate={{ strokeDashoffset: 2 * Math.PI * 85 * (1 - scores.general / 100) }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                />
                <defs>
                  <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#00d4ff" />
                    <stop offset="100%" stopColor="#0099ff" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Score number in center */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <motion.div
                  className="text-6xl font-bold bg-gradient-to-r from-teseo-400 to-blue-400 bg-clip-text text-transparent"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5, duration: 0.5 }}
                >
                  {scores.general}
                </motion.div>
                <div className="text-xl text-industrial-300">/100</div>
              </div>
            </div>

            {/* Rating */}
            <div className="mt-4">
              <div className="text-3xl mb-2">{getStarRating(scores.general)}</div>
              <div className="flex items-center justify-center gap-2">
                <span className="text-2xl">{generalInfo.emoji}</span>
                <span className={`text-lg font-bold text-${generalInfo.color}-400`}>
                  {generalInfo.label}
                </span>
              </div>
            </div>
          </div>

          {/* Quick Summary */}
          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-teseo-500/30">
            <div className="text-center">
              <p className="text-xs text-industrial-400 mb-1">Mejor Aspecto</p>
              <p className="text-sm font-bold text-emerald-400">
                {metrics.reduce((max, m) => m.score > max.score ? m : max).label}
              </p>
            </div>
            <div className="text-center">
              <p className="text-xs text-industrial-400 mb-1">A Mejorar</p>
              <p className="text-sm font-bold text-amber-400">
                {metrics.reduce((min, m) => m.score < min.score ? m : min).label}
              </p>
            </div>
            <div className="text-center">
              <p className="text-xs text-industrial-400 mb-1">Categoría</p>
              <p className="text-sm font-bold text-white">
                {scores.general >= 80 ? 'Premium' : scores.general >= 60 ? 'Sólida' : 'Moderada'}
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Individual Scores Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {metrics.map((metric, index) => {
          const info = getScoreColor(metric.score)
          const Icon = metric.icon

          return (
            <motion.div
              key={metric.key}
              className={`
                dashboard-panel bg-gradient-to-br from-${info.color}-500/10 to-industrial-800
                border border-${info.color}-500/30 hover:border-${info.color}-500/50
                transition-all duration-300 group cursor-pointer
              `}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
              whileHover={{ y: -4, scale: 1.02 }}
            >
              <div className="flex items-start justify-between mb-3">
                <div className={`w-10 h-10 rounded-lg bg-${info.color}-500/20 flex items-center justify-center`}>
                  <Icon className={`text-${info.color}-400`} size={20} />
                </div>
                <div className="text-right">
                  <span className="text-2xl">{info.emoji}</span>
                </div>
              </div>

              <h4 className="text-sm font-semibold text-white mb-1">{metric.label}</h4>
              <p className="text-xs text-industrial-400 mb-3">{metric.description}</p>

              {/* Score bar */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className={`text-2xl font-bold text-${info.color}-400`}>
                    {metric.score}
                  </span>
                  <span className="text-xs text-industrial-400">/100</span>
                </div>

                <div className="h-2 bg-industrial-700 rounded-full overflow-hidden">
                  <motion.div
                    className={`h-full bg-gradient-to-r from-${info.color}-500 to-${info.color}-400 rounded-full`}
                    initial={{ width: 0 }}
                    animate={{ width: `${metric.score}%` }}
                    transition={{ duration: 1, delay: 0.2 * index }}
                  />
                </div>

                <div className="flex justify-between text-xs">
                  <span className="text-industrial-500">0</span>
                  <span className={`font-semibold text-${info.color}-400`}>{info.label}</span>
                  <span className="text-industrial-500">100</span>
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Insights */}
      <motion.div
        className="dashboard-panel bg-gradient-to-r from-blue-500/10 to-teseo-500/10 border border-blue-500/30"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        <h4 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
          <Award size={16} className="text-blue-400" />
          Resumen del Análisis
        </h4>
        <div className="space-y-2 text-sm text-industrial-300">
          {scores.general >= 80 && (
            <p>✓ <strong className="text-emerald-400">Inversión Premium:</strong> Esta propiedad presenta métricas excepcionales en la mayoría de categorías.</p>
          )}
          {scores.rentabilidad >= 80 && (
            <p>✓ <strong className="text-emerald-400">Alta Rentabilidad:</strong> El ROI proyectado supera el promedio del mercado.</p>
          )}
          {scores.liquidez < 60 && (
            <p>⚠️ <strong className="text-amber-400">Liquidez Ajustada:</strong> Los pagos mensuales representan una proporción alta de tus ingresos.</p>
          )}
          {scores.plusvalia >= 85 && (
            <p>✓ <strong className="text-emerald-400">Zona Premium:</strong> Ubicación con excelente potencial de plusvalía.</p>
          )}
        </div>
      </motion.div>
    </div>
  )
}
