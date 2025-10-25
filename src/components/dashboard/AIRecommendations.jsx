import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { Lightbulb, TrendingUp, AlertTriangle, CheckCircle, Target, Award } from 'lucide-react'

export default function AIRecommendations({ resultado, formData }) {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  // Parsear ingresos mensuales del rango
  const parseIngresos = (rangoIngresos) => {
    const rangos = {
      '50-55K': 52500,
      '55-60K': 57500,
      '60-65K': 62500,
      '65-70K': 67500,
      '70-75K': 72500,
      'Más de 75K': 80000
    }
    return rangos[rangoIngresos] || 60000
  }

  // Sistema de Recomendaciones Basado en Reglas
  const generateRecommendations = () => {
    const recommendations = []
    const warnings = []
    const achievements = []

    const { condicionesCredito, calculoFinanciero, evaluacionRiesgo } = resultado
    const ingresosEstimados = parseIngresos(formData.rangoIngresos)

    // Calcular métricas clave
    const dti = (calculoFinanciero.pagoPeriodicoPrincipal / ingresosEstimados) * 100
    const enganchePorcentaje = (condicionesCredito.valorEnganche / condicionesCredito.precioTerreno) * 100
    const ltv = (condicionesCredito.montoPrestamo / condicionesCredito.precioTerreno) * 100

    // === LOGROS / ACHIEVEMENTS ===
    if (enganchePorcentaje >= 30) {
      achievements.push({
        icon: '🏆',
        title: 'Excelente Enganche',
        description: `Tu enganche de ${enganchePorcentaje.toFixed(1)}% está por encima del promedio (20%)`,
        impact: 'Reduces significativamente el monto de intereses'
      })
    }

    if (dti <= 28) {
      achievements.push({
        icon: '✨',
        title: 'DTI Óptimo',
        description: 'Tu relación deuda-ingreso está en el rango ideal',
        impact: 'Excelente salud financiera'
      })
    }

    if (evaluacionRiesgo.nivelRiesgo === 'Riesgo Mínimo' || evaluacionRiesgo.nivelRiesgo === 'Riesgo Bajo') {
      achievements.push({
        icon: '🎯',
        title: 'Perfil de Bajo Riesgo',
        description: 'Tu perfil crediticio es muy favorable',
        impact: 'Alta probabilidad de aprobación'
      })
    }

    // === RECOMENDACIONES ===

    // 1. Recomendación de Enganche
    if (enganchePorcentaje < 20) {
      recommendations.push({
        priority: 'high',
        icon: '💰',
        title: 'Aumenta tu Enganche',
        description: `Actualmente: ${enganchePorcentaje.toFixed(1)}%. Recomendado: mínimo 20%`,
        benefit: `Ahorrarías aprox. ${formatCurrency(calculoFinanciero.totalIntereses * 0.15)} en intereses`,
        action: `Considera ahorrar ${formatCurrency((condicionesCredito.precioTerreno * 0.20) - condicionesCredito.valorEnganche)} más`
      })
    } else if (enganchePorcentaje >= 20 && enganchePorcentaje < 30) {
      recommendations.push({
        priority: 'medium',
        icon: '📈',
        title: 'Considera Aumentar tu Enganche al 30%',
        description: 'Reducirías aún más el costo total del crédito',
        benefit: `Ahorro estimado: ${formatCurrency(calculoFinanciero.totalIntereses * 0.10)}`,
        action: `Enganche adicional: ${formatCurrency((condicionesCredito.precioTerreno * 0.30) - condicionesCredito.valorEnganche)}`
      })
    }

    // 2. Recomendación de DTI (Debt-to-Income)
    if (dti > 35) {
      warnings.push({
        icon: '⚠️',
        title: 'Relación Deuda-Ingreso Alta',
        description: `Tu DTI es ${dti.toFixed(1)}%. El ideal es <35%`,
        risk: 'Puede afectar tu aprobación o tasas',
        suggestion: 'Considera aumentar el enganche o reducir el plazo'
      })
    } else if (dti > 28 && dti <= 35) {
      recommendations.push({
        priority: 'medium',
        icon: '⚖️',
        title: 'DTI en Rango Aceptable',
        description: `Tu DTI es ${dti.toFixed(1)}%. Estás cerca del límite recomendado (28%)`,
        benefit: 'Un DTI más bajo mejora tus probabilidades de aprobación',
        action: 'Mantén este nivel o considera mejorarlo'
      })
    }

    // 3. Recomendación de Plazo
    if (formData.plazoAnios > 7) {
      recommendations.push({
        priority: 'medium',
        icon: '⏱️',
        title: 'Considera Reducir el Plazo',
        description: `Plazo actual: ${formData.plazoAnios} años`,
        benefit: `Reducir a 5 años ahorraría aprox. ${formatCurrency(calculoFinanciero.totalIntereses * 0.25)}`,
        action: 'Simula un plazo más corto si tu presupuesto lo permite'
      })
    }

    // 4. Recomendación de Tasa
    if (evaluacionRiesgo.tasaInteres > 0.12) {
      recommendations.push({
        priority: 'high',
        icon: '📊',
        title: 'Tasa de Interés Alta',
        description: `Tasa actual: ${(evaluacionRiesgo.tasaInteres * 100).toFixed(2)}%`,
        benefit: 'Mejorar tu perfil crediticio puede reducir la tasa',
        action: 'Aumenta enganche, reduce plazo, o mejora comprobabilidad de ingresos'
      })
    }

    // 5. Recomendación de Tipo de Ingreso
    if (formData.tipoIngreso === '50% comprobable') {
      recommendations.push({
        priority: 'high',
        icon: '📋',
        title: 'Mejora la Comprobabilidad de Ingresos',
        description: 'Solo el 50% de tus ingresos son comprobables',
        benefit: 'Una mejor comprobabilidad reduce tu tasa de interés',
        action: 'Trabaja en formalizar más de tus ingresos'
      })
    } else if (formData.tipoIngreso === '75% comprobable') {
      recommendations.push({
        priority: 'medium',
        icon: '📝',
        title: 'Casi Excelente Comprobabilidad',
        description: '75% de ingresos comprobables es bueno, pero podría ser mejor',
        benefit: '100% comprobable te da las mejores tasas',
        action: 'Considera formalizar el 25% restante'
      })
    }

    // 6. Análisis ROI
    if (resultado.analisisROI) {
      const { metricas } = resultado.analisisROI
      if (metricas.roiAnualPromedio > 5) {
        achievements.push({
          icon: '💎',
          title: 'Excelente Proyección de Inversión',
          description: `ROI promedio: ${metricas.roiAnualPromedio.toFixed(1)}% anual`,
          impact: 'La plusvalía esperada supera ampliamente el costo del crédito'
        })
      }

      if (metricas.gananciaVsCosto > 2) {
        achievements.push({
          icon: '🚀',
          title: 'Ganancia Superior al Costo',
          description: `La plusvalía proyectada es ${metricas.gananciaVsCosto.toFixed(1)}x el costo del crédito`,
          impact: 'Inversión altamente rentable a largo plazo'
        })
      }
    }

    // 7. Benchmark con perfiles similares (usando localStorage)
    const similarProfiles = getSimilarProfilesFromStorage(formData, resultado)
    if (similarProfiles.length > 0) {
      const avgPayment = similarProfiles.reduce((sum, p) => sum + p.pagoMensual, 0) / similarProfiles.length
      const comparison = ((calculoFinanciero.pagoPeriodicoPrincipal - avgPayment) / avgPayment) * 100

      if (comparison < -10) {
        achievements.push({
          icon: '🎖️',
          title: 'Mejor que el Promedio',
          description: `Tu pago mensual es ${Math.abs(comparison).toFixed(1)}% menor que perfiles similares`,
          impact: 'Negociaste condiciones favorables'
        })
      } else if (comparison > 10) {
        recommendations.push({
          priority: 'medium',
          icon: '🔍',
          title: 'Optimiza tus Condiciones',
          description: `Tu pago es ${comparison.toFixed(1)}% mayor que perfiles similares`,
          benefit: 'Revisa si puedes negociar mejores términos',
          action: 'Considera aumentar enganche o comparar con otras opciones'
        })
      }
    }

    return { recommendations, warnings, achievements }
  }

  // Obtener perfiles similares del localStorage
  const getSimilarProfilesFromStorage = (currentFormData, currentResultado) => {
    try {
      const stored = localStorage.getItem('teseo_simulations')
      if (!stored) return []

      const simulations = JSON.parse(stored)
      const currentPrecio = currentResultado.condicionesCredito.precioTerreno

      return simulations.filter(sim => {
        const precioDiff = Math.abs(sim.resultado.condicionesCredito.precioTerreno - currentPrecio)
        const samePlazo = sim.formData.plazoAnios === currentFormData.plazoAnios
        const sameRangoEdad = sim.formData.rangoEdad === currentFormData.rangoEdad

        return precioDiff < 100000 && (samePlazo || sameRangoEdad)
      }).map(sim => ({
        pagoMensual: sim.resultado.calculoFinanciero.pagoPeriodicoPrincipal,
        tasa: sim.resultado.evaluacionRiesgo.tasaInteres
      }))
    } catch (e) {
      return []
    }
  }

  // Guardar simulación actual en localStorage
  const saveCurrentSimulation = () => {
    try {
      const stored = localStorage.getItem('teseo_simulations')
      const simulations = stored ? JSON.parse(stored) : []

      simulations.push({
        formData,
        resultado,
        timestamp: Date.now()
      })

      // Mantener solo las últimas 50 simulaciones
      const trimmed = simulations.slice(-50)
      localStorage.setItem('teseo_simulations', JSON.stringify(trimmed))
    } catch (e) {
      console.error('Error saving simulation:', e)
    }
  }

  // Guardar al montar el componente
  useEffect(() => {
    saveCurrentSimulation()
  }, [])

  const { recommendations, warnings, achievements } = generateRecommendations()

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="dashboard-panel">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-xl font-bold text-white flex items-center">
              <Lightbulb className="text-warning-400 mr-2" size={24} />
              Recomendaciones Inteligentes
            </h3>
            <p className="text-sm text-industrial-400 mt-1">
              Análisis basado en tu perfil y mejores prácticas financieras
            </p>
          </div>
        </div>

        {/* Score de Aprobación */}
        <ApprovalPredictor resultado={resultado} formData={formData} />
      </div>

      {/* Logros / Achievements */}
      {achievements.length > 0 && (
        <motion.div
          className="dashboard-panel bg-gradient-to-br from-success-500/10 to-industrial-800 border-success-500/30"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h4 className="text-success-400 font-bold mb-4 flex items-center">
            <Award className="mr-2" size={20} />
            Aspectos Destacados de tu Perfil
          </h4>
          <div className="space-y-3">
            {achievements.map((achievement, index) => (
              <motion.div
                key={index}
                className="bg-industrial-700/50 p-4 rounded-lg border border-success-500/20"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="flex items-start">
                  <span className="text-3xl mr-3">{achievement.icon}</span>
                  <div className="flex-1">
                    <h5 className="text-success-300 font-semibold mb-1">{achievement.title}</h5>
                    <p className="text-industrial-200 text-sm mb-2">{achievement.description}</p>
                    <p className="text-success-400 text-xs font-semibold">
                      💡 {achievement.impact}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Advertencias */}
      {warnings.length > 0 && (
        <motion.div
          className="dashboard-panel bg-gradient-to-br from-red-500/10 to-industrial-800 border-red-500/30"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h4 className="text-red-400 font-bold mb-4 flex items-center">
            <AlertTriangle className="mr-2" size={20} />
            Áreas de Atención
          </h4>
          <div className="space-y-3">
            {warnings.map((warning, index) => (
              <motion.div
                key={index}
                className="bg-industrial-700/50 p-4 rounded-lg border border-red-500/20"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="flex items-start">
                  <span className="text-3xl mr-3">{warning.icon}</span>
                  <div className="flex-1">
                    <h5 className="text-red-300 font-semibold mb-1">{warning.title}</h5>
                    <p className="text-industrial-200 text-sm mb-2">{warning.description}</p>
                    <p className="text-red-400 text-xs mb-2">⚠️ Riesgo: {warning.risk}</p>
                    <p className="text-tech-400 text-xs font-semibold">
                      💡 Sugerencia: {warning.suggestion}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Recomendaciones */}
      {recommendations.length > 0 && (
        <motion.div
          className="dashboard-panel"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h4 className="text-teseo-400 font-bold mb-4 flex items-center">
            <TrendingUp className="mr-2" size={20} />
            Oportunidades de Mejora
          </h4>
          <div className="space-y-3">
            {recommendations.map((rec, index) => (
              <motion.div
                key={index}
                className={`bg-industrial-700/50 p-4 rounded-lg border ${
                  rec.priority === 'high'
                    ? 'border-warning-500/30'
                    : 'border-tech-500/20'
                }`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="flex items-start">
                  <span className="text-3xl mr-3">{rec.icon}</span>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h5 className="text-white font-semibold">{rec.title}</h5>
                      {rec.priority === 'high' && (
                        <span className="text-xs bg-warning-500/20 text-warning-400 px-2 py-1 rounded">
                          Alta Prioridad
                        </span>
                      )}
                    </div>
                    <p className="text-industrial-200 text-sm mb-2">{rec.description}</p>
                    <p className="text-success-400 text-xs mb-2">✅ Beneficio: {rec.benefit}</p>
                    <p className="text-tech-400 text-xs font-semibold">
                      🎯 Acción: {rec.action}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  )
}

// Componente de Predictor de Aprobación
function ApprovalPredictor({ resultado, formData }) {
  const calculateApprovalProbability = () => {
    const { puntajeTotal, nivelRiesgo } = resultado.evaluacionRiesgo

    // Lógica de predicción basada en puntaje
    let probabilidad = 0
    let confianza = 0
    let mensaje = ''
    let color = ''

    if (puntajeTotal <= 10) {
      probabilidad = 95
      confianza = 90
      mensaje = 'Excelente probabilidad de aprobación'
      color = 'success'
    } else if (puntajeTotal <= 20) {
      probabilidad = 80
      confianza = 85
      mensaje = 'Alta probabilidad de aprobación'
      color = 'tech'
    } else if (puntajeTotal <= 35) {
      probabilidad = 65
      confianza = 75
      mensaje = 'Probabilidad moderada de aprobación'
      color = 'warning'
    } else if (puntajeTotal <= 50) {
      probabilidad = 45
      confianza = 70
      mensaje = 'Probabilidad baja, requiere mejoras'
      color = 'red'
    } else {
      probabilidad = 25
      confianza = 65
      mensaje = 'Probabilidad muy baja, cambios necesarios'
      color = 'red'
    }

    return { probabilidad, confianza, mensaje, color }
  }

  const prediction = calculateApprovalProbability()

  return (
    <div className="bg-industrial-700/30 p-6 rounded-lg border border-industrial-600">
      <h4 className="text-white font-semibold mb-4 flex items-center">
        <Target className="text-teseo-400 mr-2" size={20} />
        Predicción de Aprobación
      </h4>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Probabilidad */}
        <div className="text-center">
          <div className={`text-5xl font-bold text-${prediction.color}-400 mb-2`}>
            {prediction.probabilidad}%
          </div>
          <p className="text-industrial-300 text-sm">Probabilidad de Aprobación</p>
        </div>

        {/* Confianza */}
        <div className="text-center">
          <div className="text-5xl font-bold text-tech-400 mb-2">
            {prediction.confianza}%
          </div>
          <p className="text-industrial-300 text-sm">Nivel de Confianza</p>
        </div>

        {/* Nivel de Riesgo */}
        <div className="text-center">
          <div className="text-lg font-bold text-white mb-2">
            {resultado.evaluacionRiesgo.nivelRiesgo}
          </div>
          <p className="text-industrial-300 text-sm">Clasificación de Riesgo</p>
          <p className={`text-${prediction.color}-400 text-xs mt-2 font-semibold`}>
            {prediction.mensaje}
          </p>
        </div>
      </div>

      {/* Barra de progreso */}
      <div className="mt-4">
        <div className="w-full bg-industrial-600 rounded-full h-3 overflow-hidden">
          <motion.div
            className={`h-full bg-gradient-to-r from-${prediction.color}-500 to-${prediction.color}-400`}
            initial={{ width: 0 }}
            animate={{ width: `${prediction.probabilidad}%` }}
            transition={{ duration: 1, ease: 'easeOut' }}
          />
        </div>
      </div>
    </div>
  )
}
