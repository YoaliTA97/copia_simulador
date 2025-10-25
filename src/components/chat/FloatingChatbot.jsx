import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X, Send, Sparkles } from 'lucide-react'

export default function FloatingChatbot({ formData, resultado }) {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    {
      role: 'bot',
      text: '¡Hola! 👋 Soy tu asistente virtual de TESEO. Puedo ayudarte con preguntas sobre tu crédito, términos financieros o el proceso de compra. ¿En qué puedo ayudarte?',
      timestamp: Date.now()
    }
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  // Base de conocimiento
  const knowledgeBase = {
    amortizacion: {
      keywords: ['amortizacion', 'amortización', 'tabla', 'pagos', 'calendario'],
      response: (data) => `La **amortización** es el proceso de pagar gradualmente tu préstamo. En tu caso:\n\n💰 Tienes ${data?.calculoFinanciero?.numeroPagos || 'varios'} pagos programados\n📅 Frecuencia: ${data?.formData?.frecuenciaPago || 'mensual'}\n📊 Puedes ver el desglose completo en la pestaña "Amortización"`
    },
    enganche: {
      keywords: ['enganche', 'inicial', 'anticipo', 'down payment'],
      response: (data) => {
        const enganche = data?.condicionesCredito?.valorEnganche
        const porcentaje = data?.condicionesCredito?.porcentajeEnganche
        return `El **enganche** es el pago inicial que haces al comprar el terreno.\n\n💵 Tu enganche: ${formatCurrency(enganche)}\n📊 Representa: ${((porcentaje || 0) * 100).toFixed(1)}%\n\n✅ Un enganche mayor reduce:\n• El monto del préstamo\n• Los intereses totales\n• Tu pago ${data?.formData?.frecuenciaPago?.toLowerCase() || 'mensual'}`
      }
    },
    tasa: {
      keywords: ['tasa', 'interes', 'interés', 'porcentaje', 'rate'],
      response: (data) => {
        const tasa = data?.evaluacionRiesgo?.tasaInteres
        return `La **tasa de interés** es el costo del préstamo.\n\n📈 Tu tasa: ${((tasa || 0) * 100).toFixed(2)}% anual\n💰 Total de intereses: ${formatCurrency(data?.calculoFinanciero?.totalIntereses || 0)}\n\n💡 Tu tasa se calcula según:\n• Puntaje de riesgo\n• Enganche\n• Comprobabilidad de ingresos\n• Plazo del crédito`
      }
    },
    pago: {
      keywords: ['pago', 'mensual', 'mensualidad', 'cuota', 'bimestral', 'anual'],
      response: (data) => {
        const pago = data?.calculoFinanciero?.pagoPeriodicoPrincipal
        const frecuencia = data?.formData?.frecuenciaPago
        return `Tu **pago ${frecuencia?.toLowerCase() || 'mensual'}** es:\n\n💳 ${formatCurrency(pago || 0)}\n\nEsto incluye:\n• Capital (principal)\n• Intereses\n\n📊 En la pestaña "Amortización" puedes ver cómo se divide cada pago entre principal e intereses.`
      }
    },
    riesgo: {
      keywords: ['riesgo', 'puntaje', 'score', 'evaluacion', 'evaluación', 'calificacion', 'calificación'],
      response: (data) => {
        const nivel = data?.evaluacionRiesgo?.nivelRiesgo
        const puntaje = data?.evaluacionRiesgo?.puntajeTotal
        return `Tu **nivel de riesgo** es:\n\n⚠️ ${nivel}\n📊 Puntaje: ${puntaje} puntos\n\nFactores evaluados:\n• Relación deuda-ingreso\n• Enganche\n• Edad\n• Comprobabilidad de ingresos\n• Historial crediticio\n\n💡 Un puntaje menor indica menor riesgo y mejores condiciones.`
      }
    },
    roi: {
      keywords: ['roi', 'plusvalia', 'plusvalía', 'ganancia', 'inversion', 'inversión', 'rentabilidad'],
      response: (data) => {
        if (!data?.analisisROI) {
          return '📈 El análisis de ROI y plusvalía proyecta el valor futuro de tu terreno.\n\nPuedes verlo en la pestaña "Análisis" → Gráfico de ROI y Plusvalía.'
        }
        const roi = data.analisisROI.metricas.roiAnualPromedio
        const ganancia = data.analisisROI.resumen.ganancia10años
        return `📈 **Análisis de Inversión** (proyección 10 años):\n\n💎 ROI promedio: ${roi?.toFixed(1)}% anual\n💰 Ganancia proyectada: ${formatCurrency(ganancia || 0)}\n🚀 Múltiplo ganancia/costo: ${data.analisisROI.metricas.gananciaVsCosto?.toFixed(1)}x\n\n✅ Esto significa que la plusvalía esperada supera el costo del crédito.`
      }
    },
    aprobacion: {
      keywords: ['aprobar', 'aprobacion', 'aprobación', 'probabilidad', 'chances', 'posibilidad'],
      response: (data) => {
        const puntaje = data?.evaluacionRiesgo?.puntajeTotal || 0
        let prob = 0
        let mensaje = ''

        if (puntaje <= 10) {
          prob = 95
          mensaje = 'Excelente probabilidad'
        } else if (puntaje <= 20) {
          prob = 80
          mensaje = 'Alta probabilidad'
        } else if (puntaje <= 35) {
          prob = 65
          mensaje = 'Probabilidad moderada'
        } else {
          prob = 45
          mensaje = 'Requiere mejoras'
        }

        return `🎯 **Predicción de Aprobación:**\n\n✅ Probabilidad: ~${prob}%\n📊 ${mensaje}\n\n💡 Para mejorar tus chances:\n• Aumenta el enganche\n• Mejora comprobabilidad de ingresos\n• Reduce el plazo si es posible\n\nVe a "Recomendaciones" para más detalles.`
      }
    },
    comparar: {
      keywords: ['comparar', 'comparador', 'escenarios', 'opciones', 'alternativas', 'diferencia'],
      response: () => `🔄 El **Comparador de Escenarios** te permite:\n\n✅ Comparar hasta 3 opciones diferentes\n📊 Ver diferencias lado a lado\n💰 Identificar la mejor opción\n\nPuedes cambiar:\n• Precio del terreno\n• Enganche\n• Plazo\n• Tasa de interés\n\n👉 Ve a la pestaña "Comparador" para probarlo.`
    },
    proceso: {
      keywords: ['proceso', 'pasos', 'como', 'cómo', 'siguiente', 'procedimiento'],
      response: () => `📋 **Proceso de Compra:**\n\n1️⃣ Simulación (¡ya estás aquí!)\n2️⃣ Pre-calificación crediticia\n3️⃣ Elección del terreno\n4️⃣ Solicitud formal de crédito\n5️⃣ Evaluación y aprobación\n6️⃣ Firma de contrato\n7️⃣ Pago de enganche\n8️⃣ Inicio de pagos\n\n💡 Nuestro equipo te guiará en cada paso.`
    },
    contacto: {
      keywords: ['contacto', 'asesor', 'ayuda', 'hablar', 'llamar', 'whatsapp', 'email'],
      response: (data) => `📞 **Contacto y Asesoría:**\n\n${data?.formData?.agenteInmobiliario ? `👤 Tu agente: ${data.formData.agenteInmobiliario}\n\n` : ''}📧 Email: contacto@teseo.com.mx\n📱 WhatsApp: +52 55 1234 5678\n🕒 Horario: Lun-Vie 9:00-18:00\n\n💡 También puedes compartir tus resultados por WhatsApp usando el botón "Exportar" → "Compartir"`
    },
    documentos: {
      keywords: ['documentos', 'requisitos', 'papeles', 'necesito', 'solicitud'],
      response: () => `📄 **Documentos Requeridos:**\n\n✅ Identificación oficial\n✅ Comprobante de domicilio\n✅ Comprobantes de ingresos:\n  • Recibos de nómina (últimos 3 meses)\n  • Declaraciones fiscales\n  • Estados de cuenta\n✅ CURP\n✅ RFC\n✅ Carta de no antecedentes penales\n\n💡 Más documentos pueden requerirse según tu caso específico.`
    }
  }

  // Quick actions (botones de respuesta rápida)
  const quickActions = [
    { label: '💰 ¿Cuál es mi pago mensual?', query: 'pago mensual' },
    { label: '📊 Explicar mi nivel de riesgo', query: 'riesgo' },
    { label: '📈 ¿Es buena inversión?', query: 'roi' },
    { label: '🎯 Probabilidad de aprobación', query: 'aprobacion' },
    { label: '📞 Quiero hablar con un asesor', query: 'contacto' }
  ]

  // Función para obtener respuesta del bot
  const getBotResponse = (userInput) => {
    const input = userInput.toLowerCase().trim()

    // Buscar en la base de conocimiento
    for (const [key, value] of Object.entries(knowledgeBase)) {
      if (value.keywords.some(keyword => input.includes(keyword))) {
        return value.response({ ...resultado, formData })
      }
    }

    // Respuesta por defecto si no hay match
    return `🤔 No estoy seguro de entender tu pregunta.\n\nPuedo ayudarte con:\n• Amortización y pagos\n• Tasas de interés\n• Nivel de riesgo\n• ROI y plusvalía\n• Proceso de compra\n• Requisitos y documentos\n\n¿Sobre cuál tema te gustaría saber más?`
  }

  const handleSend = () => {
    if (!input.trim()) return

    // Agregar mensaje del usuario
    const userMessage = {
      role: 'user',
      text: input,
      timestamp: Date.now()
    }
    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsTyping(true)

    // Simular delay de escritura
    setTimeout(() => {
      const botResponse = getBotResponse(input)
      const botMessage = {
        role: 'bot',
        text: botResponse,
        timestamp: Date.now()
      }
      setMessages(prev => [...prev, botMessage])
      setIsTyping(false)
    }, 800)
  }

  const handleQuickAction = (query) => {
    setInput(query)
    // Auto-enviar
    setTimeout(() => handleSend(), 100)
  }

  return (
    <>
      {/* Botón flotante */}
      <motion.button
        className="fixed bottom-6 right-6 w-16 h-16 bg-gradient-teseo rounded-full shadow-2xl z-50 flex items-center justify-center neon-glow"
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      >
        <MessageCircle className="text-white" size={32} />
        {!isOpen && (
          <motion.div
            className="absolute -top-1 -right-1 w-4 h-4 bg-success-500 rounded-full"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        )}
      </motion.button>

      {/* Panel de chat */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed bottom-24 right-6 w-[400px] h-[600px] bg-industrial-800 border-2 border-teseo-500/30 rounded-2xl shadow-2xl z-50 flex flex-col overflow-hidden"
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            {/* Header */}
            <div className="bg-gradient-teseo p-4 flex justify-between items-center">
              <div className="flex items-center space-x-2">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <Sparkles className="text-white" size={20} />
                </div>
                <div>
                  <h3 className="text-white font-bold">Asistente TESEO</h3>
                  <p className="text-white/80 text-xs">Siempre aquí para ayudarte</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white/80 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar bg-industrial-900/50">
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div
                    className={`max-w-[85%] p-3 rounded-lg ${
                      msg.role === 'user'
                        ? 'bg-gradient-teseo text-white'
                        : 'bg-industrial-700 text-industrial-200 border border-industrial-600'
                    }`}
                  >
                    <div className="text-sm whitespace-pre-line">{msg.text}</div>
                    <div className={`text-xs mt-1 ${msg.role === 'user' ? 'text-white/60' : 'text-industrial-500'}`}>
                      {new Date(msg.timestamp).toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' })}
                    </div>
                  </div>
                </motion.div>
              ))}

              {isTyping && (
                <motion.div
                  className="flex justify-start"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <div className="bg-industrial-700 p-3 rounded-lg border border-industrial-600">
                    <div className="flex space-x-1">
                      <motion.div
                        className="w-2 h-2 bg-teseo-400 rounded-full"
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
                      />
                      <motion.div
                        className="w-2 h-2 bg-teseo-400 rounded-full"
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
                      />
                      <motion.div
                        className="w-2 h-2 bg-teseo-400 rounded-full"
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Actions */}
            {messages.length <= 2 && (
              <div className="px-4 py-2 border-t border-industrial-700">
                <p className="text-xs text-industrial-400 mb-2">Respuestas rápidas:</p>
                <div className="flex flex-wrap gap-2">
                  {quickActions.slice(0, 3).map((action, i) => (
                    <button
                      key={i}
                      onClick={() => handleQuickAction(action.query)}
                      className="text-xs bg-industrial-700 hover:bg-industrial-600 text-industrial-200 px-2 py-1 rounded transition-colors"
                    >
                      {action.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input */}
            <div className="p-4 border-t border-industrial-700 bg-industrial-800">
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Escribe tu pregunta..."
                  className="flex-1 bg-industrial-700 border border-industrial-600 text-white placeholder-industrial-400 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-teseo-500"
                />
                <button
                  onClick={handleSend}
                  disabled={!input.trim()}
                  className="bg-gradient-teseo text-white rounded-lg px-4 py-2 hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send size={18} />
                </button>
              </div>
              <p className="text-xs text-industrial-500 mt-2 text-center">
                Presiona Enter para enviar
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
