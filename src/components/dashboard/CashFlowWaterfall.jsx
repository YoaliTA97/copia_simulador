import { motion } from 'framer-motion'
import { TrendingDown, TrendingUp, DollarSign, Minus, Plus, ArrowRight } from 'lucide-react'

export default function CashFlowWaterfall({ resultado, formData }) {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  // Construir cascada de flujo de efectivo
  const buildWaterfall = () => {
    const precioTerreno = resultado.condicionesCredito?.precioTerreno || 0
    const enganche = resultado.condicionesCredito?.valorEnganche || 0
    const montoFinanciado = resultado.condicionesCredito?.montoPrestamo || 0
    const totalIntereses = resultado.calculoFinanciero?.totalIntereses || 0
    const plazoAnios = formData.plazoAnios || 3

    // Tasa de plusvalía
    const tasaPlusvalia = 0.128 // 12.8% anual
    const valorFinalTerreno = precioTerreno * Math.pow(1 + tasaPlusvalia, plazoAnios)
    const gananciaPlusvalia = valorFinalTerreno - precioTerreno

    // Costos de cierre estimados (3% del precio)
    const costoCierre = precioTerreno * 0.03

    // Mantenimiento anual estimado (1% del valor)
    const mantenimientoTotal = precioTerreno * 0.01 * plazoAnios

    // Construir el waterfall
    const steps = [
      {
        id: 1,
        label: 'Precio del Terreno',
        value: precioTerreno,
        type: 'base',
        color: 'blue',
        icon: DollarSign,
        description: 'Valor inicial de la propiedad'
      },
      {
        id: 2,
        label: 'Enganche',
        value: -enganche,
        type: 'outflow',
        color: 'red',
        icon: Minus,
        description: 'Inversión inicial requerida'
      },
      {
        id: 3,
        label: 'Monto Financiado',
        value: montoFinanciado,
        type: 'neutral',
        color: 'industrial',
        icon: ArrowRight,
        description: 'Cantidad que se financia'
      },
      {
        id: 4,
        label: 'Intereses Totales',
        value: -totalIntereses,
        type: 'outflow',
        color: 'red',
        icon: TrendingDown,
        description: `Costo del financiamiento en ${plazoAnios} años`
      },
      {
        id: 5,
        label: 'Costos de Cierre',
        value: -costoCierre,
        type: 'outflow',
        color: 'red',
        icon: Minus,
        description: 'Gastos notariales y administrativos (est.)'
      },
      {
        id: 6,
        label: 'Mantenimiento',
        value: -mantenimientoTotal,
        type: 'outflow',
        color: 'red',
        icon: Minus,
        description: `Costo de mantenimiento en ${plazoAnios} años (est.)`
      },
      {
        id: 7,
        label: 'Plusvalía del Terreno',
        value: gananciaPlusvalia,
        type: 'inflow',
        color: 'emerald',
        icon: TrendingUp,
        description: `Apreciación del terreno en ${plazoAnios} años`
      },
      {
        id: 8,
        label: 'Ganancia/Pérdida Neta',
        value: 0, // Se calcula después
        type: 'result',
        color: 'teseo',
        icon: Plus,
        description: 'Resultado final de la inversión'
      }
    ]

    // Calcular valores acumulados
    let acumulado = 0
    const stepsWithAcumulado = steps.map(step => {
      if (step.type === 'base') {
        acumulado = step.value
      } else if (step.type !== 'result') {
        acumulado += step.value
      }

      return {
        ...step,
        acumulado: step.type === 'result' ? acumulado : acumulado,
        prevAcumulado: step.type === 'base' ? 0 : acumulado - step.value
      }
    })

    // Actualizar el valor final
    const resultadoFinal = stepsWithAcumulado[stepsWithAcumulado.length - 1]
    resultadoFinal.value = resultadoFinal.acumulado
    resultadoFinal.color = resultadoFinal.value > 0 ? 'emerald' : 'red'

    // Calcular totales
    const totalInversion = Math.abs(steps.filter(s => s.type === 'outflow').reduce((sum, s) => sum + s.value, 0)) + enganche
    const totalRetorno = steps.filter(s => s.type === 'inflow').reduce((sum, s) => sum + s.value, 0) + precioTerreno
    const gananciaNetaPorcentaje = ((resultadoFinal.value / totalInversion) * 100)

    return {
      steps: stepsWithAcumulado,
      totales: {
        totalInversion,
        totalRetorno,
        gananciaNeta: resultadoFinal.value,
        gananciaNetaPorcentaje
      }
    }
  }

  const waterfall = buildWaterfall()
  const maxValue = Math.max(...waterfall.steps.map(s => Math.abs(s.acumulado)))

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="dashboard-panel">
        <div className="flex items-center mb-2">
          <TrendingDown className="text-tech-400 mr-2" size={24} />
          <h3 className="text-xl font-bold text-white">Cascada de Flujo de Efectivo</h3>
        </div>
        <p className="text-sm text-industrial-400">
          Visualización paso a paso de tu inversión
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <motion.div
          className="dashboard-panel bg-gradient-to-br from-red-500/10 to-industrial-800 border border-red-500/30"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-xs text-industrial-400">Total de Salidas</p>
              <p className="text-2xl font-bold text-red-400">
                {formatCurrency(waterfall.totales.totalInversion)}
              </p>
            </div>
            <div className="w-12 h-12 bg-red-500/20 rounded-full flex items-center justify-center">
              <TrendingDown className="text-red-400" size={24} />
            </div>
          </div>
          <p className="text-xs text-industrial-400">Inversión + Costos Totales</p>
        </motion.div>

        <motion.div
          className="dashboard-panel bg-gradient-to-br from-emerald-500/10 to-industrial-800 border border-emerald-500/30"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-xs text-industrial-400">Total de Entradas</p>
              <p className="text-2xl font-bold text-emerald-400">
                {formatCurrency(waterfall.totales.totalRetorno)}
              </p>
            </div>
            <div className="w-12 h-12 bg-emerald-500/20 rounded-full flex items-center justify-center">
              <TrendingUp className="text-emerald-400" size={24} />
            </div>
          </div>
          <p className="text-xs text-industrial-400">Valor Final + Plusvalía</p>
        </motion.div>

        <motion.div
          className={`dashboard-panel bg-gradient-to-br from-${waterfall.totales.gananciaNeta > 0 ? 'emerald' : 'red'}-500/20 to-industrial-800 border-2 border-${waterfall.totales.gananciaNeta > 0 ? 'emerald' : 'red'}-500/50`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-xs text-industrial-400">Ganancia Neta</p>
              <p className={`text-2xl font-bold text-${waterfall.totales.gananciaNeta > 0 ? 'emerald' : 'red'}-400`}>
                {formatCurrency(waterfall.totales.gananciaNeta)}
              </p>
            </div>
            <div className={`w-12 h-12 bg-${waterfall.totales.gananciaNeta > 0 ? 'emerald' : 'red'}-500/20 rounded-full flex items-center justify-center`}>
              {waterfall.totales.gananciaNeta > 0 ? (
                <Plus className="text-emerald-400" size={24} />
              ) : (
                <Minus className="text-red-400" size={24} />
              )}
            </div>
          </div>
          <p className={`text-xs text-${waterfall.totales.gananciaNeta > 0 ? 'emerald' : 'red'}-300`}>
            ROI: {waterfall.totales.gananciaNetaPorcentaje.toFixed(1)}%
          </p>
        </motion.div>
      </div>

      {/* Waterfall Chart */}
      <motion.div
        className="dashboard-panel"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <h4 className="text-lg font-bold text-white mb-6">Flujo Paso a Paso</h4>

        <div className="space-y-4">
          {waterfall.steps.map((step, index) => {
            const Icon = step.icon
            const isPositive = step.value > 0 || step.type === 'base'
            const barWidth = (Math.abs(step.acumulado) / maxValue) * 100

            return (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
              >
                {/* Step Header */}
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className={`w-8 h-8 rounded-lg bg-${step.color}-500/20 flex items-center justify-center`}>
                      <Icon className={`text-${step.color}-400`} size={16} />
                    </div>
                    <div>
                      <h5 className="text-sm font-semibold text-white">{step.label}</h5>
                      <p className="text-xs text-industrial-400">{step.description}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`text-lg font-bold ${
                      step.type === 'outflow' ? 'text-red-400' :
                      step.type === 'inflow' ? 'text-emerald-400' :
                      step.type === 'result' ? `text-${step.color}-400` :
                      'text-white'
                    }`}>
                      {step.type === 'outflow' && '-'}
                      {step.type === 'inflow' && '+'}
                      {formatCurrency(Math.abs(step.value))}
                    </p>
                    {step.type !== 'base' && (
                      <p className="text-xs text-industrial-400">
                        Acum: {formatCurrency(step.acumulado)}
                      </p>
                    )}
                  </div>
                </div>

                {/* Visual Bar */}
                <div className="relative h-8 bg-industrial-700 rounded-lg overflow-hidden">
                  {/* Background grid */}
                  <div className="absolute inset-0 grid grid-cols-10 gap-px">
                    {[...Array(10)].map((_, i) => (
                      <div key={i} className="bg-industrial-600"></div>
                    ))}
                  </div>

                  {/* Progress bar */}
                  <motion.div
                    className={`absolute top-0 left-0 h-full bg-gradient-to-r from-${step.color}-500 to-${step.color}-400 opacity-60`}
                    initial={{ width: 0 }}
                    animate={{ width: `${barWidth}%` }}
                    transition={{ duration: 0.8, delay: 0.5 + index * 0.1 }}
                  />

                  {/* Value label inside bar */}
                  <div className="absolute inset-0 flex items-center justify-end pr-3">
                    <span className="text-xs font-bold text-white mix-blend-difference">
                      {step.type === 'result' ? 'FINAL' : formatCurrency(Math.abs(step.value))}
                    </span>
                  </div>
                </div>

                {/* Connector arrow */}
                {index < waterfall.steps.length - 1 && (
                  <div className="flex justify-center my-2">
                    <ArrowRight className="text-industrial-500" size={20} />
                  </div>
                )}
              </motion.div>
            )
          })}
        </div>
      </motion.div>

      {/* Breakdown Details */}
      <motion.div
        className="dashboard-panel bg-gradient-to-r from-teseo-500/10 to-blue-500/10 border border-teseo-500/30"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
      >
        <h4 className="text-lg font-bold text-white mb-4">Desglose Financiero</h4>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Salidas */}
          <div>
            <h5 className="text-sm font-semibold text-red-400 mb-3 flex items-center gap-2">
              <TrendingDown size={16} />
              Salidas de Efectivo
            </h5>
            <div className="space-y-2">
              {waterfall.steps
                .filter(s => s.type === 'outflow' || (s.type === 'neutral' && s.id === 2))
                .map(step => (
                  <div key={step.id} className="flex justify-between items-center text-sm p-2 bg-industrial-700/30 rounded">
                    <span className="text-industrial-300">{step.label}</span>
                    <span className="font-semibold text-red-400">
                      {formatCurrency(Math.abs(step.value))}
                    </span>
                  </div>
                ))
              }
              <div className="flex justify-between items-center text-sm p-2 bg-red-500/10 border-t-2 border-red-500/30 rounded font-bold">
                <span className="text-white">Total Salidas</span>
                <span className="text-red-400">
                  {formatCurrency(waterfall.totales.totalInversion)}
                </span>
              </div>
            </div>
          </div>

          {/* Entradas */}
          <div>
            <h5 className="text-sm font-semibold text-emerald-400 mb-3 flex items-center gap-2">
              <TrendingUp size={16} />
              Entradas de Efectivo
            </h5>
            <div className="space-y-2">
              <div className="flex justify-between items-center text-sm p-2 bg-industrial-700/30 rounded">
                <span className="text-industrial-300">Precio del Terreno</span>
                <span className="font-semibold text-emerald-400">
                  {formatCurrency(waterfall.steps[0].value)}
                </span>
              </div>
              {waterfall.steps
                .filter(s => s.type === 'inflow')
                .map(step => (
                  <div key={step.id} className="flex justify-between items-center text-sm p-2 bg-industrial-700/30 rounded">
                    <span className="text-industrial-300">{step.label}</span>
                    <span className="font-semibold text-emerald-400">
                      {formatCurrency(Math.abs(step.value))}
                    </span>
                  </div>
                ))
              }
              <div className="flex justify-between items-center text-sm p-2 bg-emerald-500/10 border-t-2 border-emerald-500/30 rounded font-bold">
                <span className="text-white">Total Entradas</span>
                <span className="text-emerald-400">
                  {formatCurrency(waterfall.totales.totalRetorno)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Result */}
        <div className="mt-6 p-4 bg-gradient-to-r from-teseo-500/20 to-blue-500/20 border-2 border-teseo-500/50 rounded-xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-teseo-300 mb-1">Resultado Final de la Inversión</p>
              <p className={`text-3xl font-bold ${waterfall.totales.gananciaNeta > 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                {waterfall.totales.gananciaNeta > 0 ? '+' : ''}{formatCurrency(waterfall.totales.gananciaNeta)}
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-industrial-400 mb-1">ROI Total</p>
              <p className={`text-3xl font-bold ${waterfall.totales.gananciaNetaPorcentaje > 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                {waterfall.totales.gananciaNetaPorcentaje.toFixed(1)}%
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
