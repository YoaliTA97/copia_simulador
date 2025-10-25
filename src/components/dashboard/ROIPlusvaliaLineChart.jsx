import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, AreaChart } from 'recharts'
import { motion } from 'framer-motion'

export default function ROIPlusvaliaLineChart({ analisisROI, calculoFinanciero, condicionesCredito }) {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  // Calcular proyecciones de plusvalía (12.8% anual)
  const tasaPlusvalia = 0.128
  const precioInicial = condicionesCredito.precioTerreno

  const calcularProyeccion = (años) => {
    const valorProyectado = precioInicial * Math.pow(1 + tasaPlusvalia, años)
    const gananciaPorPlusvalia = valorProyectado - precioInicial
    return { valorProyectado, gananciaPorPlusvalia }
  }

  // Generar datos para la gráfica
  const data = [
    {
      año: 'Año 0',
      years: 0,
      valorTerreno: precioInicial,
      totalPagado: condicionesCredito.valorEnganche,
      ganancia: 0
    },
    {
      año: 'Año 1',
      years: 1,
      valorTerreno: calcularProyeccion(1).valorProyectado,
      totalPagado: calculoFinanciero.totalPagado * 0.33, // Aproximado para 3 años
      ganancia: calcularProyeccion(1).gananciaPorPlusvalia
    },
    {
      año: 'Año 3',
      years: 3,
      valorTerreno: calcularProyeccion(3).valorProyectado,
      totalPagado: calculoFinanciero.totalPagado,
      ganancia: calcularProyeccion(3).gananciaPorPlusvalia
    },
    {
      año: 'Año 5',
      years: 5,
      valorTerreno: calcularProyeccion(5).valorProyectado,
      totalPagado: calculoFinanciero.totalPagado,
      ganancia: calcularProyeccion(5).gananciaPorPlusvalia
    },
    {
      año: 'Año 10',
      years: 10,
      valorTerreno: calcularProyeccion(10).valorProyectado,
      totalPagado: calculoFinanciero.totalPagado,
      ganancia: calcularProyeccion(10).gananciaPorPlusvalia
    }
  ]

  const proyeccion3años = calcularProyeccion(3)

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload
      return (
        <div className="card-glass-strong p-4 border border-teseo-500/30">
          <p className="text-white font-semibold mb-2">{data.año}</p>
          <div className="space-y-1">
            <p className="text-sm">
              <span className="text-success-400">● Valor Terreno:</span>{' '}
              <span className="text-white font-semibold">{formatCurrency(data.valorTerreno)}</span>
            </p>
            <p className="text-sm">
              <span className="text-red-400">● Total Pagado:</span>{' '}
              <span className="text-white font-semibold">{formatCurrency(data.totalPagado)}</span>
            </p>
            <p className="text-sm">
              <span className="text-teseo-400">● Ganancia:</span>{' '}
              <span className="text-white font-semibold">{formatCurrency(data.ganancia)}</span>
            </p>
          </div>
        </div>
      )
    }
    return null
  }

  const CustomYAxisTick = ({ x, y, payload }) => {
    return (
      <g transform={`translate(${x},${y})`}>
        <text
          x={0}
          y={0}
          dy={4}
          textAnchor="end"
          fill="oklch(0.66 0 0)"
          fontSize={11}
        >
          ${(payload.value / 1000000).toFixed(1)}M
        </text>
      </g>
    )
  }

  return (
    <motion.div
      className="dashboard-panel-glass"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
    >
      <h3 className="text-xl font-bold text-white mb-4">Proyección de ROI y Plusvalía</h3>
      <p className="text-sm text-industrial-300 mb-6">
        Evolución del valor del terreno vs total pagado (12.8% anual)
      </p>

      <ResponsiveContainer width="100%" height={350}>
        <AreaChart data={data} margin={{ top: 10, right: 10, left: 10, bottom: 5 }}>
          <defs>
            <linearGradient id="colorValor" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="oklch(0.62 0.20 145)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="oklch(0.62 0.20 145)" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorPagado" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="oklch(0.65 0.22 20)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="oklch(0.65 0.22 20)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.37 0 0)" />
          <XAxis
            dataKey="año"
            tick={{ fill: 'oklch(0.85 0 0)', fontSize: 12 }}
            stroke="oklch(0.37 0 0)"
          />
          <YAxis
            tick={<CustomYAxisTick />}
            stroke="oklch(0.37 0 0)"
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            wrapperStyle={{ paddingTop: '10px' }}
            iconType="line"
            formatter={(value) => (
              <span className="text-sm text-industrial-200">{value}</span>
            )}
          />
          <Area
            type="monotone"
            dataKey="totalPagado"
            stroke="oklch(0.65 0.22 20)"
            strokeWidth={2}
            fill="url(#colorPagado)"
            name="Total Pagado"
            animationBegin={0}
            animationDuration={1000}
          />
          <Area
            type="monotone"
            dataKey="valorTerreno"
            stroke="oklch(0.62 0.20 145)"
            strokeWidth={3}
            fill="url(#colorValor)"
            name="Valor del Terreno"
            animationBegin={200}
            animationDuration={1000}
          />
        </AreaChart>
      </ResponsiveContainer>

      {/* Estadísticas Adicionales */}
      <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-industrial-600">
        <div className="text-center">
          <p className="text-xs text-industrial-400 mb-1">ROI a 3 años</p>
          <p className="text-lg font-bold text-success-400">
            {((proyeccion3años.gananciaPorPlusvalia / calculoFinanciero.totalPagado) * 100).toFixed(1)}%
          </p>
        </div>
        <div className="text-center">
          <p className="text-xs text-industrial-400 mb-1">Ganancia Proyectada</p>
          <p className="text-lg font-bold text-teseo-400">
            {formatCurrency(proyeccion3años.gananciaPorPlusvalia)}
          </p>
        </div>
        <div className="text-center">
          <p className="text-xs text-industrial-400 mb-1">Valor Final</p>
          <p className="text-lg font-bold text-tech-400">
            {formatCurrency(proyeccion3años.valorProyectado)}
          </p>
        </div>
      </div>
    </motion.div>
  )
}
