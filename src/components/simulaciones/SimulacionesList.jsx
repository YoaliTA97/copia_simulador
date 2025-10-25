/**
 * Lista de Simulaciones con Filtros
 * Similar a CotizacionesCaycoList
 */

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { Search, Plus, Grid3x3, List, SlidersHorizontal, FileText, TrendingUp } from 'lucide-react'
import { useSimulacionesStore } from '../../store/simulacionesStore'
import SimulacionCard from './SimulacionCard'
import StatusBadge from './StatusBadge'
import SimulacionDocumento from './SimulacionDocumento'

export default function SimulacionesList({ onNuevaSimulacion }) {
  const {
    simulaciones,
    duplicar,
    eliminar,
    marcarExpiradas,
    obtenerEstadisticas,
    obtenerEstadisticasPorPeriodo,
    obtenerTodasOrdenadas,
  } = useSimulacionesStore()

  const [query, setQuery] = useState('')
  const [statusFiltro, setStatusFiltro] = useState([])
  const [vistaGrid, setVistaGrid] = useState(true)
  const [mostrarFiltros, setMostrarFiltros] = useState(false)
  const [ordenamiento, setOrdenamiento] = useState('fecha-desc')
  const [fechaInicio, setFechaInicio] = useState('')
  const [fechaFin, setFechaFin] = useState('')
  const [periodoActivo, setPeriodoActivo] = useState('todos')
  const [simulacionSeleccionada, setSimulacionSeleccionada] = useState(null)

  useEffect(() => {
    marcarExpiradas()
  }, [marcarExpiradas])

  // Si hay una simulación seleccionada, mostrar el documento
  if (simulacionSeleccionada) {
    const simulacion = simulaciones.find((s) => s.id === simulacionSeleccionada)
    if (simulacion) {
      return (
        <SimulacionDocumento
          simulacion={simulacion}
          onBack={() => setSimulacionSeleccionada(null)}
        />
      )
    }
  }

  const stats = periodoActivo === 'todos' ? obtenerEstadisticas() :
    periodoActivo === '30dias' ? obtenerEstadisticasPorPeriodo(30) :
    obtenerEstadisticasPorPeriodo(7)

  const stats30dias = obtenerEstadisticasPorPeriodo(30)
  const stats7dias = obtenerEstadisticasPorPeriodo(7)

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  const calcularPorcentaje = (valor, total) => {
    return total > 0 ? ((valor / total) * 100).toFixed(1) : '0.0'
  }

  const simulacionesFiltradas = () => {
    let resultado = obtenerTodasOrdenadas(ordenamiento)

    if (query) {
      const queryLower = query.toLowerCase()
      resultado = resultado.filter(
        (s) =>
          s.folioSimulacion.toLowerCase().includes(queryLower) ||
          s.cliente.nombre.toLowerCase().includes(queryLower) ||
          (s.terreno.loteSeleccionado && s.terreno.loteSeleccionado.toLowerCase().includes(queryLower))
      )
    }

    if (statusFiltro.length > 0) {
      resultado = resultado.filter((s) => statusFiltro.includes(s.status))
    }

    if (fechaInicio) {
      const inicio = new Date(fechaInicio)
      resultado = resultado.filter((s) => new Date(s.fecha) >= inicio)
    }

    if (fechaFin) {
      const fin = new Date(fechaFin)
      fin.setHours(23, 59, 59, 999)
      resultado = resultado.filter((s) => new Date(s.fecha) <= fin)
    }

    return resultado
  }

  const simulacionesMostrar = simulacionesFiltradas()

  const handleVerDocumento = (id) => {
    setSimulacionSeleccionada(id)
  }

  const handleDuplicar = (id) => {
    const duplicada = duplicar(id)
    if (duplicada) {
      alert(`✅ Simulación duplicada: ${duplicada.folioSimulacion}`)
    }
  }

  const handleEliminar = (id) => {
    if (confirm('¿Estás seguro de eliminar esta simulación? Esta acción no se puede deshacer.')) {
      eliminar(id)
      alert('🗑️ Simulación eliminada')
    }
  }

  const toggleStatusFiltro = (status) => {
    setStatusFiltro((prev) =>
      prev.includes(status)
        ? prev.filter((s) => s !== status)
        : [...prev, status]
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-industrial-900 via-industrial-800 to-industrial-900 industrial-grid py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2">
                📊 Historial de <span className="glow-text">Simulaciones</span>
              </h1>
              <p className="text-industrial-300">Gestión y seguimiento de tus simulaciones de crédito</p>
            </div>

            <motion.button
              onClick={onNuevaSimulacion}
              className="btn-primary flex items-center gap-2"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Plus size={20} />
              Nueva Simulación
            </motion.button>
          </div>

          {/* Pestañas de Periodo */}
          <div className="flex gap-2 mb-4">
            <motion.button
              onClick={() => setPeriodoActivo('todos')}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                periodoActivo === 'todos' ? 'bg-teseo-600 text-white' : 'bg-industrial-800 text-industrial-300'
              }`}
              whileHover={{ scale: 1.02 }}
            >
              📊 Todas
            </motion.button>
            <motion.button
              onClick={() => setPeriodoActivo('30dias')}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                periodoActivo === '30dias' ? 'bg-teseo-600 text-white' : 'bg-industrial-800 text-industrial-300'
              }`}
              whileHover={{ scale: 1.02 }}
            >
              📅 Últimos 30 días
            </motion.button>
            <motion.button
              onClick={() => setPeriodoActivo('7dias')}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                periodoActivo === '7dias' ? 'bg-teseo-600 text-white' : 'bg-industrial-800 text-industrial-300'
              }`}
              whileHover={{ scale: 1.02 }}
            >
              🗓️ Últimos 7 días
            </motion.button>
          </div>

          {/* Estadísticas */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3 mb-6">
            <div className="dashboard-panel p-4">
              <div className="text-2xl font-bold text-teseo-400">{stats.total}</div>
              <div className="text-xs text-industrial-300">Total</div>
              <div className="text-xs text-teseo-500 mt-1">100%</div>
            </div>

            <div className="dashboard-panel p-4">
              <div className="text-2xl font-bold text-gray-400">{stats.borradores}</div>
              <div className="text-xs text-industrial-300">Borradores</div>
              <div className="text-xs text-gray-500 mt-1">{calcularPorcentaje(stats.borradores, stats.total)}%</div>
            </div>

            <div className="dashboard-panel p-4">
              <div className="text-2xl font-bold text-blue-400">{stats.enviadas}</div>
              <div className="text-xs text-industrial-300">Enviadas</div>
              <div className="text-xs text-blue-500 mt-1">{calcularPorcentaje(stats.enviadas, stats.total)}%</div>
            </div>

            <div className="dashboard-panel p-4">
              <div className="text-2xl font-bold text-success-400">{stats.aprobadas}</div>
              <div className="text-xs text-industrial-300">Aprobadas</div>
              <div className="text-xs text-success-500 mt-1">{calcularPorcentaje(stats.aprobadas, stats.total)}%</div>
            </div>

            <div className="dashboard-panel p-4">
              <div className="text-2xl font-bold text-danger-400">{stats.rechazadas}</div>
              <div className="text-xs text-industrial-300">Rechazadas</div>
              <div className="text-xs text-danger-500 mt-1">{calcularPorcentaje(stats.rechazadas, stats.total)}%</div>
            </div>

            <div className="dashboard-panel p-4">
              <div className="text-2xl font-bold text-warning-400">{stats.expiradas}</div>
              <div className="text-xs text-industrial-300">Expiradas</div>
              <div className="text-xs text-warning-500 mt-1">{calcularPorcentaje(stats.expiradas, stats.total)}%</div>
            </div>

            <div className="dashboard-panel p-4">
              <div className="text-lg font-bold text-teseo-400">{formatCurrency(stats.totalMonto)}</div>
              <div className="text-xs text-industrial-300">Monto Total</div>
              <div className="text-xs text-success-500 mt-1">
                <TrendingUp size={12} className="inline" /> Simulado
              </div>
            </div>
          </div>

          {/* Comparativa por Periodos */}
          {periodoActivo === 'todos' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div className="card-glass p-4">
                <h3 className="text-sm font-bold text-white mb-3">📅 Últimos 30 días</h3>
                <div className="grid grid-cols-3 gap-2">
                  <div className="text-center">
                    <div className="text-lg font-bold text-teseo-400">{stats30dias.total}</div>
                    <div className="text-xs text-industrial-400">Total</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-success-400">{stats30dias.aprobadas}</div>
                    <div className="text-xs text-industrial-400">Aprobadas</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-danger-400">{stats30dias.rechazadas}</div>
                    <div className="text-xs text-industrial-400">Rechazadas</div>
                  </div>
                </div>
                <div className="mt-2 pt-2 border-t border-industrial-700">
                  <div className="flex justify-between text-xs">
                    <span className="text-industrial-400">Monto:</span>
                    <span className="text-teseo-400 font-semibold">{formatCurrency(stats30dias.totalMonto)}</span>
                  </div>
                </div>
              </div>

              <div className="card-glass p-4">
                <h3 className="text-sm font-bold text-white mb-3">🗓️ Últimos 7 días</h3>
                <div className="grid grid-cols-3 gap-2">
                  <div className="text-center">
                    <div className="text-lg font-bold text-teseo-400">{stats7dias.total}</div>
                    <div className="text-xs text-industrial-400">Total</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-success-400">{stats7dias.aprobadas}</div>
                    <div className="text-xs text-industrial-400">Aprobadas</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-danger-400">{stats7dias.rechazadas}</div>
                    <div className="text-xs text-industrial-400">Rechazadas</div>
                  </div>
                </div>
                <div className="mt-2 pt-2 border-t border-industrial-700">
                  <div className="flex justify-between text-xs">
                    <span className="text-industrial-400">Monto:</span>
                    <span className="text-teseo-400 font-semibold">{formatCurrency(stats7dias.totalMonto)}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Búsqueda y Filtros */}
          <div className="card-glass p-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-industrial-400" size={20} />
                <input
                  type="text"
                  placeholder="Buscar por folio, cliente o lote..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-industrial-800 border border-industrial-600 rounded-lg text-white placeholder-industrial-400 focus:outline-none focus:border-teseo-500"
                />
              </div>

              <select
                value={ordenamiento}
                onChange={(e) => setOrdenamiento(e.target.value)}
                className="px-4 py-2 bg-industrial-800 border border-industrial-600 rounded-lg text-white focus:outline-none focus:border-teseo-500"
              >
                <option value="fecha-desc">Más recientes</option>
                <option value="fecha-asc">Más antiguas</option>
                <option value="monto-desc">Mayor monto</option>
                <option value="monto-asc">Menor monto</option>
              </select>

              <div className="flex gap-2">
                <button
                  onClick={() => setVistaGrid(true)}
                  className={`p-2 rounded-lg ${vistaGrid ? 'bg-teseo-600 text-white' : 'bg-industrial-800 text-industrial-400'}`}
                >
                  <Grid3x3 size={20} />
                </button>
                <button
                  onClick={() => setVistaGrid(false)}
                  className={`p-2 rounded-lg ${!vistaGrid ? 'bg-teseo-600 text-white' : 'bg-industrial-800 text-industrial-400'}`}
                >
                  <List size={20} />
                </button>
              </div>

              <button
                onClick={() => setMostrarFiltros(!mostrarFiltros)}
                className={`p-2 rounded-lg flex items-center gap-2 ${mostrarFiltros ? 'bg-teseo-600 text-white' : 'bg-industrial-800 text-industrial-400'}`}
              >
                <SlidersHorizontal size={20} />
                <span>Filtros</span>
              </button>
            </div>

            {mostrarFiltros && (
              <div className="mt-4 pt-4 border-t border-industrial-700">
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="text-sm text-industrial-300 mr-2">Estado:</span>
                  {['borrador', 'enviada', 'aprobada', 'rechazada', 'expirada'].map((status) => (
                    <button
                      key={status}
                      onClick={() => toggleStatusFiltro(status)}
                      className={`transition-all ${statusFiltro.includes(status) ? 'opacity-100' : 'opacity-50'}`}
                    >
                      <StatusBadge status={status} size="sm" />
                    </button>
                  ))}
                  {statusFiltro.length > 0 && (
                    <button
                      onClick={() => setStatusFiltro([])}
                      className="text-xs text-danger-400 hover:text-danger-300 underline ml-2"
                    >
                      Limpiar
                    </button>
                  )}
                </div>

                <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex-1">
                    <label className="text-xs text-industrial-300 block mb-1">Fecha Desde:</label>
                    <input
                      type="date"
                      value={fechaInicio}
                      onChange={(e) => setFechaInicio(e.target.value)}
                      className="w-full px-3 py-2 bg-industrial-800 border border-industrial-600 rounded-lg text-white text-sm focus:outline-none focus:border-teseo-500"
                    />
                  </div>
                  <div className="flex-1">
                    <label className="text-xs text-industrial-300 block mb-1">Fecha Hasta:</label>
                    <input
                      type="date"
                      value={fechaFin}
                      onChange={(e) => setFechaFin(e.target.value)}
                      className="w-full px-3 py-2 bg-industrial-800 border border-industrial-600 rounded-lg text-white text-sm focus:outline-none focus:border-teseo-500"
                    />
                  </div>
                  {(fechaInicio || fechaFin) && (
                    <div className="flex items-end">
                      <button
                        onClick={() => {
                          setFechaInicio('')
                          setFechaFin('')
                        }}
                        className="px-4 py-2 bg-danger-600 hover:bg-danger-700 text-white text-sm rounded-lg transition-colors"
                      >
                        Limpiar Fechas
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </motion.div>

        {/* Lista */}
        <div className={vistaGrid ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}>
          {simulacionesMostrar.length === 0 ? (
            <div className="col-span-full card-glass p-12 text-center">
              <FileText className="mx-auto mb-4 text-industrial-600" size={64} />
              <h3 className="text-xl font-semibold text-white mb-2">No se encontraron simulaciones</h3>
              <p className="text-industrial-400 mb-6">
                {query || statusFiltro.length > 0
                  ? 'Intenta ajustar los filtros de búsqueda'
                  : 'Comienza creando tu primera simulación'}
              </p>
              <button
                onClick={onNuevaSimulacion}
                className="btn-primary inline-flex items-center gap-2"
              >
                <Plus size={20} />
                Nueva Simulación
              </button>
            </div>
          ) : (
            simulacionesMostrar.map((simulacion) => (
              <SimulacionCard
                key={simulacion.id}
                simulacion={simulacion}
                onVerDocumento={handleVerDocumento}
                onDuplicar={handleDuplicar}
                onEliminar={handleEliminar}
              />
            ))
          )}
        </div>

        {simulacionesMostrar.length > 0 && (
          <div className="mt-8 text-center text-industrial-400 text-sm">
            Mostrando {simulacionesMostrar.length} de {simulaciones.length} simulaciones
          </div>
        )}
      </div>
    </div>
  )
}
