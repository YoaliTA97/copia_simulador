import { useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar, Download, ChevronDown, ChevronUp } from 'lucide-react'

export default function AmortizationTable({ resultado, formData }) {
  const [showAllMonths, setShowAllMonths] = useState(false)
  const [viewMode, setViewMode] = useState('all') // 'years' or 'all' - default to 'all' for monthly view

  // Calcular tabla de amortización
  const calculateAmortizationSchedule = () => {
    const { montoPrestamo } = resultado.condicionesCredito
    const { tasaInteres } = resultado.evaluacionRiesgo
    const { plazoAnios, frecuenciaPago } = formData

    let tasaPeriodica, numPagos

    if (frecuenciaPago === 'Mensual') {
      tasaPeriodica = tasaInteres / 12
      numPagos = plazoAnios * 12
    } else if (frecuenciaPago === 'Bimestral') {
      tasaPeriodica = tasaInteres / 6
      numPagos = plazoAnios * 6
    } else {
      tasaPeriodica = tasaInteres
      numPagos = plazoAnios
    }

    const pagoMensual = resultado.calculoFinanciero.pagoPeriodicoPrincipal
    let balance = montoPrestamo
    const schedule = []

    for (let i = 1; i <= numPagos; i++) {
      const interesPago = balance * tasaPeriodica
      const principalPago = pagoMensual - interesPago
      balance = Math.max(0, balance - principalPago)

      schedule.push({
        periodo: i,
        pago: pagoMensual,
        principal: principalPago,
        interes: interesPago,
        balance: balance
      })
    }

    return schedule
  }

  const schedule = calculateAmortizationSchedule()

  // Filtrar por años si está en modo años
  const getDisplayedSchedule = () => {
    if (viewMode === 'all') {
      return schedule
    }

    // Mostrar solo el último pago de cada año
    const yearlySchedule = []
    const periodsPerYear = formData.frecuenciaPago === 'Mensual' ? 12 :
                           formData.frecuenciaPago === 'Bimestral' ? 6 : 1

    for (let year = 1; year <= formData.plazoAnios; year++) {
      const periodo = year * periodsPerYear
      if (periodo <= schedule.length) {
        yearlySchedule.push({
          ...schedule[periodo - 1],
          periodo: periodo,
          esAnual: true,
          año: year
        })
      }
    }

    return yearlySchedule
  }

  const displayedSchedule = getDisplayedSchedule()

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  const getPeriodLabel = (periodo, esAnual = false, año = null) => {
    if (esAnual) {
      return `Año ${año}`
    }

    if (formData.frecuenciaPago === 'Mensual') {
      return `Mes ${periodo}`
    } else if (formData.frecuenciaPago === 'Bimestral') {
      return `Bimestre ${periodo}`
    } else {
      return `Año ${periodo}`
    }
  }

  const exportToCSV = () => {
    const headers = ['#', 'Periodo', 'Pago', 'Principal', 'Interés', 'Balance']
    const rows = schedule.map(row => [
      row.periodo,
      getPeriodLabel(row.periodo),
      row.pago.toFixed(2),
      row.principal.toFixed(2),
      row.interes.toFixed(2),
      row.balance.toFixed(2)
    ])

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.join(','))
    ].join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'amortizacion.csv'
    a.click()
  }

  // Calcular totales
  const totalPrincipal = schedule.reduce((sum, row) => sum + row.principal, 0)
  const totalInteres = schedule.reduce((sum, row) => sum + row.interes, 0)

  return (
    <div className="dashboard-panel">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-bold text-white flex items-center">
          <Calendar className="text-teseo-400 mr-2" size={24} />
          Tabla de Amortización
        </h3>

        <div className="flex items-center space-x-2">
          {/* Toggle View Mode */}
          <button
            onClick={() => setViewMode(viewMode === 'years' ? 'all' : 'years')}
            className="btn-secondary text-xs px-3 py-2"
          >
            {viewMode === 'years' ? '📅 Ver Todos' : '📊 Ver Resumen'}
          </button>

          {/* Export CSV */}
          <button
            onClick={exportToCSV}
            className="btn-secondary text-xs px-3 py-2"
          >
            <Download size={14} className="inline mr-1" />
            Exportar
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-industrial-800/50 p-3 rounded-lg border border-industrial-600">
          <p className="text-xs text-industrial-400">Total Principal</p>
          <p className="text-lg font-bold text-success-400">{formatCurrency(totalPrincipal)}</p>
        </div>
        <div className="bg-industrial-800/50 p-3 rounded-lg border border-industrial-600">
          <p className="text-xs text-industrial-400">Total Intereses</p>
          <p className="text-lg font-bold text-red-400">{formatCurrency(totalInteres)}</p>
        </div>
        <div className="bg-industrial-800/50 p-3 rounded-lg border border-industrial-600">
          <p className="text-xs text-industrial-400">Total Pagos</p>
          <p className="text-lg font-bold text-white">{schedule.length}</p>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <div className="max-h-[500px] overflow-y-auto custom-scrollbar">
          <table className="w-full">
            <thead className="sticky top-0 bg-industrial-700 z-10">
              <tr className="border-b border-industrial-600">
                <th className="text-left text-xs font-semibold text-industrial-300 py-3 px-4">#</th>
                <th className="text-left text-xs font-semibold text-industrial-300 py-3 px-4">Periodo</th>
                <th className="text-right text-xs font-semibold text-industrial-300 py-3 px-4">Pago</th>
                <th className="text-right text-xs font-semibold text-industrial-300 py-3 px-4">Principal</th>
                <th className="text-right text-xs font-semibold text-industrial-300 py-3 px-4">Interés</th>
                <th className="text-right text-xs font-semibold text-industrial-300 py-3 px-4">Balance</th>
              </tr>
            </thead>
            <tbody>
              {displayedSchedule.map((row, index) => (
                <motion.tr
                  key={row.periodo}
                  className={`border-b border-industrial-600/50 hover:bg-industrial-600/30 transition-colors ${
                    row.esAnual ? 'bg-teseo-500/10' : ''
                  }`}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.02 }}
                >
                  <td className="text-sm text-industrial-400 py-3 px-4 font-mono">
                    {row.periodo}
                  </td>
                  <td className="text-sm text-white py-3 px-4 font-medium">
                    {getPeriodLabel(row.periodo, row.esAnual, row.año)}
                  </td>
                  <td className="text-sm text-industrial-200 py-3 px-4 text-right">
                    {formatCurrency(row.pago)}
                  </td>
                  <td className="text-sm text-success-400 py-3 px-4 text-right font-semibold">
                    {formatCurrency(row.principal)}
                  </td>
                  <td className="text-sm text-red-400 py-3 px-4 text-right font-semibold">
                    {formatCurrency(row.interes)}
                  </td>
                  <td className="text-sm text-tech-400 py-3 px-4 text-right font-bold">
                    {formatCurrency(row.balance)}
                  </td>
                </motion.tr>
              ))}
            </tbody>
            <tfoot className="sticky bottom-0 bg-industrial-700 border-t-2 border-teseo-500">
              <tr>
                <td className="text-sm text-white py-3 px-4 font-bold" colSpan="2">TOTALES</td>
                <td className="text-sm text-white py-3 px-4 text-right font-bold">
                  {formatCurrency(schedule.reduce((sum, row) => sum + row.pago, 0))}
                </td>
                <td className="text-sm text-success-400 py-3 px-4 text-right font-bold">
                  {formatCurrency(totalPrincipal)}
                </td>
                <td className="text-sm text-red-400 py-3 px-4 text-right font-bold">
                  {formatCurrency(totalInteres)}
                </td>
                <td className="text-sm text-tech-400 py-3 px-4 text-right font-bold">$0</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      {/* Info */}
      <div className="mt-4 p-3 bg-teseo-500/10 border border-teseo-500/20 rounded-lg">
        <p className="text-xs text-teseo-300">
          <strong>💡 Tip:</strong> {viewMode === 'years'
            ? 'Mostrando resumen anual. Click en "Ver Todos" para ver cada pago.'
            : 'Mostrando todos los pagos. Click en "Ver Resumen" para vista anual.'}
        </p>
      </div>
    </div>
  )
}
