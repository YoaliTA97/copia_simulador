/**
 * Dashboard de Simulaciones - Container Principal
 * Gestiona la navegación entre nueva simulación y historial
 */

import { useState } from 'react'
import { motion } from 'framer-motion'
import { List, Plus, Home, ArrowLeft } from 'lucide-react'
import CreditWizard from '../CreditWizard'
import SimulacionesList from './SimulacionesList'

export default function SimulacionesDashboard() {
  const [activeView, setActiveView] = useState('list') // 'list' o 'wizard'

  const handleVerHistorial = () => {
    setActiveView('list')
  }

  return (
    <div className="min-h-screen bg-industrial-900">
      {activeView === 'list' ? (
        <SimulacionesList
          onNuevaSimulacion={() => setActiveView('wizard')}
        />
      ) : (
        <div className="relative">
          {/* Botón flotante para volver al historial */}
          <motion.button
            onClick={handleVerHistorial}
            className="fixed top-4 right-4 z-50 btn-secondary flex items-center gap-2 shadow-2xl"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <List size={20} />
            <span>Ver Historial</span>
          </motion.button>

          <CreditWizard onVerHistorial={handleVerHistorial} />
        </div>
      )}
    </div>
  )
}
