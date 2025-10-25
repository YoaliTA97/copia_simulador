import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Mail, Phone, User, Send, CheckCircle } from 'lucide-react'

export default function LeadCaptureModal({ isOpen, onClose, onSubmit, formData }) {
  const [leadData, setLeadData] = useState({
    nombre: formData?.nombreCliente || '',
    email: formData?.email || '',
    telefono: formData?.telefono || '',
    interesPrincipal: 'recibir-info'
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simular envío (aquí integrarías con tu backend/CRM)
    await new Promise(resolve => setTimeout(resolve, 1500))

    // Llamar callback con los datos
    if (onSubmit) {
      onSubmit(leadData)
    }

    setIsSuccess(true)
    setIsSubmitting(false)

    // Cerrar automáticamente después de 2 segundos
    setTimeout(() => {
      onClose()
      setIsSuccess(false)
    }, 2000)
  }

  const handleChange = (field, value) => {
    setLeadData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  if (!isOpen) return null

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        />

        {/* Modal */}
        <motion.div
          className="relative w-full max-w-lg bg-industrial-800 border border-teseo-500/30 rounded-2xl shadow-2xl overflow-hidden"
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ duration: 0.3 }}
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-teseo-600 to-tech-600 p-6 text-white">
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-white/80 hover:text-white transition-colors"
            >
              <X size={24} />
            </button>

            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <Mail size={24} />
              </div>
              <div>
                <h2 className="text-2xl font-bold">📧 Recibe tu Análisis</h2>
                <p className="text-white/80 text-sm">Te lo enviamos por email y WhatsApp</p>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-6">
            {!isSuccess ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Nombre */}
                <div>
                  <label className="block text-industrial-200 text-sm font-medium mb-2">
                    <User className="inline mr-2" size={16} />
                    Nombre Completo <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    value={leadData.nombre}
                    onChange={(e) => handleChange('nombre', e.target.value)}
                    placeholder="Ej. María González"
                    className="input-field"
                    required
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-industrial-200 text-sm font-medium mb-2">
                    <Mail className="inline mr-2" size={16} />
                    Correo Electrónico <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="email"
                    value={leadData.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="tu@email.com"
                    className="input-field"
                    required
                  />
                </div>

                {/* Teléfono */}
                <div>
                  <label className="block text-industrial-200 text-sm font-medium mb-2">
                    <Phone className="inline mr-2" size={16} />
                    WhatsApp <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="tel"
                    value={leadData.telefono}
                    onChange={(e) => handleChange('telefono', e.target.value)}
                    placeholder="55 1234 5678"
                    className="input-field"
                    required
                  />
                </div>

                {/* Interés Principal */}
                <div>
                  <label className="block text-industrial-200 text-sm font-medium mb-2">
                    ¿Qué te gustaría recibir?
                  </label>
                  <div className="space-y-2">
                    <label className="flex items-center space-x-3 p-3 bg-industrial-700/50 rounded-lg cursor-pointer hover:bg-industrial-700 transition-colors">
                      <input
                        type="radio"
                        name="interes"
                        value="recibir-info"
                        checked={leadData.interesPrincipal === 'recibir-info'}
                        onChange={(e) => handleChange('interesPrincipal', e.target.value)}
                        className="text-teseo-500"
                      />
                      <span className="text-white text-sm">📄 PDF del análisis completo</span>
                    </label>
                    <label className="flex items-center space-x-3 p-3 bg-industrial-700/50 rounded-lg cursor-pointer hover:bg-industrial-700 transition-colors">
                      <input
                        type="radio"
                        name="interes"
                        value="agendar-cita"
                        checked={leadData.interesPrincipal === 'agendar-cita'}
                        onChange={(e) => handleChange('interesPrincipal', e.target.value)}
                        className="text-teseo-500"
                      />
                      <span className="text-white text-sm">📅 Agendar cita con asesor</span>
                    </label>
                    <label className="flex items-center space-x-3 p-3 bg-industrial-700/50 rounded-lg cursor-pointer hover:bg-industrial-700 transition-colors">
                      <input
                        type="radio"
                        name="interes"
                        value="visitar-terreno"
                        checked={leadData.interesPrincipal === 'visitar-terreno'}
                        onChange={(e) => handleChange('interesPrincipal', e.target.value)}
                        className="text-teseo-500"
                      />
                      <span className="text-white text-sm">🏡 Visitar el terreno</span>
                    </label>
                  </div>
                </div>

                {/* Buttons */}
                <div className="flex space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={onClose}
                    className="btn-secondary flex-1"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-primary flex-1"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center justify-center">
                        <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Enviando...
                      </span>
                    ) : (
                      <span className="flex items-center justify-center">
                        <Send size={18} className="mr-2" />
                        Enviar Análisis
                      </span>
                    )}
                  </button>
                </div>

                {/* Privacy notice */}
                <p className="text-xs text-industrial-400 text-center pt-2">
                  🔒 Tus datos están protegidos y nunca serán compartidos con terceros
                </p>
              </form>
            ) : (
              <motion.div
                className="text-center py-8"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <div className="w-20 h-20 bg-success-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="text-success-400" size={48} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">¡Listo! ✅</h3>
                <p className="text-industrial-300 mb-4">
                  Te hemos enviado el análisis completo a:
                </p>
                <div className="bg-teseo-500/10 border border-teseo-500/30 rounded-lg p-4 space-y-2">
                  <p className="text-white font-semibold">📧 {leadData.email}</p>
                  <p className="text-white font-semibold">📱 {leadData.telefono}</p>
                </div>
                <p className="text-sm text-industrial-400 mt-4">
                  Revisa tu bandeja de entrada y WhatsApp
                </p>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}
