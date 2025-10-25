import { useState } from 'react'
import { motion } from 'framer-motion'
import { Share2, MessageCircle, Mail, Link2, CheckCircle } from 'lucide-react'

export default function ShareButtons({ resultado, formData }) {
  const [copied, setCopied] = useState(false)

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  // Generar mensaje para compartir
  const generateShareMessage = () => {
    const pago = formatCurrency(resultado.calculoFinanciero.pagoPeriodicoPrincipal)
    const tasa = (resultado.evaluacionRiesgo.tasaInteres * 100).toFixed(2)
    const plazo = formData.plazoAnios
    const precio = formatCurrency(resultado.condicionesCredito.precioTerreno)

    return `🏡 *Mi Análisis de Crédito - Terrenos Tulancingo*

💰 *Pago ${formData.frecuenciaPago}:* ${pago}
📊 *Tasa:* ${tasa}% anual
⏱️ *Plazo:* ${plazo} años
🏠 *Precio:* ${precio}

✅ Calculado con Simulador TESEO
🔗 ¡Calcula el tuyo!`
  }

  const message = generateShareMessage()

  // Compartir por WhatsApp
  const shareWhatsApp = () => {
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
  }

  // Compartir por Email
  const shareEmail = () => {
    const subject = '🏡 Mi Análisis de Crédito - Terrenos Tulancingo'
    const body = message.replace(/\*/g, '')
    const mailtoUrl = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    window.location.href = mailtoUrl
  }

  // Copiar link (simulado - en producción generarías un link único)
  const copyLink = () => {
    const link = window.location.href
    navigator.clipboard.writeText(link).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  return (
    <div className="dashboard-panel">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold text-white flex items-center">
            <Share2 className="text-teseo-400 mr-2" size={24} />
            Compartir Resultados
          </h3>
          <p className="text-sm text-industrial-400 mt-1">
            Comparte tu análisis con familia o tu asesor
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* WhatsApp */}
        <motion.button
          onClick={shareWhatsApp}
          className="card-glass-strong p-6 text-center transition-all hover:border-success-500/50 border border-industrial-600"
          whileHover={{ y: -4 }}
          whileTap={{ scale: 0.98 }}
        >
          <div className="w-14 h-14 bg-success-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
            <MessageCircle className="text-success-400" size={28} />
          </div>
          <h4 className="text-white font-semibold mb-1">WhatsApp</h4>
          <p className="text-xs text-industrial-400">Enviar por mensaje</p>
        </motion.button>

        {/* Email */}
        <motion.button
          onClick={shareEmail}
          className="card-glass-strong p-6 text-center transition-all hover:border-tech-500/50 border border-industrial-600"
          whileHover={{ y: -4 }}
          whileTap={{ scale: 0.98 }}
        >
          <div className="w-14 h-14 bg-tech-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
            <Mail className="text-tech-400" size={28} />
          </div>
          <h4 className="text-white font-semibold mb-1">Email</h4>
          <p className="text-xs text-industrial-400">Enviar por correo</p>
        </motion.button>

        {/* Copy Link */}
        <motion.button
          onClick={copyLink}
          className="card-glass-strong p-6 text-center transition-all hover:border-teseo-500/50 border border-industrial-600"
          whileHover={{ y: -4 }}
          whileTap={{ scale: 0.98 }}
        >
          <div className={`w-14 h-14 ${copied ? 'bg-success-500/20' : 'bg-teseo-500/20'} rounded-full flex items-center justify-center mx-auto mb-3 transition-colors`}>
            {copied ? (
              <CheckCircle className="text-success-400" size={28} />
            ) : (
              <Link2 className="text-teseo-400" size={28} />
            )}
          </div>
          <h4 className="text-white font-semibold mb-1">
            {copied ? '¡Copiado!' : 'Copiar Link'}
          </h4>
          <p className="text-xs text-industrial-400">
            {copied ? 'Link en portapapeles' : 'Compartir enlace'}
          </p>
        </motion.button>
      </div>

      {/* Preview del mensaje */}
      <div className="mt-6 p-4 bg-industrial-700/50 rounded-lg border border-industrial-600">
        <p className="text-xs text-industrial-400 mb-2 font-semibold">Vista previa del mensaje:</p>
        <div className="text-sm text-industrial-200 whitespace-pre-line font-mono">
          {message}
        </div>
      </div>
    </div>
  )
}
