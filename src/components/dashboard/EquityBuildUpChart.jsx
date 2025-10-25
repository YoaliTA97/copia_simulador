import { motion } from 'framer-motion'
import { TrendingUp, Home, PieChart } from 'lucide-react'

export default function EquityBuildUpChart({ resultado, formData }) {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  // Calcular equity buildup año por año
  const calculateEquityBuildup = () => {
    const precioTerreno = resultado.condicionesCredito?.precioTerreno || 0
    const enganche = resultado.condicionesCredito?.valorEnganche || 0
    const montoFinanciado = resultado.condicionesCredito?.montoPrestamo || 0
    const plazoAnios = formData.plazoAnios || 3
    const tasaAnual = resultado.condicionesCredito?.tasaAnual || 0.12
    const tasaPlusvalia = 0.128 // 12.8% anual

    const equityByYear = []
    let saldoRemanente = montoFinanciado

    // Calcular pago anual
    const tasaMensual = tasaAnual / 12
    const numeroMeses = plazoAnios * 12
    const pagoMensual = (montoFinanciado * tasaMensual * Math.pow(1 + tasaMensual, numeroMeses)) /
                        (Math.pow(1 + tasaMensual, numeroMeses) - 1)

    for (let año = 0; año <= plazoAnios; año++) {
      // Valor del terreno con plusvalía
      const valorTerreno = precioTerreno * Math.pow(1 + tasaPlusvalia, año)

      // Calcular saldo remanente del préstamo
      if (año > 0) {
        // Amortización anual (12 meses)
        for (let mes = 1; mes <= 12; mes++) {
          const interesMes = saldoRemanente * tasaMensual
          const principalMes = pagoMensual - interesMes
          saldoRemanente = Math.max(0, saldoRemanente - principalMes)
        }
      }

      // Equity = Valor del terreno - Saldo remanente
      const equity = año === 0 ? enganche : (valorTerreno - saldoRemanente)

      // Porcentajes
      const porcentajeEquity = (equity / valorTerreno) * 100
      const porcentajeDeuda = ((valorTerreno - equity) / valorTerreno) * 100

      equityByYear.push({
        año,
        valorTerreno,
        equity,
        deuda: valorTerreno - equity,
        saldoRemanente,
        porcentajeEquity,
        porcentajeDeuda,
        pagoMensual: año === 0 ? 0 : pagoMensual
      })
    }

    return equityByYear
  }

  const equityData = calculateEquityBuildup()
  const añoFinal = equityData[equityData.length - 1]
  const maxValor = Math.max(...equityData.map(e => e.valorTerreno))

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="dashboard-panel">
        <div className="flex items-center mb-2">
          <PieChart className="text-success-400 mr-2" size={24} />
          <h3 className="text-xl font-bold text-white">Evolución de tu Equity</h3>
        </div>
        <p className="text-sm text-industrial-400">
          Cómo crece tu patrimonio año con año
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <motion.div
          className="dashboard-panel bg-gradient-to-br from-blue-500/10 to-industrial-800 border border-blue-500/30"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <div className="text-center">
            <p className="text-xs text-industrial-400 mb-2">Equity Inicial (Año 0)</p>
            <p className="text-3xl font-bold text-blue-400 mb-1">
              {equityData[0].porcentajeEquity.toFixed(0)}%
            </p>
            <p className="text-sm text-industrial-300">{formatCurrency(equityData[0].equity)}</p>
          </div>
        </motion.div>

        <motion.div
          className="dashboard-panel bg-gradient-to-br from-emerald-500/10 to-industrial-800 border-2 border-emerald-500/50"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
        >
          <div className="text-center">
            <p className="text-xs text-industrial-400 mb-2">Equity Final (Año {formData.plazoAnios})</p>
            <p className="text-3xl font-bold text-emerald-400 mb-1">
              {añoFinal.porcentajeEquity.toFixed(0)}%
            </p>
            <p className="text-sm text-industrial-300">{formatCurrency(añoFinal.equity)}</p>
          </div>
        </motion.div>

        <motion.div
          className="dashboard-panel bg-gradient-to-br from-teseo-500/10 to-industrial-800 border border-teseo-500/30"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <div className="text-center">
            <p className="text-xs text-industrial-400 mb-2">Crecimiento de Equity</p>
            <p className="text-3xl font-bold text-teseo-400 mb-1">
              +{(añoFinal.porcentajeEquity - equityData[0].porcentajeEquity).toFixed(0)}%
            </p>
            <p className="text-sm text-industrial-300">En {formData.plazoAnios} años</p>
          </div>
        </motion.div>
      </div>

      {/* Timeline Chart */}
      <motion.div
        className="dashboard-panel"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <h4 className="text-lg font-bold text-white mb-6">Evolución Año por Año</h4>

        <div className="space-y-4">
          {equityData.map((data, index) => {
            const barHeight = (data.valorTerreno / maxValor) * 100
            const equityHeight = (data.porcentajeEquity / 100) * barHeight
            const deudaHeight = barHeight - equityHeight

            return (
              <motion.div
                key={data.año}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                className="group"
              >
                <div className="flex items-center gap-4">
                  {/* Year Label */}
                  <div className="w-20 text-right">
                    <p className="text-sm font-bold text-white">Año {data.año}</p>
                    <p className="text-xs text-industrial-400">{formatCurrency(data.valorTerreno)}</p>
                  </div>

                  {/* Stacked Bar */}
                  <div className="flex-1 relative">
                    <div className="h-16 bg-industrial-700 rounded-lg overflow-hidden flex flex-col-reverse">
                      {/* Equity (bottom) */}
                      <motion.div
                        className="bg-gradient-to-r from-emerald-500 to-success-500 flex items-center justify-center text-xs font-bold text-white relative"
                        style={{ height: `${data.porcentajeEquity}%` }}
                        initial={{ height: 0 }}
                        animate={{ height: `${data.porcentajeEquity}%` }}
                        transition={{ duration: 0.8, delay: 0.5 + index * 0.1 }}
                      >
                        {data.porcentajeEquity > 15 && (
                          <span>{data.porcentajeEquity.toFixed(0)}% Equity</span>
                        )}
                      </motion.div>

                      {/* Deuda (top) */}
                      {data.porcentajeDeuda > 0 && (
                        <motion.div
                          className="bg-gradient-to-r from-red-500/50 to-amber-500/50 flex items-center justify-center text-xs font-bold text-white"
                          style={{ height: `${data.porcentajeDeuda}%` }}
                          initial={{ height: `${data.porcentajeDeuda}%` }}
                          animate={{ height: `${data.porcentajeDeuda}%` }}
                          transition={{ duration: 0.8, delay: 0.5 + index * 0.1 }}
                        >
                          {data.porcentajeDeuda > 15 && (
                            <span>{data.porcentajeDeuda.toFixed(0)}% Deuda</span>
                          )}
                        </motion.div>
                      )}
                    </div>

                    {/* Hover Tooltip */}
                    <div className="absolute left-0 top-full mt-2 opacity-0 group-hover:opacity-100 transition-opacity z-10 bg-industrial-900 border border-industrial-600 rounded-lg p-3 shadow-xl min-w-64">
                      <div className="grid grid-cols-2 gap-3 text-xs">
                        <div>
                          <p className="text-industrial-400">Valor del Terreno</p>
                          <p className="text-white font-bold">{formatCurrency(data.valorTerreno)}</p>
                        </div>
                        <div>
                          <p className="text-industrial-400">Tu Equity</p>
                          <p className="text-emerald-400 font-bold">{formatCurrency(data.equity)}</p>
                        </div>
                        <div>
                          <p className="text-industrial-400">Saldo Deuda</p>
                          <p className="text-red-400 font-bold">{formatCurrency(data.saldoRemanente)}</p>
                        </div>
                        <div>
                          <p className="text-industrial-400">% de Propiedad</p>
                          <p className="text-teseo-400 font-bold">{data.porcentajeEquity.toFixed(1)}%</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Percentage */}
                  <div className="w-20 text-left">
                    <p className="text-lg font-bold text-emerald-400">{data.porcentajeEquity.toFixed(0)}%</p>
                    <p className="text-xs text-industrial-400">Equity</p>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Legend */}
        <div className="flex items-center justify-center gap-6 mt-6 pt-6 border-t border-industrial-600">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-gradient-to-r from-emerald-500 to-success-500 rounded"></div>
            <span className="text-sm text-industrial-300">Tu Equity (Patrimonio)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-gradient-to-r from-red-500/50 to-amber-500/50 rounded"></div>
            <span className="text-sm text-industrial-300">Deuda Pendiente</span>
          </div>
        </div>
      </motion.div>

      {/* Insights */}
      <motion.div
        className="dashboard-panel bg-gradient-to-r from-emerald-500/10 to-blue-500/10 border border-emerald-500/30"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
      >
        <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <TrendingUp className="text-emerald-400" size={20} />
          Análisis de Crecimiento Patrimonial
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-industrial-300">
          <div className="p-4 bg-industrial-700/30 rounded-lg">
            <h5 className="text-white font-semibold mb-2">Milestone de Equity</h5>
            <div className="space-y-2">
              {[
                { porcentaje: 25, año: equityData.findIndex(e => e.porcentajeEquity >= 25) },
                { porcentaje: 50, año: equityData.findIndex(e => e.porcentajeEquity >= 50) },
                { porcentaje: 75, año: equityData.findIndex(e => e.porcentajeEquity >= 75) },
                { porcentaje: 100, año: equityData.findIndex(e => e.porcentajeEquity >= 99.9) }
              ].map(milestone => (
                <div key={milestone.porcentaje} className="flex justify-between items-center">
                  <span>{milestone.porcentaje}% de propiedad</span>
                  <span className="font-semibold text-emerald-400">
                    {milestone.año >= 0 ? `Año ${milestone.año}` : 'Más de ' + formData.plazoAnios + ' años'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 bg-industrial-700/30 rounded-lg">
            <h5 className="text-white font-semibold mb-2">Crecimiento del Patrimonio</h5>
            <div className="space-y-2">
              <p>✓ Tu equity crece de <strong className="text-white">{formatCurrency(equityData[0].equity)}</strong> a <strong className="text-emerald-400">{formatCurrency(añoFinal.equity)}</strong></p>
              <p>✓ Incremento de patrimonio: <strong className="text-emerald-400">+{((añoFinal.equity / equityData[0].equity - 1) * 100).toFixed(0)}%</strong></p>
              <p>✓ Al final del plazo, serás dueño del <strong className="text-emerald-400">{añoFinal.porcentajeEquity.toFixed(0)}%</strong> de la propiedad</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
