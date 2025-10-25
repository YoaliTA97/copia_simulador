import { motion } from 'framer-motion'
import { CheckCircle } from 'lucide-react'

export default function ProgressBar({ currentStep, totalSteps }) {
  const progress = Math.round(((currentStep + 1) / totalSteps) * 100)

  return (
    <div className="card-industrial p-6">
      <h3 className="text-white font-semibold mb-4 flex items-center">
        <CheckCircle className="text-success-400 mr-2" size={20} />
        Progreso
      </h3>

      <div className="space-y-3">
        {/* Porcentaje */}
        <div className="flex justify-between text-sm">
          <span className="text-industrial-300">Completado</span>
          <span className="text-white font-semibold">{progress}%</span>
        </div>

        {/* Barra */}
        <div className="h-2 bg-industrial-800 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-teseo-500 to-success-500"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>

        {/* Texto steps */}
        <div className="text-xs text-industrial-400">
          Paso {currentStep + 1} de {totalSteps}
        </div>
      </div>
    </div>
  )
}
