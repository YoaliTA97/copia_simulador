/**
 * Card de Simulación Individual
 * Similar a CotizacionCaycoCard
 */

import { motion } from 'framer-motion'
import { Eye, Copy, FileText, Trash2, RefreshCw, Calendar, User, Home, DollarSign, TrendingUp, MapPin } from 'lucide-react'
import { useState } from 'react'
import StatusBadge from './StatusBadge'
import { useSimulacionesStore } from '../../store/simulacionesStore'
import { diasRestantes } from '../../lib/generarFolio'

export default function SimulacionCard({ simulacion, onDuplicar, onVerDocumento, onEliminar }) {
  const [showStatusMenu, setShowStatusMenu] = useState(false)
  const { cambiarStatus } = useSimulacionesStore()

  const statusOptions = [
    { value: 'borrador', label: 'Borrador' },
    { value: 'enviada', label: 'Enviada' },
    { value: 'aprobada', label: 'Aprobada' },
    { value: 'rechazada', label: 'Rechazada' },
  ]

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  const formatDate = (fecha) => {
    return new Date(fecha).toLocaleDateString('es-MX', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    })
  }

  const diasVigencia = diasRestantes(simulacion.fechaVigencia)
  const estaProximaAExpirar = diasVigencia > 0 && diasVigencia <= 7

  return (
    <motion.div
      className="card-glass p-6 hover:shadow-2xl transition-all duration-300"
      whileHover={{ scale: 1.01 }}
    >
      {/* Header con Folio y Status */}
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h3 className="text-xl font-bold text-white mb-2">
            {simulacion.folioSimulacion}
          </h3>
          <div className="flex items-center gap-2">
            <StatusBadge status={simulacion.status} size="sm" />
            {simulacion.status !== 'expirada' && (
              <div className="relative">
                <motion.button
                  onClick={() => setShowStatusMenu(!showStatusMenu)}
                  className="p-1 hover:bg-industrial-700 rounded transition-colors"
                  whileHover={{ scale: 1.1 }}
                >
                  <RefreshCw size={14} className="text-industrial-400" />
                </motion.button>

                {showStatusMenu && (
                  <div className="absolute left-0 top-full mt-1 w-40 bg-industrial-800 border border-industrial-600 rounded-lg shadow-xl z-20">
                    {statusOptions.map((option) => (
                      <button
                        key={option.value}
                        onClick={() => {
                          cambiarStatus(simulacion.id, option.value)
                          setShowStatusMenu(false)
                        }}
                        className="w-full text-left px-3 py-2 text-sm text-industrial-200 hover:bg-industrial-700 hover:text-white transition-colors"
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="text-right">
          <div className="text-2xl font-bold text-teseo-400">
            {formatCurrency(simulacion.resultado.totalAPagar)}
          </div>
          <div className="text-xs text-industrial-400">Total a Pagar</div>
        </div>
      </div>

      {/* Información del Cliente */}
      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2 text-sm">
          <User className="text-teseo-400" size={16} />
          <span className="text-white font-semibold">
            {simulacion.cliente.nombre || 'Sin nombre'}
          </span>
        </div>
        {simulacion.terreno.loteSeleccionado && (
          <div className="flex items-center gap-2 text-sm">
            <MapPin className="text-success-400" size={16} />
            <span className="text-industrial-300">
              {simulacion.terreno.loteSeleccionado} • {simulacion.terreno.area}m² • {simulacion.terreno.zona}
            </span>
          </div>
        )}
        {!simulacion.terreno.loteSeleccionado && (
          <div className="flex items-center gap-2 text-sm">
            <Home className="text-success-400" size={16} />
            <span className="text-industrial-300">
              {formatCurrency(simulacion.terreno.precio)} • {simulacion.terreno.area}m² • {simulacion.terreno.zona}
            </span>
          </div>
        )}
      </div>

      {/* Métricas Clave */}
      <div className="grid grid-cols-2 gap-3 mb-4 p-3 bg-industrial-800/50 rounded-lg">
        <div>
          <div className="flex items-center gap-1 text-xs text-industrial-400 mb-1">
            <DollarSign size={12} />
            <span>Pago {simulacion.credito.frecuenciaPago}</span>
          </div>
          <div className="text-sm font-bold text-warning-400">
            {formatCurrency(simulacion.resultado.pagoMensual)}
          </div>
        </div>
        <div>
          <div className="flex items-center gap-1 text-xs text-industrial-400 mb-1">
            <TrendingUp size={12} />
            <span>Nivel de Riesgo</span>
          </div>
          <div className="text-sm font-bold text-white">
            {simulacion.resultado.nivelRiesgo}
          </div>
        </div>
      </div>

      {/* Fecha y Vigencia */}
      <div className="flex items-center justify-between text-xs mb-4">
        <div className="flex items-center gap-1 text-industrial-400">
          <Calendar size={14} />
          <span>{formatDate(simulacion.fecha)}</span>
        </div>
        {simulacion.status !== 'aprobada' && simulacion.status !== 'rechazada' && (
          <div className={`${estaProximaAExpirar ? 'text-warning-400' : 'text-industrial-400'}`}>
            {diasVigencia > 0 ? (
              <span>Vence en {diasVigencia} días</span>
            ) : (
              <span className="text-red-400">Expirada</span>
            )}
          </div>
        )}
      </div>

      {/* Botones de Acción */}
      <div className="flex gap-2">
        {onVerDocumento && (
          <motion.button
            onClick={() => onVerDocumento(simulacion.id)}
            className="flex-1 btn-primary py-2 text-sm flex items-center justify-center gap-2"
            whileHover={{ scale: 1.02 }}
          >
            <FileText size={16} />
            Ver Documento
          </motion.button>
        )}

        <motion.button
          onClick={() => onDuplicar(simulacion.id)}
          className="flex-1 btn-secondary py-2 text-sm flex items-center justify-center gap-2"
          whileHover={{ scale: 1.02 }}
        >
          <Copy size={16} />
          Duplicar
        </motion.button>

        {onEliminar && (
          <motion.button
            onClick={() => onEliminar(simulacion.id)}
            className="btn-secondary py-2 px-3 text-sm"
            whileHover={{ scale: 1.02 }}
          >
            <Trash2 size={16} />
          </motion.button>
        )}
      </div>
    </motion.div>
  )
}
