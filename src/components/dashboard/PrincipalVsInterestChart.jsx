import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { TrendingUp } from 'lucide-react'

export default function PrincipalVsInterestChart({ resultado, formData }) {
  // Calcular datos para la gráfica
  const calculateChartData = () => {
    const { montoPrestamo } = resultado.condicionesCredito
    const { tasaInteres } = resultado.evaluacionRiesgo
    const { plazoAnios, frecuenciaPago } = formData

    let tasaPeriodica, numPagos, periodLabel

    if (frecuenciaPago === 'Mensual') {
      tasaPeriodica = tasaInteres / 12
      numPagos = plazoAnios * 12
      periodLabel = 'Mes'
    } else if (frecuenciaPago === 'Bimestral') {
      tasaPeriodica = tasaInteres / 6
      numPagos = plazoAnios * 6
      periodLabel = 'Bimestre'
    } else {
      tasaPeriodica = tasaInteres
      numPagos = plazoAnios
      periodLabel = 'Año'
    }

    const pagoMensual = resultado.calculoFinanciero.pagoPeriodicoPrincipal
    let balance = montoPrestamo
    const data = []

    let principalAcumulado = 0
    let interesAcumulado = 0

    for (let i = 1; i <= numPagos; i++) {
      const interesPago = balance * tasaPeriodica
      const principalPago = pagoMensual - interesPago
      balance = Math.max(0, balance - principalPago)

      principalAcumulado += principalPago
      interesAcumulado += interesPago

      // Agregar un punto cada cierto número de períodos para mejor visualización
      const step = frecuenciaPago === 'Mensual' ? 6 : frecuenciaPago === 'Bimestral' ? 3 : 1

      if (i % step === 0 || i === numPagos) {
        data.push({
          periodo: i,
          label: `${periodLabel} ${i}`,
          principal: Math.round(principalAcumulado),
          interes: Math.round(interesAcumulado),
          total: Math.round(principalAcumulado + interesAcumulado)
        })
      }
    }

    return data
  }

  const chartData = calculateChartData()

  const formatCurrency = (value) => {
    if (value >= 1000000) {
      return `$${(value / 1000000).toFixed(1)}M`
    } else if (value >= 1000) {
      return `$${(value / 1000).toFixed(0)}K`
    }
    return `$${value}`
  }

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const principal = payload.find(p => p.dataKey === 'principal')?.value || 0
      const interes = payload.find(p => p.dataKey === 'interes')?.value || 0
      const total = principal + interes

      return (
        <div className="bg-industrial-700 border border-teseo-500/30 rounded-lg p-4 shadow-xl">
          <p className="text-white font-semibold mb-2">{label}</p>
          <div className="space-y-1">
            <div className="flex items-center justify-between space-x-4">
              <span className="text-success-400 text-sm flex items-center">
                <span className="w-3 h-3 bg-success-500 rounded-full mr-2"></span>
                Principal:
              </span>
              <span className="text-white font-bold text-sm">
                {new Intl.NumberFormat('es-MX', {
                  style: 'currency',
                  currency: 'MXN',
                  minimumFractionDigits: 0
                }).format(principal)}
              </span>
            </div>
            <div className="flex items-center justify-between space-x-4">
              <span className="text-red-400 text-sm flex items-center">
                <span className="w-3 h-3 bg-red-500 rounded-full mr-2"></span>
                Interés:
              </span>
              <span className="text-white font-bold text-sm">
                {new Intl.NumberFormat('es-MX', {
                  style: 'currency',
                  currency: 'MXN',
                  minimumFractionDigits: 0
                }).format(interes)}
              </span>
            </div>
            <div className="pt-2 mt-2 border-t border-industrial-600">
              <div className="flex items-center justify-between space-x-4">
                <span className="text-teseo-300 text-sm font-semibold">Total:</span>
                <span className="text-teseo-400 font-bold">
                  {new Intl.NumberFormat('es-MX', {
                    style: 'currency',
                    currency: 'MXN',
                    minimumFractionDigits: 0
                  }).format(total)}
                </span>
              </div>
            </div>
          </div>
        </div>
      )
    }
    return null
  }

  // Calcular porcentajes finales
  const finalData = chartData[chartData.length - 1]
  const principalPercentage = ((finalData.principal / finalData.total) * 100).toFixed(1)
  const interestPercentage = ((finalData.interes / finalData.total) * 100).toFixed(1)

  return (
    <div className="dashboard-panel">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h3 className="text-xl font-bold text-white flex items-center">
            <TrendingUp className="text-success-400 mr-2" size={24} />
            Principal vs Intereses
          </h3>
          <p className="text-sm text-industrial-400 mt-1">
            Distribución acumulada de pagos en el tiempo
          </p>
        </div>

        {/* Stats */}
        <div className="flex space-x-4">
          <div className="text-right">
            <p className="text-xs text-success-400">Principal</p>
            <p className="text-lg font-bold text-success-400">{principalPercentage}%</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-red-400">Intereses</p>
            <p className="text-lg font-bold text-red-400">{interestPercentage}%</p>
          </div>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={350}>
        <AreaChart
          data={chartData}
          margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
        >
          <defs>
            <linearGradient id="colorPrincipal" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="oklch(0.62 0.20 145)" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="oklch(0.62 0.20 145)" stopOpacity={0.1}/>
            </linearGradient>
            <linearGradient id="colorInteres" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#ef4444" stopOpacity={0.1}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(71, 85, 105, 0.2)" />
          <XAxis
            dataKey="label"
            stroke="rgba(203, 213, 225, 0.6)"
            style={{ fontSize: '12px' }}
            angle={-45}
            textAnchor="end"
            height={60}
          />
          <YAxis
            stroke="rgba(203, 213, 225, 0.6)"
            style={{ fontSize: '12px' }}
            tickFormatter={formatCurrency}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            wrapperStyle={{
              paddingTop: '20px',
              fontSize: '14px'
            }}
            iconType="circle"
          />
          <Area
            type="monotone"
            dataKey="principal"
            stackId="1"
            stroke="oklch(0.62 0.20 145)"
            strokeWidth={2}
            fill="url(#colorPrincipal)"
            name="Principal Pagado"
          />
          <Area
            type="monotone"
            dataKey="interes"
            stackId="1"
            stroke="#ef4444"
            strokeWidth={2}
            fill="url(#colorInteres)"
            name="Intereses Pagados"
          />
        </AreaChart>
      </ResponsiveContainer>

      {/* Summary Stats */}
      <div className="mt-6 grid grid-cols-3 gap-4">
        <div className="bg-success-500/10 border border-success-500/30 rounded-lg p-3">
          <p className="text-xs text-success-400 mb-1">Total Principal</p>
          <p className="text-lg font-bold text-success-400">
            {new Intl.NumberFormat('es-MX', {
              style: 'currency',
              currency: 'MXN',
              minimumFractionDigits: 0
            }).format(finalData.principal)}
          </p>
        </div>
        <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-3">
          <p className="text-xs text-red-400 mb-1">Total Intereses</p>
          <p className="text-lg font-bold text-red-400">
            {new Intl.NumberFormat('es-MX', {
              style: 'currency',
              currency: 'MXN',
              minimumFractionDigits: 0
            }).format(finalData.interes)}
          </p>
        </div>
        <div className="bg-teseo-500/10 border border-teseo-500/30 rounded-lg p-3">
          <p className="text-xs text-teseo-400 mb-1">Total Pagado</p>
          <p className="text-lg font-bold text-teseo-400">
            {new Intl.NumberFormat('es-MX', {
              style: 'currency',
              currency: 'MXN',
              minimumFractionDigits: 0
            }).format(finalData.total)}
          </p>
        </div>
      </div>
    </div>
  )
}
