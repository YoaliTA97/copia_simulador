/**
 * Badge para mostrar el status de una simulación
 * Similar al sistema de CAYCO/Miracle
 */

import { motion } from 'framer-motion'

const statusConfig = {
  borrador: {
    label: 'Borrador',
    color: 'bg-gray-500/20 text-gray-400 border-gray-500/30',
    icon: '📝'
  },
  enviada: {
    label: 'Enviada',
    color: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    icon: '📧'
  },
  aprobada: {
    label: 'Aprobada',
    color: 'bg-success-500/20 text-success-400 border-success-500/30',
    icon: '✅'
  },
  rechazada: {
    label: 'Rechazada',
    color: 'bg-red-500/20 text-red-400 border-red-500/30',
    icon: '❌'
  },
  expirada: {
    label: 'Expirada',
    color: 'bg-warning-500/20 text-warning-400 border-warning-500/30',
    icon: '⏰'
  }
}

export default function StatusBadge({ status, size = 'md' }) {
  const config = statusConfig[status] || statusConfig.borrador

  const sizeClasses = {
    sm: 'text-xs px-2 py-1',
    md: 'text-sm px-3 py-1.5',
    lg: 'text-base px-4 py-2'
  }

  return (
    <motion.span
      className={`inline-flex items-center gap-1.5 rounded-full border font-semibold ${config.color} ${sizeClasses[size]}`}
      whileHover={{ scale: 1.05 }}
    >
      <span>{config.icon}</span>
      <span>{config.label}</span>
    </motion.span>
  )
}
