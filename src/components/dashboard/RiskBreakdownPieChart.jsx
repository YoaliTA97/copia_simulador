import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts'
import { motion } from 'framer-motion'

export default function RiskBreakdownPieChart({ desglosePuntaje }) {
  // Convertir el desglose a formato para Recharts
  const data = Object.entries(desglosePuntaje).map(([key, value]) => ({
    name: formatFactorName(key),
    value: value,
    percentage: value
  }))

  // Colores según el valor
  const getColor = (value) => {
    if (value === 0) return 'oklch(0.62 0.20 145)' // success-500
    if (value <= 5) return 'oklch(0.55 0.18 250)' // tech-500
    if (value <= 10) return 'oklch(0.67 0.18 80)' // warning-500
    if (value <= 15) return 'oklch(0.75 0.15 25)' // orange
    return 'oklch(0.65 0.22 20)' // red
  }

  const COLORS = data.map(item => getColor(item.value))

  function formatFactorName(key) {
    const names = {
      edad: 'Edad',
      rangoIngresos: 'Ingresos',
      tipoIngreso: 'Tipo Ingreso',
      plazo: 'Plazo',
      enganche: 'Enganche',
      zona: 'Zona',
      tipoCredito: 'Tipo Crédito',
      codigoPostal: 'Código Postal'
    }
    return names[key] || key
  }

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="card-industrial p-3 border border-teseo-500/30">
          <p className="text-white font-semibold">{payload[0].name}</p>
          <p className="text-teseo-400 text-sm">{payload[0].value} puntos</p>
        </div>
      )
    }
    return null
  }

  const CustomLegend = ({ payload }) => {
    return (
      <div className="grid grid-cols-2 gap-2 mt-4">
        {payload.map((entry, index) => (
          <div key={`legend-${index}`} className="flex items-center space-x-2">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: entry.color }}
            />
            <span className="text-xs text-industrial-300">
              {entry.value}: <span className="text-white font-semibold">{data[index].value}</span>
            </span>
          </div>
        ))}
      </div>
    )
  }

  return (
    <motion.div
      className="dashboard-panel"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      <h3 className="text-xl font-bold text-white mb-4">Desglose de Riesgo</h3>
      <p className="text-sm text-industrial-300 mb-6">
        Distribución del puntaje por factor de evaluación
      </p>

      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, percentage }) => `${percentage}pts`}
            outerRadius={100}
            fill="#8884d8"
            dataKey="value"
            animationBegin={0}
            animationDuration={800}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index]} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend content={<CustomLegend />} />
        </PieChart>
      </ResponsiveContainer>
    </motion.div>
  )
}
