import { motion } from 'framer-motion'
import { TrendingUp, DollarSign, Target, Info, Award, BarChart3 } from 'lucide-react'

export default function IRRNPVCalculator({ resultado, formData }) {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  const formatPercent = (value) => {
    return `${value.toFixed(2)}%`
  }

  // Calcular IRR y NPV
  const calculateIRRandNPV = () => {
    const precioTerreno = resultado.condicionesCredito?.precioTerreno || 0
    const enganche = resultado.condicionesCredito?.valorEnganche || 0
    const montoFinanciado = resultado.condicionesCredito?.montoPrestamo || 0
    const pagoMensual = resultado.calculoFinanciero?.pagoPeriodicoPrincipal || 0
    const plazoAnios = formData.plazoAnios || 3
    const plazoMeses = plazoAnios * 12

    // Tasa de plusvalía anual (del modelo)
    const tasaPlusvalia = 0.128 // 12.8% anual

    // === FLUJOS DE EFECTIVO (Cash Flows) ===
    const cashFlows = []

    // Año 0: Inversión inicial (enganche) - salida de efectivo
    cashFlows.push(-enganche)

    // Años 1 a N: Pagos mensuales + apreciación del terreno
    for (let year = 1; year <= plazoAnios; year++) {
      // Pagos anuales (12 meses)
      const pagosAnuales = pagoMensual * 12

      // Valor del terreno al final del año
      const valorTerrenoAño = precioTerreno * Math.pow(1 + tasaPlusvalia, year)

      // Si es el último año, incluir el valor final del terreno
      if (year === plazoAnios) {
        // Flujo = Valor final del terreno - Pagos del año - Saldo remanente del crédito
        const saldoRemanente = 0 // Asumimos que se paga todo
        cashFlows.push(valorTerrenoAño - pagosAnuales - saldoRemanente)
      } else {
        // Flujo = Apreciación del año - Pagos del año
        const apreciacionAño = valorTerrenoAño - (precioTerreno * Math.pow(1 + tasaPlusvalia, year - 1))
        cashFlows.push(apreciacionAño - pagosAnuales)
      }
    }

    // === CALCULAR IRR ===
    // IRR es la tasa de descuento que hace NPV = 0
    // Usaremos aproximación iterativa (Newton-Raphson)
    const irr = calculateIRRIterative(cashFlows)

    // === CALCULAR NPV ===
    // NPV con diferentes tasas de descuento
    const tasaDescuento6 = 0.06
    const tasaDescuento8 = 0.08
    const tasaDescuento10 = 0.10

    const npv6 = calculateNPV(cashFlows, tasaDescuento6)
    const npv8 = calculateNPV(cashFlows, tasaDescuento8)
    const npv10 = calculateNPV(cashFlows, tasaDescuento10)

    // === MÉTRICAS ADICIONALES ===
    const valorFinalTerreno = precioTerreno * Math.pow(1 + tasaPlusvalia, plazoAnios)
    const totalPagado = enganche + (pagoMensual * plazoMeses)
    const gananciaTotal = valorFinalTerreno - totalPagado
    const roiTotal = ((gananciaTotal / totalPagado) * 100)
    const roiAnualPromedio = roiTotal / plazoAnios

    // Comparar con alternativas de inversión
    const rendimientoCetes = 0.085 // 8.5% anual (promedio)
    const gananciaCetes = enganche * Math.pow(1 + rendimientoCetes, plazoAnios) - enganche
    const excedenteSobreCetes = gananciaTotal - gananciaCetes

    return {
      irr,
      npv: {
        tasa6: npv6,
        tasa8: npv8,
        tasa10: npv10
      },
      metricas: {
        valorFinalTerreno,
        totalInvertido: totalPagado,
        gananciaTotal,
        roiTotal,
        roiAnualPromedio
      },
      comparacion: {
        rendimientoCetes,
        gananciaCetes,
        excedenteSobreCetes,
        multiploSobreCetes: (gananciaTotal / gananciaCetes)
      },
      cashFlows
    }
  }

  // Calcular IRR usando Newton-Raphson
  const calculateIRRIterative = (cashFlows) => {
    let guess = 0.10 // Estimado inicial 10%
    const maxIterations = 1000
    const tolerance = 0.0001

    for (let i = 0; i < maxIterations; i++) {
      let npv = 0
      let dnpv = 0

      for (let t = 0; t < cashFlows.length; t++) {
        npv += cashFlows[t] / Math.pow(1 + guess, t)
        dnpv += -t * cashFlows[t] / Math.pow(1 + guess, t + 1)
      }

      const newGuess = guess - npv / dnpv

      if (Math.abs(newGuess - guess) < tolerance) {
        return newGuess * 100 // Retornar como porcentaje
      }

      guess = newGuess
    }

    return guess * 100 // Si no converge, retornar el último valor
  }

  // Calcular NPV
  const calculateNPV = (cashFlows, discountRate) => {
    let npv = 0
    for (let t = 0; t < cashFlows.length; t++) {
      npv += cashFlows[t] / Math.pow(1 + discountRate, t)
    }
    return npv
  }

  const analysis = calculateIRRandNPV()

  // Interpretar IRR
  const interpretIRR = () => {
    const irr = analysis.irr
    if (irr >= 15) return { level: 'excelente', color: 'emerald', emoji: '🚀', label: 'Excelente' }
    if (irr >= 10) return { level: 'bueno', color: 'blue', emoji: '✅', label: 'Bueno' }
    if (irr >= 5) return { level: 'moderado', color: 'amber', emoji: '⚠️', label: 'Moderado' }
    return { level: 'bajo', color: 'red', emoji: '❌', label: 'Bajo' }
  }

  const irrStatus = interpretIRR()

  // Interpretar NPV
  const interpretNPV = (npv) => {
    if (npv > 500000) return { level: 'excelente', color: 'emerald', label: 'Muy Positivo' }
    if (npv > 200000) return { level: 'bueno', color: 'blue', label: 'Positivo' }
    if (npv > 0) return { level: 'moderado', color: 'amber', label: 'Ligeramente Positivo' }
    return { level: 'negativo', color: 'red', label: 'Negativo' }
  }

  const npv8Status = interpretNPV(analysis.npv.tasa8)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="dashboard-panel">
        <div className="flex items-center mb-2">
          <BarChart3 className="text-tech-400 mr-2" size={24} />
          <h3 className="text-xl font-bold text-white">IRR & NPV Calculator</h3>
        </div>
        <p className="text-sm text-industrial-400">
          Métricas avanzadas de rendimiento de tu inversión
        </p>
      </div>

      {/* Main Metrics - IRR and NPV */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* IRR Card */}
        <motion.div
          className={`dashboard-panel bg-gradient-to-br from-${irrStatus.color}-500/20 to-industrial-800 border-2 border-${irrStatus.color}-500/50`}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h4 className="text-sm text-industrial-400 mb-1">Tasa Interna de Retorno (IRR)</h4>
              <p className="text-xs text-industrial-500">Internal Rate of Return</p>
            </div>
            <TrendingUp className={`text-${irrStatus.color}-400`} size={24} />
          </div>

          <div className="text-center mb-6">
            <div className="text-6xl mb-2">{irrStatus.emoji}</div>
            <motion.div
              className={`text-5xl font-bold text-${irrStatus.color}-400`}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
            >
              {formatPercent(analysis.irr)}
            </motion.div>
            <p className={`text-sm text-${irrStatus.color}-300 mt-2`}>{irrStatus.label}</p>
          </div>

          <div className="space-y-2 text-sm text-industrial-300">
            <div className="flex items-center justify-between p-2 bg-industrial-700/30 rounded">
              <span>Comparación vs CETES</span>
              <span className={`font-bold ${analysis.irr > (analysis.comparacion.rendimientoCetes * 100) ? 'text-emerald-400' : 'text-red-400'}`}>
                {analysis.irr > (analysis.comparacion.rendimientoCetes * 100) ? '+' : ''}
                {(analysis.irr - (analysis.comparacion.rendimientoCetes * 100)).toFixed(2)}%
              </span>
            </div>
            <div className="flex items-center justify-between p-2 bg-industrial-700/30 rounded">
              <span>Tasa mínima aceptable</span>
              <span className="text-industrial-400">10%</span>
            </div>
          </div>

          <div className="mt-4 p-3 bg-industrial-700/30 rounded-lg border border-industrial-600">
            <div className="flex items-start gap-2">
              <Info size={14} className={`text-${irrStatus.color}-400 mt-0.5`} />
              <p className="text-xs text-industrial-300">
                La IRR del {formatPercent(analysis.irr)} {analysis.irr > 10 ? 'supera' : 'está por debajo de'} la tasa mínima aceptable para inversiones inmobiliarias (10%).
              </p>
            </div>
          </div>
        </motion.div>

        {/* NPV Card */}
        <motion.div
          className={`dashboard-panel bg-gradient-to-br from-${npv8Status.color}-500/20 to-industrial-800 border-2 border-${npv8Status.color}-500/50`}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h4 className="text-sm text-industrial-400 mb-1">Valor Presente Neto (NPV)</h4>
              <p className="text-xs text-industrial-500">Net Present Value @ 8%</p>
            </div>
            <DollarSign className={`text-${npv8Status.color}-400`} size={24} />
          </div>

          <div className="text-center mb-6">
            <motion.div
              className={`text-4xl font-bold text-${npv8Status.color}-400`}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 }}
            >
              {formatCurrency(analysis.npv.tasa8)}
            </motion.div>
            <p className={`text-sm text-${npv8Status.color}-300 mt-2`}>{npv8Status.label}</p>
          </div>

          {/* NPV con diferentes tasas */}
          <div className="space-y-2 text-sm">
            <div className="grid grid-cols-3 gap-2">
              <div className="text-center p-2 bg-industrial-700/30 rounded">
                <p className="text-xs text-industrial-400 mb-1">@ 6%</p>
                <p className={`font-bold ${analysis.npv.tasa6 > 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                  {formatCurrency(analysis.npv.tasa6)}
                </p>
              </div>
              <div className="text-center p-2 bg-blue-500/10 border border-blue-500/30 rounded">
                <p className="text-xs text-blue-400 mb-1">@ 8%</p>
                <p className={`font-bold ${analysis.npv.tasa8 > 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                  {formatCurrency(analysis.npv.tasa8)}
                </p>
              </div>
              <div className="text-center p-2 bg-industrial-700/30 rounded">
                <p className="text-xs text-industrial-400 mb-1">@ 10%</p>
                <p className={`font-bold ${analysis.npv.tasa10 > 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                  {formatCurrency(analysis.npv.tasa10)}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-4 p-3 bg-industrial-700/30 rounded-lg border border-industrial-600">
            <div className="flex items-start gap-2">
              <Info size={14} className={`text-${npv8Status.color}-400 mt-0.5`} />
              <p className="text-xs text-industrial-300">
                {analysis.npv.tasa8 > 0
                  ? `Un NPV positivo de ${formatCurrency(analysis.npv.tasa8)} indica que la inversión genera valor adicional después de cubrir todos los costos.`
                  : 'Un NPV negativo sugiere que la inversión no alcanza la tasa de retorno esperada del 8%.'}
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* ROI Metrics */}
      <motion.div
        className="dashboard-panel"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <h4 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
          <Target className="text-teseo-400" size={20} />
          Métricas de Rentabilidad
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-6 bg-gradient-to-br from-emerald-500/10 to-industrial-800 border border-emerald-500/30 rounded-xl">
            <div className="w-12 h-12 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
              <TrendingUp className="text-emerald-400" size={24} />
            </div>
            <p className="text-xs text-industrial-400 mb-2">ROI Total</p>
            <p className="text-3xl font-bold text-emerald-400 mb-1">
              {analysis.metricas.roiTotal.toFixed(1)}%
            </p>
            <p className="text-xs text-emerald-300">En {formData.plazoAnios} años</p>
          </div>

          <div className="text-center p-6 bg-gradient-to-br from-blue-500/10 to-industrial-800 border border-blue-500/30 rounded-xl">
            <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
              <Award className="text-blue-400" size={24} />
            </div>
            <p className="text-xs text-industrial-400 mb-2">ROI Anual Promedio</p>
            <p className="text-3xl font-bold text-blue-400 mb-1">
              {analysis.metricas.roiAnualPromedio.toFixed(1)}%
            </p>
            <p className="text-xs text-blue-300">Por año</p>
          </div>

          <div className="text-center p-6 bg-gradient-to-br from-violet-500/10 to-industrial-800 border border-violet-500/30 rounded-xl">
            <div className="w-12 h-12 bg-violet-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
              <DollarSign className="text-violet-400" size={24} />
            </div>
            <p className="text-xs text-industrial-400 mb-2">Ganancia Total</p>
            <p className="text-3xl font-bold text-violet-400 mb-1">
              {formatCurrency(analysis.metricas.gananciaTotal)}
            </p>
            <p className="text-xs text-violet-300">Proyectado</p>
          </div>
        </div>
      </motion.div>

      {/* Comparison with Alternatives */}
      <motion.div
        className="dashboard-panel bg-gradient-to-r from-amber-500/10 to-industrial-800 border border-amber-500/30"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <BarChart3 className="text-amber-400" size={20} />
          Comparación con Inversiones Alternativas
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <p className="text-sm text-industrial-400 mb-3">Si hubieras invertido en CETES:</p>
            <div className="space-y-2">
              <div className="flex justify-between items-center p-3 bg-industrial-700/30 rounded">
                <span className="text-sm text-industrial-300">Rendimiento CETES ({formatPercent(analysis.comparacion.rendimientoCetes * 100)})</span>
                <span className="text-sm font-bold text-amber-400">{formatCurrency(analysis.comparacion.gananciaCetes)}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-emerald-500/10 border border-emerald-500/30 rounded">
                <span className="text-sm text-emerald-300">Excedente con esta inversión</span>
                <span className="text-sm font-bold text-emerald-400">{formatCurrency(analysis.comparacion.excedenteSobreCetes)}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center">
            <div className="text-center p-6 bg-gradient-to-br from-emerald-500/20 to-industrial-800 border-2 border-emerald-500/50 rounded-xl">
              <p className="text-sm text-emerald-300 mb-2">Esta inversión es</p>
              <p className="text-5xl font-bold text-emerald-400 mb-2">
                {analysis.comparacion.multiploSobreCetes.toFixed(1)}x
              </p>
              <p className="text-sm text-emerald-300">mejor que CETES</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Summary Insight */}
      <motion.div
        className="dashboard-panel bg-gradient-to-r from-teseo-500/10 to-blue-500/10 border border-teseo-500/30"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        <div className="flex items-start gap-3">
          <Info className="text-teseo-400 flex-shrink-0" size={20} />
          <div>
            <h4 className="text-sm font-bold text-white mb-2">Interpretación del Análisis</h4>
            <div className="space-y-2 text-sm text-industrial-300">
              <p>
                • <strong className="text-white">IRR del {formatPercent(analysis.irr)}</strong>: {
                  analysis.irr > 15 ? 'Rendimiento excepcional, superior a la mayoría de inversiones inmobiliarias.' :
                  analysis.irr > 10 ? 'Rendimiento sólido, cumple con expectativas del sector.' :
                  'Rendimiento moderado, considera optimizar condiciones.'
                }
              </p>
              <p>
                • <strong className="text-white">NPV de {formatCurrency(analysis.npv.tasa8)}</strong>: {
                  analysis.npv.tasa8 > 0 ? `La inversión genera ${formatCurrency(analysis.npv.tasa8)} de valor adicional en términos presentes.` :
                  'La inversión no alcanza el rendimiento mínimo esperado.'
                }
              </p>
              <p>
                • <strong className="text-white">Comparativa</strong>: Esta inversión supera por {analysis.comparacion.multiploSobreCetes.toFixed(1)}x los rendimientos de instrumentos de renta fija tradicionales.
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
