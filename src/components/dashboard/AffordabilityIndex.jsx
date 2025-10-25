import { motion } from 'framer-motion'
import { DollarSign, TrendingUp, TrendingDown, AlertCircle, CheckCircle2, Info } from 'lucide-react'

export default function AffordabilityIndex({ resultado, formData }) {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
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

  const pagoMensual = resultado.calculoFinanciero?.pagoPeriodicoPrincipal || 0
  const ingresoMensual = getIngresoMensual(formData.rangoIngresos)

  // Calcular métricas de asequibilidad
  const porcentajeIngreso = (pagoMensual / ingresoMensual) * 100
  const ingresoRecomendado = (pagoMensual / 0.30) // 30% es el límite recomendado
  const diferencia = ingresoMensual - ingresoRecomendado
  const ingresoAnual = ingresoMensual * 12
  const precioTerreno = resultado.condicionesCredito?.precioTerreno || 0
  const relacionPrecioIngreso = precioTerreno / ingresoAnual

  // Determinar status
  const getAffordabilityStatus = () => {
    if (porcentajeIngreso <= 30) {
      return {
        level: 'excelente',
        color: 'emerald',
        emoji: '🟢',
        label: 'Asequible',
        message: 'Tu pago mensual está dentro del rango recomendado'
      }
    } else if (porcentajeIngreso <= 40) {
      return {
        level: 'bueno',
        color: 'blue',
        emoji: '🔵',
        label: 'Manejable',
        message: 'El pago es manejable pero requiere disciplina financiera'
      }
    } else if (porcentajeIngreso <= 50) {
      return {
        level: 'moderado',
        color: 'amber',
        emoji: '🟡',
        label: 'Ajustado',
        message: 'El pago representa una carga financiera significativa'
      }
    } else {
      return {
        level: 'alto',
        color: 'red',
        emoji: '🔴',
        label: 'Riesgo Alto',
        message: 'El pago excede significativamente el rango recomendado'
      }
    }
  }

  const status = getAffordabilityStatus()

  // Calcular affordability score (0-100)
  const affordabilityScore = Math.max(0, Math.min(100, 100 - (porcentajeIngreso - 30)))

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="dashboard-panel">
        <div className="flex items-center mb-2">
          <DollarSign className="text-success-400 mr-2" size={24} />
          <h3 className="text-xl font-bold text-white">Índice de Asequibilidad</h3>
        </div>
        <p className="text-sm text-industrial-400">
          Análisis de capacidad de pago y recomendaciones
        </p>
      </div>

      {/* Main Status Card */}
      <motion.div
        className={`dashboard-panel bg-gradient-to-br from-${status.color}-500/20 to-industrial-800 border-2 border-${status.color}-500/50`}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <div className="text-center mb-6">
          <div className="text-6xl mb-3">{status.emoji}</div>
          <h4 className={`text-2xl font-bold text-${status.color}-400 mb-2`}>{status.label}</h4>
          <p className="text-sm text-industrial-300">{status.message}</p>
        </div>

        {/* Main Metric */}
        <div className="bg-industrial-900/50 rounded-xl p-6 mb-6">
          <div className="text-center mb-4">
            <p className="text-xs text-industrial-400 mb-2">Tu Pago Mensual Representa</p>
            <motion.div
              className={`text-6xl font-bold text-${status.color}-400`}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
            >
              {porcentajeIngreso.toFixed(0)}%
            </motion.div>
            <p className="text-sm text-industrial-400 mt-2">de tus ingresos mensuales</p>
          </div>

          {/* Progress Bar */}
          <div className="relative">
            {/* Zone markers */}
            <div className="flex justify-between text-xs text-industrial-500 mb-1">
              <span>0%</span>
              <span className="text-emerald-400 font-semibold">30%</span>
              <span className="text-amber-400">50%</span>
              <span>100%</span>
            </div>

            {/* Bar background with zones */}
            <div className="h-6 bg-industrial-700 rounded-full relative overflow-hidden mb-2">
              {/* Zone colors */}
              <div className="absolute inset-0 flex">
                <div className="w-[30%] bg-emerald-500/20"></div>
                <div className="w-[20%] bg-amber-500/20"></div>
                <div className="w-[50%] bg-red-500/20"></div>
              </div>

              {/* Progress indicator */}
              <motion.div
                className={`absolute top-0 left-0 h-full bg-gradient-to-r from-${status.color}-500 to-${status.color}-400`}
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(100, porcentajeIngreso)}%` }}
                transition={{ duration: 1.5, ease: "easeOut" }}
              />

              {/* Marker at current position */}
              <motion.div
                className="absolute top-1/2 -translate-y-1/2 w-1 h-8 bg-white shadow-lg"
                initial={{ left: 0 }}
                animate={{ left: `${Math.min(100, porcentajeIngreso)}%` }}
                transition={{ duration: 1.5, ease: "easeOut" }}
              />
            </div>

            {/* Zone labels */}
            <div className="flex justify-between text-[9px] text-industrial-500">
              <span className="text-emerald-400">Ideal (&lt;30%)</span>
              <span className="text-amber-400">Moderado (30-50%)</span>
              <span className="text-red-400">Alto (&gt;50%)</span>
            </div>
          </div>
        </div>

        {/* Comparison Grid */}
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center p-3 bg-industrial-700/30 rounded-lg">
            <p className="text-xs text-industrial-400 mb-1">Pago Mensual</p>
            <p className="text-lg font-bold text-white">{formatCurrency(pagoMensual)}</p>
          </div>
          <div className="text-center p-3 bg-industrial-700/30 rounded-lg">
            <p className="text-xs text-industrial-400 mb-1">Tu Ingreso</p>
            <p className="text-lg font-bold text-white">{formatCurrency(ingresoMensual)}</p>
          </div>
          <div className="text-center p-3 bg-industrial-700/30 rounded-lg">
            <p className="text-xs text-industrial-400 mb-1">Ingreso Ideal</p>
            <p className="text-lg font-bold text-emerald-400">{formatCurrency(ingresoRecomendado)}</p>
          </div>
        </div>
      </motion.div>

      {/* Detailed Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Debt-to-Income Ratio */}
        <motion.div
          className="dashboard-panel bg-gradient-to-br from-blue-500/10 to-industrial-800 border border-blue-500/30"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-sm font-bold text-white flex items-center gap-2">
              <TrendingUp size={16} className="text-blue-400" />
              Relación Deuda-Ingreso
            </h4>
            {porcentajeIngreso <= 30 ? (
              <CheckCircle2 size={18} className="text-emerald-400" />
            ) : (
              <AlertCircle size={18} className="text-amber-400" />
            )}
          </div>

          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-xs text-industrial-400">Recomendado (max)</span>
              <span className="text-sm font-semibold text-emerald-400">30%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-xs text-industrial-400">Tu proporción</span>
              <span className={`text-sm font-semibold text-${status.color}-400`}>
                {porcentajeIngreso.toFixed(1)}%
              </span>
            </div>
            <div className="flex justify-between items-center pt-3 border-t border-industrial-600">
              <span className="text-xs text-industrial-400">Diferencia</span>
              <span className={`text-sm font-semibold flex items-center gap-1 ${
                porcentajeIngreso <= 30 ? 'text-emerald-400' : 'text-red-400'
              }`}>
                {porcentajeIngreso <= 30 ? (
                  <TrendingDown size={14} />
                ) : (
                  <TrendingUp size={14} />
                )}
                {Math.abs(porcentajeIngreso - 30).toFixed(1)}%
              </span>
            </div>
          </div>
        </motion.div>

        {/* Price-to-Income Ratio */}
        <motion.div
          className="dashboard-panel bg-gradient-to-br from-violet-500/10 to-industrial-800 border border-violet-500/30"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-sm font-bold text-white flex items-center gap-2">
              <DollarSign size={16} className="text-violet-400" />
              Relación Precio-Ingreso Anual
            </h4>
            <Info size={18} className="text-violet-400" />
          </div>

          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-xs text-industrial-400">Precio del terreno</span>
              <span className="text-sm font-semibold text-white">{formatCurrency(precioTerreno)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-xs text-industrial-400">Ingreso anual</span>
              <span className="text-sm font-semibold text-white">{formatCurrency(ingresoAnual)}</span>
            </div>
            <div className="flex justify-between items-center pt-3 border-t border-industrial-600">
              <span className="text-xs text-industrial-400">Multiplicador</span>
              <span className="text-lg font-bold text-violet-400">
                {relacionPrecioIngreso.toFixed(1)}x
              </span>
            </div>
          </div>

          <div className="mt-3 p-2 bg-violet-500/10 rounded-lg">
            <p className="text-xs text-violet-300">
              {relacionPrecioIngreso <= 3 && '✓ Excelente relación precio-ingreso'}
              {relacionPrecioIngreso > 3 && relacionPrecioIngreso <= 5 && '→ Relación razonable precio-ingreso'}
              {relacionPrecioIngreso > 5 && '⚠️ El precio es alto relativo a tu ingreso anual'}
            </p>
          </div>
        </motion.div>
      </div>

      {/* Recommendations */}
      <motion.div
        className={`dashboard-panel ${
          diferencia >= 0
            ? 'bg-gradient-to-r from-emerald-500/10 to-blue-500/10 border border-emerald-500/30'
            : 'bg-gradient-to-r from-amber-500/10 to-red-500/10 border border-amber-500/30'
        }`}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <h4 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
          {diferencia >= 0 ? (
            <CheckCircle2 size={16} className="text-emerald-400" />
          ) : (
            <AlertCircle size={16} className="text-amber-400" />
          )}
          {diferencia >= 0 ? 'Situación Favorable' : 'Recomendaciones'}
        </h4>

        <div className="space-y-2 text-sm text-industrial-300">
          {diferencia >= 0 ? (
            <>
              <p>✓ Tu ingreso actual es <strong className="text-emerald-400">suficiente</strong> para este crédito siguiendo las mejores prácticas financieras.</p>
              <p>✓ Mantienes un margen de <strong className="text-emerald-400">{formatCurrency(Math.abs(diferencia))}</strong> para otros gastos mensuales.</p>
            </>
          ) : (
            <>
              <p>⚠️ Para cumplir con el estándar del 30%, necesitarías ingresos de <strong className="text-amber-400">{formatCurrency(ingresoRecomendado)}</strong>/mes.</p>
              <p>💡 <strong>Opciones para mejorar:</strong></p>
              <ul className="list-disc list-inside pl-4 space-y-1">
                <li>Aumentar el enganche para reducir el monto financiado</li>
                <li>Extender el plazo para reducir pagos mensuales</li>
                <li>Considerar un lote de menor precio</li>
                <li>Buscar co-acreditación para combinar ingresos</li>
              </ul>
            </>
          )}
        </div>
      </motion.div>
    </div>
  )
}
