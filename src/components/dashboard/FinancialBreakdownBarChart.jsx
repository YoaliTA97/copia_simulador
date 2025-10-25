import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import { motion } from 'framer-motion'

export default function FinancialBreakdownBarChart({ condicionesCredito, calculoFinanciero }) {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  const data = [
    {
      name: 'Precio',
      value: condicionesCredito.precioTerreno,
      color: 'oklch(0.55 0.18 250)' // tech-500
    },
    {
      name: 'Enganche',
      value: condicionesCredito.valorEnganche,
      color: 'oklch(0.62 0.20 145)' // success-500
    },
    {
      name: 'Préstamo',
      value: condicionesCredito.montoPrestamo,
      color: 'oklch(0.61 0.24 290)' // teseo-500
    },
    {
      name: 'Intereses',
      value: calculoFinanciero.totalIntereses,
      color: 'oklch(0.67 0.18 80)' // warning-500
    },
    {
      name: 'Total',
      value: calculoFinanciero.totalPagado,
      color: 'oklch(0.65 0.22 20)' // red-ish
    }
  ]

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="card-industrial p-3 border border-teseo-500/30">
          <p className="text-white font-semibold">{payload[0].payload.name}</p>
          <p className="text-teseo-400 text-lg font-bold">
            {formatCurrency(payload[0].value)}
          </p>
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
          ${(payload.value / 1000).toFixed(0)}K
        </text>
      </g>
    )
  }

  return (
    <motion.div
      className="dashboard-panel"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
    >
      <h3 className="text-xl font-bold text-white mb-4">Desglose Financiero</h3>
      <p className="text-sm text-industrial-300 mb-6">
        Comparación de montos en cada etapa del crédito
      </p>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data} margin={{ top: 10, right: 10, left: 10, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.37 0 0)" />
          <XAxis
            dataKey="name"
            tick={{ fill: 'oklch(0.85 0 0)', fontSize: 12 }}
            stroke="oklch(0.37 0 0)"
          />
          <YAxis
            tick={<CustomYAxisTick />}
            stroke="oklch(0.37 0 0)"
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'oklch(0.37 0 0 / 0.2)' }} />
          <Bar
            dataKey="value"
            radius={[8, 8, 0, 0]}
            animationBegin={0}
            animationDuration={1000}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      <div className="grid grid-cols-5 gap-2 mt-4">
        {data.map((item, index) => (
          <div key={index} className="text-center">
            <div
              className="w-3 h-3 rounded-full mx-auto mb-1"
              style={{ backgroundColor: item.color }}
            />
            <p className="text-xs text-industrial-400">{item.name}</p>
          </div>
        ))}
      </div>
    </motion.div>
  )
}
