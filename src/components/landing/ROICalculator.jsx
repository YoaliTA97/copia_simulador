/**
 * ROICalculator - Calculadora Interactiva de Ahorro
 * Muestra el valor económico de usar Datalpine vs método tradicional
 */

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Calculator, TrendingUp, Clock, DollarSign, CheckCircle } from 'lucide-react'

export default function ROICalculator() {
  const [unidades, setUnidades] = useState(20)
  const [precioPromedio, setPrecioPromedio] = useState(2000000)

  // Métricas basadas en casos reales (ajustadas a escenario conservador)
  const TIEMPO_TRADICIONAL_HORAS = 160 // 4 semanas = 160 horas
  const TIEMPO_DATALPINE_HORAS = 0.25 // 15 minutos
  const COSTO_HORA_ANALISTA = 500 // MXN
  const MEJORA_CONVERSION = 0.07 // 7% (Residencial Rosal)
  const REDUCCION_CAC = 0.18 // 18% (Le Curve)
  const FACTOR_REALISTA = 0.35 // Escenario conservador (35% del potencial)

  // Precio del simulador (modelo de suscripción mensual - Tipo: Casas/Terrenos)
  const calcularPrecioMensual = (unidades) => {
    if (unidades <= 30) {
      return 20000 // Tier 1: $20k flat
    } else if (unidades <= 60) {
      return 25000 // Tier 2: $25k flat
    } else if (unidades <= 100) {
      return 30000 // Tier 3: $30k flat
    } else {
      return 30000 + ((unidades - 100) * 300) // Más de 100: $30k + $300 por unidad sobre 100
    }
  }

  const precioMensual = calcularPrecioMensual(unidades)
  const precioAnual = precioMensual * 12

  // Cálculos base
  const ahorroTiempoBase = (TIEMPO_TRADICIONAL_HORAS - TIEMPO_DATALPINE_HORAS) * unidades
  const ahorroCostoBase = ahorroTiempoBase * COSTO_HORA_ANALISTA
  const ventasAdicionalesBase = unidades * MEJORA_CONVERSION
  const ingresoExtraBase = ventasAdicionalesBase * precioPromedio
  const cacOriginal = precioPromedio * 0.12 // 12% CAC promedio
  const ahorroCacBase = cacOriginal * REDUCCION_CAC * unidades

  // Aplicar factor realista (35%)
  const ahorroTiempo = ahorroTiempoBase
  const ahorroCosto = ahorroCostoBase * FACTOR_REALISTA
  const ventasAdicionales = ventasAdicionalesBase * FACTOR_REALISTA
  const ingresoExtra = ingresoExtraBase * FACTOR_REALISTA
  const ahorroCac = ahorroCacBase * FACTOR_REALISTA
  const roiTotal = ahorroCosto + ingresoExtra + ahorroCac
  const beneficioNeto = roiTotal - precioAnual

  // Payback en meses (cuánto tardan en recuperar la inversión anual)
  const beneficioMensual = roiTotal / 12 // Asumiendo beneficio distribuido en 12 meses
  const mesesPayback = precioAnual / beneficioMensual

  return (
    <section className="py-20 px-4 relative overflow-hidden bg-gradient-to-br from-industrial-900 to-industrial-800">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-success-500/10 border border-success-500/30 rounded-full mb-4">
            <TrendingUp className="text-success-400" size={20} />
            <span className="text-success-400 text-sm font-semibold">
              Calculadora de Valor
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            ¿Cuánto <span className="glow-text">Ahorras</span> con Datalpine?
          </h2>
          <p className="text-xl text-industrial-300 max-w-3xl mx-auto">
            Basado en casos reales de desarrollos inmobiliarios en México
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Inputs */}
          <motion.div
            className="card-glass-strong p-8"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-teseo-500/20 flex items-center justify-center">
                <Calculator className="text-teseo-400" size={24} />
              </div>
              <h3 className="text-2xl font-bold text-white">Tu Proyecto</h3>
            </div>

            {/* Unidades */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-industrial-300 mb-3">
                Número de Unidades
              </label>
              <input
                type="range"
                min="10"
                max="100"
                step="5"
                value={unidades}
                onChange={(e) => setUnidades(parseInt(e.target.value))}
                className="w-full h-2 bg-industrial-700 rounded-lg appearance-none cursor-pointer accent-teseo-500"
              />
              <div className="flex justify-between mt-2">
                <span className="text-industrial-400 text-sm">10</span>
                <span className="text-teseo-400 text-2xl font-bold">{unidades}</span>
                <span className="text-industrial-400 text-sm">100</span>
              </div>
            </div>

            {/* Precio Promedio */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-industrial-300 mb-3">
                Precio Promedio por Unidad
              </label>
              <input
                type="range"
                min="1000000"
                max="10000000"
                step="500000"
                value={precioPromedio}
                onChange={(e) => setPrecioPromedio(parseInt(e.target.value))}
                className="w-full h-2 bg-industrial-700 rounded-lg appearance-none cursor-pointer accent-teseo-500"
              />
              <div className="flex justify-between mt-2">
                <span className="text-industrial-400 text-sm">$1M</span>
                <span className="text-teseo-400 text-2xl font-bold">
                  ${(precioPromedio / 1000000).toFixed(1)}M
                </span>
                <span className="text-industrial-400 text-sm">$10M</span>
              </div>
            </div>

            {/* Comparación Visual Tiempo */}
            <div className="mt-8 p-4 bg-industrial-800/50 border border-industrial-700 rounded-lg">
              <h4 className="text-sm font-semibold text-white mb-3">Tiempo de Análisis:</h4>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-industrial-400">Método Tradicional</span>
                    <span className="text-danger-400 font-bold">{TIEMPO_TRADICIONAL_HORAS * unidades}h</span>
                  </div>
                  <div className="w-full bg-industrial-700 rounded-full h-2">
                    <div className="bg-danger-500 h-2 rounded-full" style={{ width: '100%' }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-industrial-400">Con Datalpine</span>
                    <span className="text-success-400 font-bold">{(TIEMPO_DATALPINE_HORAS * unidades).toFixed(1)}h</span>
                  </div>
                  <div className="w-full bg-industrial-700 rounded-full h-2">
                    <div className="bg-success-500 h-2 rounded-full" style={{ width: '0.16%' }} />
                  </div>
                </div>
              </div>
            </div>

            {/* Gráfica Costos vs Beneficios */}
            <div className="mt-6 p-4 bg-industrial-800/50 border border-industrial-700 rounded-lg">
              <h4 className="text-sm font-semibold text-white mb-4">Suscripción vs Retorno Anual:</h4>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs mb-2">
                    <span className="text-red-400">Suscripción Anual</span>
                    <span className="text-red-400 font-bold">${(precioAnual / 1000).toFixed(0)}K</span>
                  </div>
                  <div className="flex justify-between text-xs mb-1 text-industrial-500">
                    <span>${(precioMensual / 1000).toFixed(0)}K/mes × 12 meses</span>
                  </div>
                  <div className="w-full bg-industrial-800 rounded-full h-5 relative overflow-hidden border border-industrial-600">
                    <div
                      className="h-5 rounded-full transition-all duration-500 absolute top-0 left-0"
                      style={{
                        width: `${Math.min((precioAnual / roiTotal) * 100, 100)}%`,
                        background: 'linear-gradient(to right, #ef4444, #dc2626)'
                      }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-2">
                    <span className="text-green-400">Retorno Anual</span>
                    <span className="text-green-400 font-bold">${(roiTotal / 1000000).toFixed(1)}M</span>
                  </div>
                  <div className="w-full bg-industrial-800 rounded-full h-5 relative overflow-hidden border border-industrial-600">
                    <div
                      className="h-5 rounded-full transition-all duration-500 absolute top-0 left-0"
                      style={{
                        width: '100%',
                        background: 'linear-gradient(to right, #22c55e, #16a34a)'
                      }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-2">
                    <span className="text-cyan-400">Ganancia Anual</span>
                    <span className="text-cyan-400 font-bold">${(beneficioNeto / 1000000).toFixed(1)}M</span>
                  </div>
                  <div className="flex justify-between text-xs mb-1 text-industrial-500">
                    <span>Retorno - Suscripción</span>
                  </div>
                  <div className="w-full bg-industrial-800 rounded-full h-5 relative overflow-hidden border border-industrial-600">
                    <div
                      className="h-5 rounded-full transition-all duration-500 absolute top-0 left-0"
                      style={{
                        width: `${Math.min((beneficioNeto / roiTotal) * 100, 100)}%`,
                        background: 'linear-gradient(to right, #06b6d4, #0891b2)'
                      }}
                    />
                  </div>
                </div>
              </div>
              <div className="mt-3 pt-3 border-t border-industrial-700">
                <div className="flex justify-between mb-1">
                  <span className="text-xs text-industrial-400">ROI Año 1</span>
                  <span className="text-xs font-bold text-teseo-400">
                    {((roiTotal / precioAnual) * 100).toFixed(0)}%
                  </span>
                </div>
                <p className="text-xs text-industrial-500">
                  Suscripción mensual vs beneficios anuales
                </p>
              </div>
            </div>

            {/* Timeline de Payback */}
            <div className="mt-6 p-4 bg-teseo-500/10 border border-teseo-500/30 rounded-lg">
              <h4 className="text-sm font-semibold text-white mb-4">Recuperación de Inversión:</h4>
              <div className="flex items-center gap-2 mb-3">
                <Clock className="text-teseo-400" size={16} />
                <span className="text-2xl font-bold text-teseo-400">
                  {mesesPayback.toFixed(1)} meses
                </span>
              </div>
              <div className="relative h-8 bg-industrial-800 rounded-lg overflow-hidden">
                <div
                  className="absolute inset-y-0 left-0 bg-gradient-to-r from-teseo-500 to-success-500 transition-all duration-500"
                  style={{ width: `${Math.min((mesesPayback / 12) * 100, 100)}%` }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-xs font-semibold text-white z-10">
                    Payback en {mesesPayback.toFixed(1)} de 12 meses
                  </span>
                </div>
              </div>
              <p className="text-xs text-industrial-400 mt-2">
                Después del payback, son ${(beneficioNeto / 1000).toFixed(0)}K de ganancia neta
              </p>
            </div>
          </motion.div>

          {/* Resultados */}
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            {/* Ahorro en Tiempo */}
            <div className="card-glass p-6">
              <div className="flex items-center gap-3 mb-3">
                <Clock className="text-warning-400" size={24} />
                <h4 className="text-lg font-semibold text-white">Ahorro en Tiempo</h4>
              </div>
              <p className="text-4xl font-bold text-warning-400 mb-2">
                {ahorroTiempo.toFixed(0)} horas
              </p>
              <p className="text-sm text-industrial-400">
                ≈ {(ahorroTiempo / 160).toFixed(1)} semanas ahorradas en el proyecto
              </p>
            </div>

            {/* Ahorro Monetario */}
            <div className="card-glass p-6">
              <div className="flex items-center gap-3 mb-3">
                <DollarSign className="text-success-400" size={24} />
                <h4 className="text-lg font-semibold text-white">Ahorro Anual en Análisis</h4>
              </div>
              <p className="text-4xl font-bold text-success-400 mb-2">
                ${ahorroCosto.toLocaleString('es-MX')}
              </p>
              <p className="text-sm text-industrial-400">
                vs. contratar analista (valor anual conservador)
              </p>
            </div>

            {/* Ingresos Adicionales */}
            <div className="card-glass p-6">
              <div className="flex items-center gap-3 mb-3">
                <TrendingUp className="text-teseo-400" size={24} />
                <h4 className="text-lg font-semibold text-white">Ingresos Adicionales Anuales</h4>
              </div>
              <p className="text-4xl font-bold text-teseo-400 mb-2">
                ${(ingresoExtra / 1000000).toFixed(2)}M
              </p>
              <p className="text-sm text-industrial-400">
                Por mejora del 7% en conversión (≈{ventasAdicionales.toFixed(1)} ventas extra/año)
              </p>
            </div>

            {/* ROI Total */}
            <motion.div
              className="card-glass-strong p-8 border-2 border-success-500/30"
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <CheckCircle className="text-success-400" size={32} />
                <h4 className="text-2xl font-bold text-white">Valor Anual Generado</h4>
              </div>
              <p className="text-5xl font-bold text-success-400 mb-2">
                ${(roiTotal / 1000000).toFixed(2)}M
              </p>
              <p className="text-sm text-industrial-500 mb-4">
                por año
              </p>
              <p className="text-industrial-300 mb-4">
                Incluye ahorro en CAC (-18%), tiempo, y aumento de ventas
              </p>

              {/* Badge Escenario Conservador */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-warning-500/10 border border-warning-500/30 rounded-lg mb-4">
                <div className="w-1.5 h-1.5 bg-warning-400 rounded-full" />
                <span className="text-warning-400 text-xs font-semibold">
                  Escenario Conservador (35% del potencial)
                </span>
              </div>

              {/* Desglose */}
              <div className="space-y-2 mb-4 p-3 bg-industrial-800/30 rounded-lg">
                <div className="flex justify-between text-sm">
                  <span className="text-industrial-400">Suscripción anual:</span>
                  <span className="text-white font-semibold">-${(precioAnual / 1000).toFixed(0)}K</span>
                </div>
                <div className="flex justify-between text-xs text-industrial-500 mb-2">
                  <span>${(precioMensual / 1000).toFixed(0)}K × 12 meses</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-industrial-400">Retorno año 1:</span>
                  <span className="text-success-400 font-bold">+${(roiTotal / 1000).toFixed(0)}K</span>
                </div>
                <div className="flex justify-between text-sm pt-2 border-t border-industrial-700">
                  <span className="text-white font-semibold">Beneficio neto año 1:</span>
                  <span className="text-success-400 font-bold">+${(beneficioNeto / 1000).toFixed(0)}K</span>
                </div>
              </div>

              <div className="bg-teseo-500/10 border border-teseo-500/30 rounded-lg p-3 mb-4">
                <p className="text-xs text-industrial-400 mb-1">Proyección 3 años:</p>
                <p className="text-lg font-bold text-teseo-400">
                  ${((roiTotal * 3 - precioAnual * 3) / 1000000).toFixed(2)}M de beneficio acumulado
                </p>
              </div>

              <div className="pt-4 border-t border-industrial-700">
                <p className="text-sm text-industrial-400">
                  Basado en métricas reales de desarrollos en Tulancingo, Querétaro y Riviera Nayarit
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-success-500/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-teseo-500/5 rounded-full blur-3xl -z-10" />
    </section>
  )
}
