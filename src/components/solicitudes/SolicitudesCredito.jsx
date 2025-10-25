/**
 * Solicitudes de Crédito - Estilo CAYCO
 * Sistema de gestión y seguimiento de solicitudes
 */

import { motion } from 'framer-motion'
import { useState } from 'react'
import { FileText, Search, Filter, Plus, Calendar, User, DollarSign, Clock, CheckCircle, XCircle, AlertCircle } from 'lucide-react'

// Datos de ejemplo de solicitudes
const SOLICITUDES_DEMO = [
  {
    id: 'SOL-2025-001',
    folio: 'SOL-2025-001',
    nombreCliente: 'Roberto García Mendoza',
    lote: 'L21 MZA15',
    montoSolicitado: 650000,
    plazo: 10,
    status: 'pendiente',
    fechaCreacion: '2025-01-10',
    ultimaActualizacion: '2025-01-10',
    asesor: 'Juan Pérez González'
  },
  {
    id: 'SOL-2025-002',
    folio: 'SOL-2025-002',
    nombreCliente: 'Ana María Torres López',
    lote: 'L15 M16',
    montoSolicitado: 650000,
    plazo: 8,
    status: 'aprobada',
    fechaCreacion: '2025-01-08',
    ultimaActualizacion: '2025-01-11',
    asesor: 'María López Hernández'
  },
  {
    id: 'SOL-2025-003',
    folio: 'SOL-2025-003',
    nombreCliente: 'Carlos Ramírez Sánchez',
    lote: 'L08 MZA15',
    montoSolicitado: 650000,
    plazo: 5,
    status: 'revision',
    fechaCreacion: '2025-01-09',
    ultimaActualizacion: '2025-01-12',
    asesor: 'Juan Pérez González'
  },
  {
    id: 'SOL-2025-004',
    folio: 'SOL-2025-004',
    nombreCliente: 'Laura Martínez Flores',
    lote: 'L11 M16',
    montoSolicitado: 650000,
    plazo: 7,
    status: 'rechazada',
    fechaCreacion: '2025-01-05',
    ultimaActualizacion: '2025-01-07',
    asesor: 'María López Hernández'
  }
]

const STATUS_CONFIG = {
  pendiente: {
    label: 'Pendiente',
    icon: Clock,
    color: 'warning',
    bg: 'bg-warning-500/10',
    border: 'border-warning-500/50',
    text: 'text-warning-400'
  },
  revision: {
    label: 'En Revisión',
    icon: AlertCircle,
    color: 'tech',
    bg: 'bg-tech-500/10',
    border: 'border-tech-500/50',
    text: 'text-tech-400'
  },
  aprobada: {
    label: 'Aprobada',
    icon: CheckCircle,
    color: 'success',
    bg: 'bg-success-500/10',
    border: 'border-success-500/50',
    text: 'text-success-400'
  },
  rechazada: {
    label: 'Rechazada',
    icon: XCircle,
    color: 'danger',
    bg: 'bg-danger-500/10',
    border: 'border-danger-500/50',
    text: 'text-danger-400'
  }
}

