import { motion } from 'framer-motion'
import { TrendingUp, DollarSign, Target, Award, BarChart3 } from 'lucide-react'

export default function PlusvaliaDetailedPanel({ resultado, formData }) {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  // Tasa de plusvalía anual (12.8%)
  const tasaPlusvalia = 0.128
  const precioInicial = resultado.condicionesCredito.precioTerreno
  const costoTotalCredito = resultado.calculoFinanciero.totalIntereses

  // Calcular proyección por año
  const calcularProyeccion = (años) => {
    const valorProyectado = precioInicial * Math.pow(1 + tasaPlusvalia, años)
    const gananciaPorPlusvalia = valorProyectado - precioInicial
    const plusvaliaAcumulada = ((valorProyectado - precioInicial) / precioInicial) * 100
    const plusvaliaAnualPromedio = plusvaliaAcumulada / años

    return {
      valorProyectado,
      gananciaPorPlusvalia,
      plusvaliaAcumulada,
      plusvaliaAnualPromedio
    }
  }

  const proyecciones = {
    año1: calcularProyeccion(1),
    año3: calcularProyeccion(3),
    año5: calcularProyeccion(5),
    año10: calcularProyeccion(10)
  }

  // Métricas de inversión
  const plusvaliaAnual = tasaPlusvalia * 100
  const promedioMensualGanancia = proyecciones.año10.gananciaPorPlusvalia / (10 * 12)
  const roiAnualPromedio = (proyecciones.año10.gananciaPorPlusvalia / (costoTotalCredito * 10)) * 100
  const gananciaVsCosto = proyecciones.año10.gananciaPorPlusvalia / costoTotalCredito

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="dashboard-panel">
        <div className="flex items-center mb-2">
          <TrendingUp className="text-success-400 mr-2" size={24} />
          <h3 className="text-xl font-bold text-white">Análisis de Plusvalía y ROI</h3>
        </div>
        <p className="text-sm text-industrial-400">
          Proyección de valor y ganancias del terreno
        </p>
      </div>

      {/* Proyecciones por Año */}
      <div className="dashboard-panel">
        <h4 className="text-lg font-bold text-white mb-6 flex items-center">
          <BarChart3 className="text-teseo-400 mr-2" size={20} />
          Proyección de Plusvalía
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* 1 Año */}
          <motion.div
            className="bg-gradient-to-br from-success-500/10 to-industrial-800 border border-success-500/30 rounded-xl p-5"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            whileHover={{ y: -4 }}
          >
            <div className="flex items-center justify-between mb-4">
              <h5 className="text-success-400 font-bold text-lg">1 año</h5>
              <div className="w-10 h-10 bg-success-500/20 rounded-full flex items-center justify-center">
                <TrendingUp className="text-success-400" size={20} />
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <p className="text-xs text-industrial-400 mb-1">Valor del Terreno</p>
                <p className="text-xl font-bold text-white">
                  {formatCurrency(proyecciones.año1.valorProyectado)}
                </p>
              </div>

              <div>
                <p className="text-xs text-industrial-400 mb-1">Ganancia Total</p>
                <p className="text-lg font-bold text-success-400">
                  {formatCurrency(proyecciones.año1.gananciaPorPlusvalia)}
                </p>
              </div>

              <div className="pt-3 border-t border-success-500/20">
                <div className="flex justify-between items-center mb-2">
                  <p className="text-xs text-industrial-400">Plusvalía Acumulada</p>
                  <p className="text-sm font-bold text-success-300">
                    {proyecciones.año1.plusvaliaAcumulada.toFixed(1)}%
                  </p>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-xs text-industrial-400">Plusvalía Anual Promedio</p>
                  <p className="text-sm font-bold text-success-300">
                    {proyecciones.año1.plusvaliaAnualPromedio.toFixed(1)}%
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* 3 Años */}
          <motion.div
            className="bg-gradient-to-br from-tech-500/10 to-industrial-800 border border-tech-500/30 rounded-xl p-5"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            whileHover={{ y: -4 }}
          >
            <div className="flex items-center justify-between mb-4">
              <h5 className="text-tech-400 font-bold text-lg">3 años</h5>
              <div className="w-10 h-10 bg-tech-500/20 rounded-full flex items-center justify-center">
                <TrendingUp className="text-tech-400" size={20} />
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <p className="text-xs text-industrial-400 mb-1">Valor del Terreno</p>
                <p className="text-xl font-bold text-white">
                  {formatCurrency(proyecciones.año3.valorProyectado)}
                </p>
              </div>

              <div>
                <p className="text-xs text-industrial-400 mb-1">Ganancia Total</p>
                <p className="text-lg font-bold text-tech-400">
                  {formatCurrency(proyecciones.año3.gananciaPorPlusvalia)}
                </p>
              </div>

              <div className="pt-3 border-t border-tech-500/20">
                <div className="flex justify-between items-center mb-2">
                  <p className="text-xs text-industrial-400">Plusvalía Acumulada</p>
                  <p className="text-sm font-bold text-tech-300">
                    {proyecciones.año3.plusvaliaAcumulada.toFixed(1)}%
                  </p>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-xs text-industrial-400">Plusvalía Anual Promedio</p>
                  <p className="text-sm font-bold text-tech-300">
                    {proyecciones.año3.plusvaliaAnualPromedio.toFixed(1)}%
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* 5 Años */}
          <motion.div
            className="bg-gradient-to-br from-teseo-500/10 to-industrial-800 border border-teseo-500/30 rounded-xl p-5"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            whileHover={{ y: -4 }}
          >
            <div className="flex items-center justify-between mb-4">
              <h5 className="text-teseo-400 font-bold text-lg">5 años</h5>
              <div className="w-10 h-10 bg-teseo-500/20 rounded-full flex items-center justify-center">
                <TrendingUp className="text-teseo-400" size={20} />
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <p className="text-xs text-industrial-400 mb-1">Valor del Terreno</p>
                <p className="text-xl font-bold text-white">
                  {formatCurrency(proyecciones.año5.valorProyectado)}
                </p>
              </div>

              <div>
                <p className="text-xs text-industrial-400 mb-1">Ganancia Total</p>
                <p className="text-lg font-bold text-teseo-400">
                  {formatCurrency(proyecciones.año5.gananciaPorPlusvalia)}
                </p>
              </div>

              <div className="pt-3 border-t border-teseo-500/20">
                <div className="flex justify-between items-center mb-2">
                  <p className="text-xs text-industrial-400">Plusvalía Acumulada</p>
                  <p className="text-sm font-bold text-teseo-300">
                    {proyecciones.año5.plusvaliaAcumulada.toFixed(1)}%
                  </p>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-xs text-industrial-400">Plusvalía Anual Promedio</p>
                  <p className="text-sm font-bold text-teseo-300">
                    {proyecciones.año5.plusvaliaAnualPromedio.toFixed(1)}%
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* 10 Años */}
          <motion.div
            className="bg-gradient-to-br from-warning-500/10 to-industrial-800 border-2 border-warning-500/50 rounded-xl p-5"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            whileHover={{ y: -4 }}
          >
            <div className="flex items-center justify-between mb-4">
              <h5 className="text-warning-400 font-bold text-lg">10 años</h5>
              <div className="w-10 h-10 bg-warning-500/20 rounded-full flex items-center justify-center">
                <Award className="text-warning-400" size={20} />
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <p className="text-xs text-industrial-400 mb-1">Valor del Terreno</p>
                <p className="text-xl font-bold text-white">
                  {formatCurrency(proyecciones.año10.valorProyectado)}
                </p>
              </div>

              <div>
                <p className="text-xs text-industrial-400 mb-1">Ganancia Total</p>
                <p className="text-lg font-bold text-warning-400">
                  {formatCurrency(proyecciones.año10.gananciaPorPlusvalia)}
                </p>
              </div>

              <div className="pt-3 border-t border-warning-500/20">
                <div className="flex justify-between items-center mb-2">
                  <p className="text-xs text-industrial-400">Plusvalía Acumulada</p>
                  <p className="text-sm font-bold text-warning-300">
                    {proyecciones.año10.plusvaliaAcumulada.toFixed(1)}%
                  </p>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-xs text-industrial-400">Plusvalía Anual Promedio</p>
                  <p className="text-sm font-bold text-warning-300">
                    {proyecciones.año10.plusvaliaAnualPromedio.toFixed(1)}%
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Métricas de Inversión */}
      <div className="dashboard-panel">
        <h4 className="text-lg font-bold text-white mb-6 flex items-center">
          <Target className="text-teseo-400 mr-2" size={20} />
          Métricas de Inversión
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-industrial-700/50 p-5 rounded-lg border border-industrial-600">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-industrial-400">Plusvalía Anual</p>
              <TrendingUp className="text-success-400" size={18} />
            </div>
            <p className="text-3xl font-bold text-success-400">
              {plusvaliaAnual.toFixed(1)}%
            </p>
          </div>

          <div className="bg-industrial-700/50 p-5 rounded-lg border border-industrial-600">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-industrial-400">Promedio Mensual de Ganancia</p>
              <DollarSign className="text-tech-400" size={18} />
            </div>
            <p className="text-3xl font-bold text-tech-400">
              {formatCurrency(promedioMensualGanancia)}
            </p>
          </div>

          <div className="bg-industrial-700/50 p-5 rounded-lg border border-industrial-600">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-industrial-400">ROI Anual Promedio (10 años)</p>
              <Award className="text-teseo-400" size={18} />
            </div>
            <p className="text-3xl font-bold text-teseo-400">
              {proyecciones.año10.plusvaliaAnualPromedio.toFixed(1)}%
            </p>
          </div>
        </div>
      </div>

      {/* Comparación con Costo del Crédito */}
      <motion.div
        className="dashboard-panel bg-gradient-to-br from-success-500/10 to-industrial-800 border-2 border-success-500/50"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.6 }}
      >
        <h4 className="text-lg font-bold text-white mb-6 flex items-center">
          <Award className="text-success-400 mr-2" size={20} />
          Comparación con el Costo del Crédito
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <p className="text-sm text-industrial-400 mb-2">Costo Total del Crédito</p>
            <p className="text-2xl font-bold text-red-400">
              {formatCurrency(costoTotalCredito)}
            </p>
          </div>

          <div className="text-center">
            <p className="text-sm text-industrial-400 mb-2">Ganancia por Plusvalía (10 años)</p>
            <p className="text-2xl font-bold text-success-400">
              {formatCurrency(proyecciones.año10.gananciaPorPlusvalia)}
            </p>
          </div>

          <div className="text-center">
            <div className="bg-success-500/20 rounded-lg p-4 border border-success-500/30">
              <p className="text-sm text-success-300 mb-2">Ganancia vs Costo del Crédito:</p>
              <p className="text-4xl font-bold text-success-400">
                {gananciaVsCosto.toFixed(1)}x
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 bg-industrial-700/50 p-4 rounded-lg border border-success-500/20">
          <p className="text-industrial-200 text-center">
            <span className="text-success-400 font-bold">
              La plusvalía del terreno en 10 años cubre {gananciaVsCosto.toFixed(1)} veces
            </span>{' '}
            el costo total del crédito 🚀
          </p>
        </div>
      </motion.div>
    </div>
  )
}
