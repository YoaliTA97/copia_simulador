import { useState } from 'react'
import { motion } from 'framer-motion'
import { GitCompare, Plus, X, TrendingDown, TrendingUp, Award } from 'lucide-react'

export default function ScenarioComparator({ baseScenario, baseFormData }) {
  // Extraer datos correctos de baseScenario y baseFormData
  const basePrecioTerreno = baseScenario.condicionesCredito.precioTerreno
  const baseEnganche = baseScenario.condicionesCredito.valorEnganche
  const basePlazo = baseFormData.plazoAnios
  const baseTasa = baseScenario.evaluacionRiesgo.tasaInteres

  const [scenarios, setScenarios] = useState([
    {
      id: 1,
      name: 'Escenario Base',
      precioTerreno: basePrecioTerreno,
      enganche: baseEnganche,
      plazoAnios: basePlazo,
      tasaInteres: baseTasa,
      isBase: true
    }
  ])

  const [showAddForm, setShowAddForm] = useState(false)
  const [newScenario, setNewScenario] = useState({
    name: '',
    precioTerreno: basePrecioTerreno,
    enganche: baseEnganche,
    plazoAnios: basePlazo,
    tasaInteres: baseTasa
  })

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  const formatPercent = (decimal) => {
    return `${(decimal * 100).toFixed(2)}%`
  }

  // Calcular métricas para un escenario
  const calculateScenarioMetrics = (scenario) => {
    const montoPrestamo = scenario.precioTerreno - scenario.enganche
    const tasaPeriodica = scenario.tasaInteres / 12
    const numPagos = scenario.plazoAnios * 12

    // Fórmula de pago mensual
    const pagoMensual = montoPrestamo * (tasaPeriodica * Math.pow(1 + tasaPeriodica, numPagos)) /
                        (Math.pow(1 + tasaPeriodica, numPagos) - 1)

    const totalPagado = pagoMensual * numPagos
    const totalIntereses = totalPagado - montoPrestamo

    return {
      montoPrestamo,
      pagoMensual,
      totalPagado,
      totalIntereses,
      enganchePorcentaje: (scenario.enganche / scenario.precioTerreno) * 100
    }
  }

  const addScenario = () => {
    if (!newScenario.name.trim()) {
      alert('Por favor ingresa un nombre para el escenario')
      return
    }

    if (scenarios.length >= 3) {
      alert('Máximo 3 escenarios permitidos')
      return
    }

    setScenarios([
      ...scenarios,
      {
        id: Date.now(),
        ...newScenario,
        isBase: false
      }
    ])

    setNewScenario({
      name: '',
      precioTerreno: basePrecioTerreno,
      enganche: baseEnganche,
      plazoAnios: basePlazo,
      tasaInteres: baseTasa
    })
    setShowAddForm(false)
  }

  const removeScenario = (id) => {
    setScenarios(scenarios.filter(s => s.id !== id))
  }

  // Encontrar mejor escenario
  const getBestScenario = () => {
    const metricsArray = scenarios.map(s => ({
      id: s.id,
      name: s.name,
      metrics: calculateScenarioMetrics(s)
    }))

    return metricsArray.reduce((best, current) => {
      if (!best || current.metrics.totalIntereses < best.metrics.totalIntereses) {
        return current
      }
      return best
    }, null)
  }

  const bestScenario = getBestScenario()

  return (
    <div className="dashboard-panel">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-xl font-bold text-white flex items-center">
            <GitCompare className="text-teseo-400 mr-2" size={24} />
            Comparador de Escenarios
          </h3>
          <p className="text-sm text-industrial-400 mt-1">
            Compara diferentes opciones de financiamiento lado a lado
          </p>
        </div>

        {scenarios.length < 3 && (
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="btn-primary text-sm px-4 py-2"
          >
            <Plus size={16} className="inline mr-1" />
            Agregar Escenario
          </button>
        )}
      </div>

      {/* Add Scenario Form */}
      {showAddForm && (
        <motion.div
          className="mb-6 p-4 bg-industrial-800/50 border border-teseo-500/30 rounded-lg"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
        >
          <h4 className="text-white font-semibold mb-4">Nuevo Escenario</h4>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-industrial-300 text-sm mb-2">Nombre del Escenario</label>
              <input
                type="text"
                value={newScenario.name}
                onChange={(e) => setNewScenario({...newScenario, name: e.target.value})}
                placeholder="Ej. Opción con mayor enganche"
                className="input-field text-sm"
              />
            </div>

            <div>
              <label className="block text-industrial-300 text-sm mb-2">Precio del Terreno</label>
              <input
                type="number"
                value={newScenario.precioTerreno}
                onChange={(e) => setNewScenario({...newScenario, precioTerreno: parseFloat(e.target.value)})}
                className="input-field text-sm"
              />
            </div>

            <div>
              <label className="block text-industrial-300 text-sm mb-2">Enganche (MXN)</label>
              <input
                type="number"
                value={newScenario.enganche}
                onChange={(e) => setNewScenario({...newScenario, enganche: parseFloat(e.target.value)})}
                className="input-field text-sm"
              />
            </div>

            <div>
              <label className="block text-industrial-300 text-sm mb-2">Plazo (años)</label>
              <input
                type="number"
                value={newScenario.plazoAnios}
                onChange={(e) => setNewScenario({...newScenario, plazoAnios: parseInt(e.target.value)})}
                className="input-field text-sm"
                min="1"
                max="30"
              />
            </div>

            <div>
              <label className="block text-industrial-300 text-sm mb-2">Tasa de Interés Anual</label>
              <input
                type="number"
                step="0.01"
                value={(newScenario.tasaInteres * 100).toFixed(2)}
                onChange={(e) => setNewScenario({...newScenario, tasaInteres: parseFloat(e.target.value) / 100})}
                className="input-field text-sm"
              />
            </div>
          </div>

          <div className="flex space-x-2">
            <button onClick={addScenario} className="btn-primary text-sm">
              Agregar
            </button>
            <button onClick={() => setShowAddForm(false)} className="btn-secondary text-sm">
              Cancelar
            </button>
          </div>
        </motion.div>
      )}

      {/* Comparison Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-industrial-700">
            <tr className="border-b border-industrial-600">
              <th className="text-left text-xs font-semibold text-industrial-300 py-3 px-4 sticky left-0 bg-industrial-700 z-10">
                Concepto
              </th>
              {scenarios.map((scenario) => (
                <th key={scenario.id} className="text-center text-xs font-semibold text-industrial-300 py-3 px-4 min-w-[200px]">
                  <div className="flex items-center justify-between">
                    <span>{scenario.name}</span>
                    {!scenario.isBase && (
                      <button
                        onClick={() => removeScenario(scenario.id)}
                        className="text-red-400 hover:text-red-300 ml-2"
                      >
                        <X size={14} />
                      </button>
                    )}
                  </div>
                  {bestScenario && bestScenario.id === scenario.id && (
                    <div className="flex items-center justify-center mt-1">
                      <Award className="text-warning-400 mr-1" size={14} />
                      <span className="text-warning-400 text-xs">Mejor Opción</span>
                    </div>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {/* Precio del Terreno */}
            <tr className="border-b border-industrial-600/50 hover:bg-industrial-600/20">
              <td className="text-sm text-industrial-300 py-3 px-4 sticky left-0 bg-industrial-800 font-medium">
                💰 Precio del Terreno
              </td>
              {scenarios.map((scenario) => {
                const isBase = scenario.id === scenarios[0].id
                const diff = scenario.precioTerreno - scenarios[0].precioTerreno
                return (
                  <td key={scenario.id} className="text-sm text-white py-3 px-4 text-center">
                    <div>{formatCurrency(scenario.precioTerreno)}</div>
                    {!isBase && diff !== 0 && (
                      <div className={`text-xs mt-1 ${diff > 0 ? 'text-red-400' : 'text-success-400'}`}>
                        {diff > 0 ? <TrendingUp size={12} className="inline" /> : <TrendingDown size={12} className="inline" />}
                        {' '}{formatCurrency(Math.abs(diff))}
                      </div>
                    )}
                  </td>
                )
              })}
            </tr>

            {/* Enganche */}
            <tr className="border-b border-industrial-600/50 hover:bg-industrial-600/20">
              <td className="text-sm text-industrial-300 py-3 px-4 sticky left-0 bg-industrial-800 font-medium">
                💵 Enganche
              </td>
              {scenarios.map((scenario) => {
                const metrics = calculateScenarioMetrics(scenario)
                const isBase = scenario.id === scenarios[0].id
                const diff = scenario.enganche - scenarios[0].enganche
                return (
                  <td key={scenario.id} className="text-sm text-success-400 py-3 px-4 text-center">
                    <div className="font-semibold">{formatCurrency(scenario.enganche)}</div>
                    <div className="text-xs text-industrial-400 mt-1">
                      {metrics.enganchePorcentaje.toFixed(1)}%
                    </div>
                    {!isBase && diff !== 0 && (
                      <div className={`text-xs mt-1 ${diff > 0 ? 'text-success-400' : 'text-red-400'}`}>
                        {diff > 0 ? <TrendingUp size={12} className="inline" /> : <TrendingDown size={12} className="inline" />}
                        {' '}{formatCurrency(Math.abs(diff))}
                      </div>
                    )}
                  </td>
                )
              })}
            </tr>

            {/* Monto del Préstamo */}
            <tr className="border-b border-industrial-600/50 hover:bg-industrial-600/20">
              <td className="text-sm text-industrial-300 py-3 px-4 sticky left-0 bg-industrial-800 font-medium">
                📊 Monto del Préstamo
              </td>
              {scenarios.map((scenario) => {
                const metrics = calculateScenarioMetrics(scenario)
                const isBase = scenario.id === scenarios[0].id
                const baseMetrics = calculateScenarioMetrics(scenarios[0])
                const diff = metrics.montoPrestamo - baseMetrics.montoPrestamo
                return (
                  <td key={scenario.id} className="text-sm text-tech-400 py-3 px-4 text-center">
                    <div className="font-semibold">{formatCurrency(metrics.montoPrestamo)}</div>
                    {!isBase && diff !== 0 && (
                      <div className={`text-xs mt-1 ${diff > 0 ? 'text-red-400' : 'text-success-400'}`}>
                        {diff > 0 ? <TrendingUp size={12} className="inline" /> : <TrendingDown size={12} className="inline" />}
                        {' '}{formatCurrency(Math.abs(diff))}
                      </div>
                    )}
                  </td>
                )
              })}
            </tr>

            {/* Plazo */}
            <tr className="border-b border-industrial-600/50 hover:bg-industrial-600/20">
              <td className="text-sm text-industrial-300 py-3 px-4 sticky left-0 bg-industrial-800 font-medium">
                ⏱️ Plazo
              </td>
              {scenarios.map((scenario) => {
                const isBase = scenario.id === scenarios[0].id
                const diff = scenario.plazoAnios - scenarios[0].plazoAnios
                return (
                  <td key={scenario.id} className="text-sm text-white py-3 px-4 text-center">
                    <div>{scenario.plazoAnios} años</div>
                    {!isBase && diff !== 0 && (
                      <div className={`text-xs mt-1 ${diff > 0 ? 'text-red-400' : 'text-success-400'}`}>
                        {diff > 0 ? '+' : ''}{diff} años
                      </div>
                    )}
                  </td>
                )
              })}
            </tr>

            {/* Tasa de Interés */}
            <tr className="border-b border-industrial-600/50 hover:bg-industrial-600/20">
              <td className="text-sm text-industrial-300 py-3 px-4 sticky left-0 bg-industrial-800 font-medium">
                📈 Tasa de Interés
              </td>
              {scenarios.map((scenario) => {
                const isBase = scenario.id === scenarios[0].id
                const diff = scenario.tasaInteres - scenarios[0].tasaInteres
                return (
                  <td key={scenario.id} className="text-sm text-white py-3 px-4 text-center">
                    <div>{formatPercent(scenario.tasaInteres)}</div>
                    {!isBase && diff !== 0 && (
                      <div className={`text-xs mt-1 ${diff > 0 ? 'text-red-400' : 'text-success-400'}`}>
                        {diff > 0 ? '+' : ''}{formatPercent(Math.abs(diff))}
                      </div>
                    )}
                  </td>
                )
              })}
            </tr>

            {/* Pago Mensual */}
            <tr className="border-b border-industrial-600/50 hover:bg-industrial-600/20 bg-teseo-500/5">
              <td className="text-sm text-industrial-200 py-3 px-4 sticky left-0 bg-industrial-800 font-bold">
                💳 Pago Mensual
              </td>
              {scenarios.map((scenario) => {
                const metrics = calculateScenarioMetrics(scenario)
                const isBase = scenario.id === scenarios[0].id
                const baseMetrics = calculateScenarioMetrics(scenarios[0])
                const diff = metrics.pagoMensual - baseMetrics.pagoMensual
                return (
                  <td key={scenario.id} className="text-sm text-teseo-400 py-3 px-4 text-center">
                    <div className="font-bold text-lg">{formatCurrency(metrics.pagoMensual)}</div>
                    {!isBase && diff !== 0 && (
                      <div className={`text-xs mt-1 ${diff > 0 ? 'text-red-400' : 'text-success-400'}`}>
                        {diff > 0 ? <TrendingUp size={12} className="inline" /> : <TrendingDown size={12} className="inline" />}
                        {' '}{formatCurrency(Math.abs(diff))}
                      </div>
                    )}
                  </td>
                )
              })}
            </tr>

            {/* Total de Intereses */}
            <tr className="border-b border-industrial-600/50 hover:bg-industrial-600/20">
              <td className="text-sm text-industrial-300 py-3 px-4 sticky left-0 bg-industrial-800 font-medium">
                🔴 Total de Intereses
              </td>
              {scenarios.map((scenario) => {
                const metrics = calculateScenarioMetrics(scenario)
                const isBase = scenario.id === scenarios[0].id
                const baseMetrics = calculateScenarioMetrics(scenarios[0])
                const diff = metrics.totalIntereses - baseMetrics.totalIntereses
                return (
                  <td key={scenario.id} className="text-sm text-red-400 py-3 px-4 text-center">
                    <div className="font-semibold">{formatCurrency(metrics.totalIntereses)}</div>
                    {!isBase && diff !== 0 && (
                      <div className={`text-xs mt-1 ${diff > 0 ? 'text-red-400' : 'text-success-400'}`}>
                        {diff > 0 ? <TrendingUp size={12} className="inline" /> : <TrendingDown size={12} className="inline" />}
                        {' '}{formatCurrency(Math.abs(diff))}
                      </div>
                    )}
                  </td>
                )
              })}
            </tr>

            {/* Total a Pagar */}
            <tr className="border-t-2 border-teseo-500 bg-industrial-700">
              <td className="text-sm text-white py-3 px-4 sticky left-0 bg-industrial-700 font-bold">
                💰 TOTAL A PAGAR
              </td>
              {scenarios.map((scenario) => {
                const metrics = calculateScenarioMetrics(scenario)
                const isBase = scenario.id === scenarios[0].id
                const baseMetrics = calculateScenarioMetrics(scenarios[0])
                const diff = metrics.totalPagado - baseMetrics.totalPagado
                return (
                  <td key={scenario.id} className="text-sm text-white py-3 px-4 text-center">
                    <div className="font-bold text-lg">{formatCurrency(metrics.totalPagado)}</div>
                    {!isBase && diff !== 0 && (
                      <div className={`text-xs mt-1 font-semibold ${diff > 0 ? 'text-red-400' : 'text-success-400'}`}>
                        {diff > 0 ? <TrendingUp size={12} className="inline" /> : <TrendingDown size={12} className="inline" />}
                        {' '}{formatCurrency(Math.abs(diff))}
                      </div>
                    )}
                  </td>
                )
              })}
            </tr>
          </tbody>
        </table>
      </div>

      {/* Info */}
      <div className="mt-4 p-3 bg-teseo-500/10 border border-teseo-500/20 rounded-lg">
        <p className="text-xs text-teseo-300">
          <strong>💡 Tip:</strong> Los iconos de flechas muestran diferencias con respecto al escenario base.
          Flechas verdes hacia abajo son mejor (menor costo), rojas hacia arriba son peor (mayor costo).
        </p>
      </div>
    </div>
  )
}