export default function SolicitudesCredito({ onNuevaSolicitud }) {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('todas')

  // Filtrar solicitudes
  const solicitudesFiltradas = SOLICITUDES_DEMO.filter(sol => {
    const matchSearch = sol.nombreCliente.toLowerCase().includes(searchTerm.toLowerCase()) ||
                       sol.folio.toLowerCase().includes(searchTerm.toLowerCase())
    const matchStatus = statusFilter === 'todas' || sol.status === statusFilter

    return matchSearch && matchStatus
  })

  // Calcular estadísticas
  const stats = {
    total: SOLICITUDES_DEMO.length,
    pendientes: SOLICITUDES_DEMO.filter(s => s.status === 'pendiente').length,
    revision: SOLICITUDES_DEMO.filter(s => s.status === 'revision').length,
    aprobadas: SOLICITUDES_DEMO.filter(s => s.status === 'aprobada').length,
    rechazadas: SOLICITUDES_DEMO.filter(s => s.status === 'rechazada').length
  }

  const formatMoney = (amount) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      minimumFractionDigits: 0
    }).format(amount)
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('es-MX', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    })
  }

  return (
    <div className="min-h-[calc(100vh-64px-200px)] px-4 py-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">
                Solicitudes de Crédito
              </h1>
              <p className="text-industrial-300">
                Gestiona y da seguimiento a las solicitudes de tus clientes
              </p>
            </div>

            <motion.button
              onClick={onNuevaSolicitud}
              className="btn-primary flex items-center gap-2"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Plus size={20} />
              <span>Nueva Solicitud</span>
            </motion.button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <motion.div
              className="card-glass p-4"
              whileHover={{ scale: 1.02 }}
            >
              <div className="text-2xl font-bold text-white mb-1">{stats.total}</div>
              <div className="text-sm text-industrial-400">Total</div>
            </motion.div>

            <motion.div
              className="card-glass p-4"
              whileHover={{ scale: 1.02 }}
            >
              <div className="text-2xl font-bold text-warning-400 mb-1">{stats.pendientes}</div>
              <div className="text-sm text-industrial-400">Pendientes</div>
            </motion.div>

            <motion.div
              className="card-glass p-4"
              whileHover={{ scale: 1.02 }}
            >
              <div className="text-2xl font-bold text-tech-400 mb-1">{stats.revision}</div>
              <div className="text-sm text-industrial-400">En Revisión</div>
            </motion.div>

            <motion.div
              className="card-glass p-4"
              whileHover={{ scale: 1.02 }}
            >
              <div className="text-2xl font-bold text-success-400 mb-1">{stats.aprobadas}</div>
              <div className="text-sm text-industrial-400">Aprobadas</div>
            </motion.div>

            <motion.div
              className="card-glass p-4"
              whileHover={{ scale: 1.02 }}
            >
              <div className="text-2xl font-bold text-danger-400 mb-1">{stats.rechazadas}</div>
              <div className="text-sm text-industrial-400">Rechazadas</div>
            </motion.div>
          </div>
        </motion.div>

        {/* Filtros */}
        <motion.div
          className="card-glass-strong p-6 mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="grid md:grid-cols-2 gap-4">
            {/* Búsqueda */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-industrial-400" size={20} />
              <input
                type="text"
                placeholder="Buscar por folio o nombre..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-industrial-800 border border-industrial-600 rounded-lg text-white placeholder-industrial-400 focus:outline-none focus:border-teseo-500 transition-colors"
              />
            </div>

            {/* Filtro de Status */}
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-industrial-400" size={20} />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-industrial-800 border border-industrial-600 rounded-lg text-white focus:outline-none focus:border-teseo-500 transition-colors appearance-none cursor-pointer"
              >
                <option value="todas">Todos los estados</option>
                <option value="pendiente">Pendiente</option>
                <option value="revision">En Revisión</option>
                <option value="aprobada">Aprobada</option>
                <option value="rechazada">Rechazada</option>
              </select>
            </div>
          </div>
        </motion.div>

        {/* Lista de Solicitudes */}
        <div className="space-y-4">
          {solicitudesFiltradas.length === 0 ? (
            <motion.div
              className="card-glass-strong p-12 text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <FileText className="mx-auto mb-4 text-industrial-500" size={48} />
              <h3 className="text-xl font-semibold text-white mb-2">
                No se encontraron solicitudes
              </h3>
              <p className="text-industrial-400">
                {searchTerm || statusFilter !== 'todas'
                  ? 'Intenta cambiar los filtros de búsqueda'
                  : 'Crea tu primera solicitud de crédito'}
              </p>
            </motion.div>
          ) : (
            solicitudesFiltradas.map((solicitud, index) => {
              const statusConfig = STATUS_CONFIG[solicitud.status]
              const StatusIcon = statusConfig.icon

              return (
                <motion.div
                  key={solicitud.id}
                  className="card-glass-strong p-6 hover:shadow-xl transition-all"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ y: -2 }}
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    {/* Información Principal */}
                    <div className="flex-1 space-y-3">
                      {/* Header */}
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-xl font-bold text-white">
                              {solicitud.nombreCliente}
                            </h3>
                            <span className="px-3 py-1 bg-industrial-700 text-industrial-300 text-xs font-semibold rounded-full">
                              {solicitud.folio}
                            </span>
                          </div>

                          <div className="flex flex-wrap items-center gap-4 text-sm text-industrial-400">
                            <div className="flex items-center gap-1">
                              <User size={16} />
                              <span>{solicitud.asesor}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Calendar size={16} />
                              <span>{formatDate(solicitud.fechaCreacion)}</span>
                            </div>
                          </div>
                        </div>

                        {/* Status Badge */}
                        <div className={`flex items-center gap-2 px-4 py-2 rounded-lg ${statusConfig.bg} border ${statusConfig.border}`}>
                          <StatusIcon className={statusConfig.text} size={18} />
                          <span className={`font-semibold ${statusConfig.text}`}>
                            {statusConfig.label}
                          </span>
                        </div>
                      </div>

                      {/* Detalles */}
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-3 border-t border-industrial-700">
                        <div>
                          <p className="text-xs text-industrial-500 mb-1">Lote</p>
                          <p className="text-white font-semibold">{solicitud.lote}</p>
                        </div>
                        <div>
                          <p className="text-xs text-industrial-500 mb-1">Monto Solicitado</p>
                          <p className="text-success-400 font-semibold">{formatMoney(solicitud.montoSolicitado)}</p>
                        </div>
                        <div>
                          <p className="text-xs text-industrial-500 mb-1">Plazo</p>
                          <p className="text-white font-semibold">{solicitud.plazo} años</p>
                        </div>
                      </div>
                    </div>

                    {/* Acciones */}
                    <div className="flex md:flex-col gap-2">
                      <motion.button
                        className="btn-secondary text-sm flex-1 md:flex-none"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        Ver Detalles
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              )
            })
          )}
        </div>
      </div>
    </div>
  )
}
