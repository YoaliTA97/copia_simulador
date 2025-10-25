import { motion } from 'framer-motion'
import { Shield, AlertTriangle, AlertCircle, CheckCircle2, TrendingUp, User, DollarSign, FileCheck, CreditCard } from 'lucide-react'

export default function RiskHeatMap({ resultado, formData }) {
  // Categorizar factores de riesgo
  const analyzeRiskFactors = () => {
    const factors = []

    // Factor 1: Relación Deuda-Ingreso
    const pagoMensual = resultado.calculoFinanciero?.pagoPeriodicoPrincipal || 0
    const ingresoMensual = getIngresoMensual(formData.rangoIngresos)
    const relacionPagoIngreso = (pagoMensual / ingresoMensual) * 100

    if (relacionPagoIngreso > 50) {
      factors.push({
        categoria: 'alto',
        factor: 'Relación Deuda-Ingreso',
        valor: `${relacionPagoIngreso.toFixed(0)}%`,
        descripcion: 'El pago mensual excede el 50% de tus ingresos',
        icon: AlertTriangle,
        recomendacion: 'Aumenta el enganche o reduce el monto del crédito'
      })
    } else if (relacionPagoIngreso > 40) {
      factors.push({
        categoria: 'medio',
        factor: 'Relación Deuda-Ingreso',
        valor: `${relacionPagoIngreso.toFixed(0)}%`,
        descripcion: 'El pago mensual representa el 40-50% de tus ingresos',
        icon: AlertCircle,
        recomendacion: 'Considera aumentar el plazo para reducir pagos'
      })
    } else if (relacionPagoIngreso > 30) {
      factors.push({
        categoria: 'medio',
        factor: 'Relación Deuda-Ingreso',
        valor: `${relacionPagoIngreso.toFixed(0)}%`,
        descripcion: 'Ligeramente por arriba del límite recomendado (30%)',
        icon: AlertCircle,
        recomendacion: 'Revisa tu presupuesto para gastos adicionales'
      })
    } else {
      factors.push({
        categoria: 'bajo',
        factor: 'Relación Deuda-Ingreso',
        valor: `${relacionPagoIngreso.toFixed(0)}%`,
        descripcion: 'Dentro del rango recomendado (&lt;30%)',
        icon: CheckCircle2,
        recomendacion: 'Excelente capacidad de pago'
      })
    }

    // Factor 2: Enganche
    const porcentajeEnganche = formData.enganchePorcentaje || 20
    if (porcentajeEnganche < 20) {
      factors.push({
        categoria: 'alto',
        factor: 'Enganche Bajo',
        valor: `${porcentajeEnganche}%`,
        descripcion: 'Enganche menor al 20% aumenta el riesgo',
        icon: AlertTriangle,
        recomendacion: 'Incrementa el enganche para reducir el monto financiado'
      })
    } else if (porcentajeEnganche < 30) {
      factors.push({
        categoria: 'medio',
        factor: 'Enganche',
        valor: `${porcentajeEnganche}%`,
        descripcion: 'Enganche dentro del rango estándar',
        icon: AlertCircle,
        recomendacion: 'Considera aumentar al 30% para mejores tasas'
      })
    } else {
      factors.push({
        categoria: 'bajo',
        factor: 'Enganche',
        valor: `${porcentajeEnganche}%`,
        descripcion: 'Enganche alto reduce el riesgo significativamente',
        icon: CheckCircle2,
        recomendacion: 'Excelente nivel de compromiso inicial'
      })
    }

    // Factor 3: Comprobabilidad de Ingresos
    const tipoIngreso = formData.tipoIngreso || ''
    if (tipoIngreso.includes('No comprobable') || tipoIngreso.includes('25%')) {
      factors.push({
        categoria: 'alto',
        factor: 'Comprobabilidad de Ingresos',
        valor: tipoIngreso,
        descripcion: 'Ingresos no comprobables o parcialmente comprobables',
        icon: AlertTriangle,
        recomendacion: 'Busca formas de comprobar más ingresos'
      })
    } else if (tipoIngreso.includes('50%') || tipoIngreso.includes('75%')) {
      factors.push({
        categoria: 'medio',
        factor: 'Comprobabilidad de Ingresos',
        valor: tipoIngreso,
        descripcion: 'Ingresos parcialmente comprobables',
        icon: AlertCircle,
        recomendacion: 'Mejora la documentación de ingresos si es posible'
      })
    } else {
      factors.push({
        categoria: 'bajo',
        factor: 'Comprobabilidad de Ingresos',
        valor: tipoIngreso,
        descripcion: 'Ingresos completamente comprobables',
        icon: CheckCircle2,
        recomendacion: 'Documentación sólida de ingresos'
      })
    }

    // Factor 4: Plazo del Crédito
    const plazo = formData.plazoAnios || 3
    if (plazo > 10) {
      factors.push({
        categoria: 'medio',
        factor: 'Plazo del Crédito',
        valor: `${plazo} años`,
        descripcion: 'Plazo largo aumenta el costo total por intereses',
        icon: AlertCircle,
        recomendacion: 'Considera reducir el plazo si tu flujo lo permite'
      })
    } else if (plazo >= 5) {
      factors.push({
        categoria: 'medio',
        factor: 'Plazo del Crédito',
        valor: `${plazo} años`,
        descripcion: 'Plazo moderado, balance entre pago e intereses',
        icon: AlertCircle,
        recomendacion: 'Plazo razonable para este tipo de crédito'
      })
    } else {
      factors.push({
        categoria: 'bajo',
        factor: 'Plazo del Crédito',
        valor: `${plazo} años`,
        descripcion: 'Plazo corto minimiza intereses totales',
        icon: CheckCircle2,
        recomendacion: 'Excelente elección para minimizar costos'
      })
    }

    // Factor 5: Historial Crediticio (basado en edad como proxy)
    const rangoEdad = formData.rangoEdad || '33-37'
    const edadNumerica = parseInt(rangoEdad.split('-')[0])
    if (edadNumerica < 25) {
      factors.push({
        categoria: 'medio',
        factor: 'Experiencia Crediticia',
        valor: rangoEdad,
        descripcion: 'Historial crediticio potencialmente limitado',
        icon: AlertCircle,
        recomendacion: 'Construye un historial crediticio sólido'
      })
    } else if (edadNumerica > 60) {
      factors.push({
        categoria: 'medio',
        factor: 'Experiencia Crediticia',
        valor: rangoEdad,
        descripcion: 'Considera el horizonte de pago vs retiro',
        icon: AlertCircle,
        recomendacion: 'Asegura que el plazo se alinee con tu plan de retiro'
      })
    } else {
      factors.push({
        categoria: 'bajo',
        factor: 'Experiencia Crediticia',
        valor: rangoEdad,
        descripcion: 'Rango de edad con historial crediticio establecido',
        icon: CheckCircle2,
        recomendacion: 'Edad favorable para créditos a mediano plazo'
      })
    }

    // Factor 6: Tasa de Interés
    const tasaAnual = resultado.condicionesCredito?.tasaAnual || 0
    if (tasaAnual > 15) {
      factors.push({
        categoria: 'alto',
        factor: 'Tasa de Interés',
        valor: `${(tasaAnual * 100).toFixed(1)}%`,
        descripcion: 'Tasa por arriba del promedio del mercado',
        icon: AlertTriangle,
        recomendacion: 'Negocia una tasa más baja o mejora tu perfil crediticio'
      })
    } else if (tasaAnual > 12) {
      factors.push({
        categoria: 'medio',
        factor: 'Tasa de Interés',
        valor: `${(tasaAnual * 100).toFixed(1)}%`,
        descripcion: 'Tasa dentro del rango estándar del mercado',
        icon: AlertCircle,
        recomendacion: 'Tasa competitiva para este tipo de crédito'
      })
    } else {
      factors.push({
        categoria: 'bajo',
        factor: 'Tasa de Interés',
        valor: `${(tasaAnual * 100).toFixed(1)}%`,
        descripcion: 'Tasa favorable comparada con el mercado',
        icon: CheckCircle2,
        recomendacion: 'Excelente tasa obtenida'
      })
    }

    return factors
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

  const factors = analyzeRiskFactors()

  // Agrupar por categoría
  const altoRiesgo = factors.filter(f => f.categoria === 'alto')
  const medioRiesgo = factors.filter(f => f.categoria === 'medio')
  const bajoRiesgo = factors.filter(f => f.categoria === 'bajo')

  // Calcular score general de riesgo
  const riskScore = ((bajoRiesgo.length * 100) + (medioRiesgo.length * 50)) / factors.length

  const getRiskLevel = () => {
    if (altoRiesgo.length >= 3) return { level: 'Alto', color: 'red', emoji: '🔴' }
    if (altoRiesgo.length >= 1 || medioRiesgo.length >= 3) return { level: 'Medio-Alto', color: 'orange', emoji: '🟠' }
    if (medioRiesgo.length >= 2) return { level: 'Medio', color: 'amber', emoji: '🟡' }
    if (medioRiesgo.length >= 1) return { level: 'Medio-Bajo', color: 'blue', emoji: '🔵' }
    return { level: 'Bajo', color: 'emerald', emoji: '🟢' }
  }

  const riskLevel = getRiskLevel()

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="dashboard-panel">
        <div className="flex items-center mb-2">
          <Shield className="text-warning-400 mr-2" size={24} />
          <h3 className="text-xl font-bold text-white">Mapa de Calor de Riesgo</h3>
        </div>
        <p className="text-sm text-industrial-400">
          Análisis detallado de factores de riesgo
        </p>
      </div>

      {/* Overall Risk Card */}
      <motion.div
        className={`dashboard-panel bg-gradient-to-br from-${riskLevel.color}-500/20 to-industrial-800 border-2 border-${riskLevel.color}-500/50`}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-xs text-industrial-400 mb-1">NIVEL DE RIESGO GENERAL</p>
            <h4 className={`text-3xl font-bold text-${riskLevel.color}-400`}>{riskLevel.level}</h4>
          </div>
          <div className="text-6xl">{riskLevel.emoji}</div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="text-center p-3 bg-red-500/10 border border-red-500/30 rounded-lg">
            <div className="text-2xl font-bold text-red-400">{altoRiesgo.length}</div>
            <div className="text-xs text-red-300 mt-1">Alto Riesgo</div>
          </div>
          <div className="text-center p-3 bg-amber-500/10 border border-amber-500/30 rounded-lg">
            <div className="text-2xl font-bold text-amber-400">{medioRiesgo.length}</div>
            <div className="text-xs text-amber-300 mt-1">Medio Riesgo</div>
          </div>
          <div className="text-center p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-lg">
            <div className="text-2xl font-bold text-emerald-400">{bajoRiesgo.length}</div>
            <div className="text-xs text-emerald-300 mt-1">Bajo Riesgo</div>
          </div>
        </div>
      </motion.div>

      {/* High Risk Factors */}
      {altoRiesgo.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-3"
        >
          <h4 className="text-sm font-bold text-red-400 flex items-center gap-2">
            <AlertTriangle size={16} />
            ALTO RIESGO ({altoRiesgo.length})
          </h4>
          {altoRiesgo.map((factor, index) => {
            const Icon = factor.icon
            return (
              <motion.div
                key={index}
                className="dashboard-panel bg-gradient-to-r from-red-500/20 to-industrial-800 border border-red-500/40"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-red-500/20 flex items-center justify-center flex-shrink-0">
                    <Icon className="text-red-400" size={20} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h5 className="text-sm font-bold text-white">{factor.factor}</h5>
                      <span className="text-xs font-semibold text-red-400 px-2 py-1 bg-red-500/20 rounded">
                        {factor.valor}
                      </span>
                    </div>
                    <p className="text-xs text-industrial-300 mb-2">{factor.descripcion}</p>
                    <div className="flex items-start gap-2 p-2 bg-red-500/10 rounded">
                      <span className="text-xs text-red-300">💡</span>
                      <p className="text-xs text-red-300">{factor.recomendacion}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      )}

      {/* Medium Risk Factors */}
      {medioRiesgo.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-3"
        >
          <h4 className="text-sm font-bold text-amber-400 flex items-center gap-2">
            <AlertCircle size={16} />
            MEDIO RIESGO ({medioRiesgo.length})
          </h4>
          {medioRiesgo.map((factor, index) => {
            const Icon = factor.icon
            return (
              <motion.div
                key={index}
                className="dashboard-panel bg-gradient-to-r from-amber-500/10 to-industrial-800 border border-amber-500/30"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center flex-shrink-0">
                    <Icon className="text-amber-400" size={20} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h5 className="text-sm font-bold text-white">{factor.factor}</h5>
                      <span className="text-xs font-semibold text-amber-400 px-2 py-1 bg-amber-500/20 rounded">
                        {factor.valor}
                      </span>
                    </div>
                    <p className="text-xs text-industrial-300 mb-2">{factor.descripcion}</p>
                    <div className="flex items-start gap-2 p-2 bg-amber-500/10 rounded">
                      <span className="text-xs text-amber-300">→</span>
                      <p className="text-xs text-amber-300">{factor.recomendacion}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      )}

      {/* Low Risk Factors */}
      {bajoRiesgo.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="space-y-3"
        >
          <h4 className="text-sm font-bold text-emerald-400 flex items-center gap-2">
            <CheckCircle2 size={16} />
            BAJO RIESGO ({bajoRiesgo.length})
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {bajoRiesgo.map((factor, index) => {
              const Icon = factor.icon
              return (
                <motion.div
                  key={index}
                  className="dashboard-panel bg-gradient-to-r from-emerald-500/10 to-industrial-800 border border-emerald-500/30"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                >
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center flex-shrink-0">
                      <Icon className="text-emerald-400" size={16} />
                    </div>
                    <div className="flex-1">
                      <h5 className="text-xs font-bold text-white mb-1">{factor.factor}</h5>
                      <p className="text-xs text-emerald-300">✓ {factor.descripcion}</p>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      )}
    </div>
  )
}
