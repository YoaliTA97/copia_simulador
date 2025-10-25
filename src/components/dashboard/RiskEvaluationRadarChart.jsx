import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Legend, Tooltip } from 'recharts'
import { motion } from 'framer-motion'

export default function RiskEvaluationRadarChart({ desglosePuntaje }) {
  // Convertir el desglose a formato radar (invertir valores para que bajo riesgo = mejor)
  const maxScores = {
    edad: 16,
    rangoIngresos: 20,
    tipoIngreso: 12,
    plazo: 10,
    enganche: 12,
    zona: 2
  }

  const data = [
    {
      factor: 'Edad',
      tuPerfil: Math.max(0, 100 - ((desglosePuntaje.edad / maxScores.edad) * 100)),
      perfilIdeal: 100
    },
    {
      factor: 'Ingresos',
      tuPerfil: Math.max(0, 100 - ((desglosePuntaje.rangoIngresos / maxScores.rangoIngresos) * 100)),
      perfilIdeal: 100
    },
    {
      factor: 'Comprobación',
      tuPerfil: Math.max(0, 100 - ((desglosePuntaje.tipoIngreso / maxScores.tipoIngreso) * 100)),
      perfilIdeal: 100
    },
    {
      factor: 'Plazo',
      tuPerfil: Math.max(0, 100 - ((desglosePuntaje.plazo / maxScores.plazo) * 100)),
      perfilIdeal: 100
    },
    {
      factor: 'Enganche',
      tuPerfil: Math.max(0, 100 - ((desglosePuntaje.enganche / maxScores.enganche) * 100)),
      perfilIdeal: 100
    },
    {
      factor: 'Ubicación',
      tuPerfil: Math.max(0, 100 - ((desglosePuntaje.zona / maxScores.zona) * 100)),
      perfilIdeal: 100
    }
  ]

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="card-industrial p-3 border border-teseo-500/30">
          <p className="text-white font-semibold mb-2">{payload[0].payload.factor}</p>
          {payload.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: {entry.value.toFixed(0)}%
            </p>
          ))}
        </div>
      )
    }
    return null
  }

  return (
    <motion.div
      className="dashboard-panel"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
    >
      <h3 className="text-xl font-bold text-white mb-4">Evaluación del Perfil</h3>
      <p className="text-sm text-industrial-300 mb-6">
        Comparación de tu perfil vs. el perfil ideal (más cerca del borde = mejor)
      </p>

      <ResponsiveContainer width="100%" height={350}>
        <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
          <PolarGrid stroke="oklch(0.37 0 0)" />
          <PolarAngleAxis
            dataKey="factor"
            tick={{ fill: 'oklch(0.85 0 0)', fontSize: 12 }}
          />
          <PolarRadiusAxis
            angle={90}
            domain={[0, 100]}
            tick={{ fill: 'oklch(0.66 0 0)', fontSize: 10 }}
          />
          <Radar
            name="Perfil Ideal"
            dataKey="perfilIdeal"
            stroke="oklch(0.62 0.20 145)"
            fill="oklch(0.62 0.20 145)"
            fillOpacity={0.1}
            strokeWidth={2}
          />
          <Radar
            name="Tu Perfil"
            dataKey="tuPerfil"
            stroke="oklch(0.61 0.24 290)"
            fill="oklch(0.61 0.24 290)"
            fillOpacity={0.3}
            strokeWidth={2}
            animationBegin={200}
            animationDuration={800}
          />
          <Legend
            wrapperStyle={{ paddingTop: '20px' }}
            iconType="circle"
            formatter={(value) => (
              <span className="text-sm text-industrial-200">{value}</span>
            )}
          />
          <Tooltip content={<CustomTooltip />} />
        </RadarChart>
      </ResponsiveContainer>

      <div className="mt-4 text-xs text-industrial-400 text-center">
        Valores más cercanos a 100% indican menor riesgo
      </div>
    </motion.div>
  )
}
