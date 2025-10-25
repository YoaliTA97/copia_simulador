import { motion } from 'framer-motion'

export default function EstimatedPreview({ estimation }) {
  if (!estimation) return null

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  return (
    <motion.div
      className="card-industrial p-6"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      <h3 className="text-white font-semibold mb-4">Pago Estimado</h3>

      <div className="text-center">
        {/* ========== VALOR CON GLOW PULSANTE ========== */}
        <motion.div
          className="text-3xl font-bold text-teseo-400 mb-2"
          animate={{
            scale: [1, 1.05, 1],
            textShadow: [
              '0 0 0px rgba(139, 92, 246, 0)',
              '0 0 20px rgba(139, 92, 246, 0.5)',
              '0 0 0px rgba(139, 92, 246, 0)'
            ]
          }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          {formatCurrency(estimation.payment)}
        </motion.div>

        {/* ========== FRECUENCIA ========== */}
        <div className="text-sm text-industrial-300">
          Pago {estimation.frequency}
        </div>

        {/* ========== INDICADOR "CALCULANDO..." ========== */}
        <div className="text-xs text-success-400 mt-2 flex items-center justify-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="mr-1"
          >
            ⚡
          </motion.div>
          Calculando en tiempo real...
        </div>
      </div>
    </motion.div>
  )
}
