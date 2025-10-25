/**
 * ContractCheckout - Página de Contratación del Servicio
 * Formulario completo con cálculo de precio en tiempo real
 */

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Building2, Home, MapPin, Ruler, DollarSign,
  User, Mail, Phone, Briefcase, CheckCircle,
  Clock, ArrowLeft, Calculator
} from 'lucide-react'

export default function ContractCheckout({ onNavigate }) {
  // Estado del formulario
  const [formData, setFormData] = useState({
    // Datos del Proyecto
    tipoDesarrollo: 'terrenos', // 'terrenos' o 'torres'
    nombreProyecto: '',
    numUnidades: 20,
    m2Terreno: '',
    m2Construccion: '',
    precioPromedio: 2000000,
    ciudad: '',
    estado: '',

    // Datos de Contacto
    nombreContacto: '',
    email: '',
    telefono: '',
    empresa: ''
  })

  const [showConfirmation, setShowConfirmation] = useState(false)
  const [loading, setLoading] = useState(false)

  // Pre-llenar email desde hero si existe
  useEffect(() => {
    const emailPrefill = localStorage.getItem('datalpine_email_prefill')
    if (emailPrefill) {
      setFormData(prev => ({ ...prev, email: emailPrefill }))
      // Limpiar después de usar
      localStorage.removeItem('datalpine_email_prefill')
    }
  }, [])

  // Calcular precio basado en tier (modelo FLAT por rango)
  const calcularPrecio = () => {
    const { tipoDesarrollo, numUnidades } = formData

    let mensual = 0
    let tierName = ''
    let tierRange = ''

    if (tipoDesarrollo === 'terrenos') {
      if (numUnidades <= 30) {
        mensual = 20000
        tierName = 'Tier 1'
        tierRange = '1-30 unidades'
      } else if (numUnidades <= 60) {
        mensual = 25000
        tierName = 'Tier 2'
        tierRange = '31-60 unidades'
      } else if (numUnidades <= 100) {
        mensual = 30000
        tierName = 'Tier 3'
        tierRange = '61-100 unidades'
      } else {
        mensual = 30000 + ((numUnidades - 100) * 300)
        tierName = 'Tier 3+'
        tierRange = `${numUnidades} unidades`
      }
    } else { // torres
      if (numUnidades <= 30) {
        mensual = 30000
        tierName = 'Tier 1'
        tierRange = '1-30 unidades'
      } else if (numUnidades <= 60) {
        mensual = 40000
        tierName = 'Tier 2'
        tierRange = '31-60 unidades'
      } else if (numUnidades <= 100) {
        mensual = 50000
        tierName = 'Tier 3'
        tierRange = '61-100 unidades'
      } else {
        mensual = 50000 + ((numUnidades - 100) * 400)
        tierName = 'Tier 3+'
        tierRange = `${numUnidades} unidades`
      }
    }

    const anual = mensual * 12

    return {
      mensual,
      anual,
      tierName,
      tierRange
    }
  }

  const precio = calcularPrecio()

  // Handlers
  const handleInputChange = (e) => {
    const { name, value, type } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'number' ? parseInt(value) || 0 : value
    }))
  }

  const handleTipoChange = (tipo) => {
    setFormData(prev => ({ ...prev, tipoDesarrollo: tipo }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    // Simular guardado (en el futuro: llamada a API)
    await new Promise(resolve => setTimeout(resolve, 1500))

    // Guardar en localStorage
    const solicitud = {
      ...formData,
      precio,
      fechaSolicitud: new Date().toISOString(),
      status: 'pending',
      id: Date.now().toString()
    }

    const solicitudesGuardadas = JSON.parse(localStorage.getItem('datalpine_solicitudes') || '[]')
    solicitudesGuardadas.push(solicitud)
    localStorage.setItem('datalpine_solicitudes', JSON.stringify(solicitudesGuardadas))

    setLoading(false)
    setShowConfirmation(true)

    // Tracking evento (Google Analytics)
    if (window.gtag) {
      window.gtag('event', 'contract_submitted', {
        event_category: 'conversion',
        event_label: 'Contract Checkout',
        value: precio.anual
      })
    }
  }

  const isFormValid = () => {
    return formData.nombreProyecto &&
           formData.numUnidades > 0 &&
           formData.ciudad &&
           formData.estado &&
           formData.nombreContacto &&
           formData.email &&
           formData.telefono
  }

  if (showConfirmation) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-industrial-900 via-industrial-800 to-industrial-900 industrial-grid flex items-center justify-center p-4">
        <motion.div
          className="max-w-2xl w-full card-glass-strong p-12 text-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <motion.div
            className="w-24 h-24 bg-success-500/20 rounded-full flex items-center justify-center mx-auto mb-6"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
          >
            <CheckCircle className="text-success-400" size={48} />
          </motion.div>

          <h1 className="text-4xl font-bold text-white mb-4">
            ¡Solicitud Recibida!
          </h1>

          <p className="text-xl text-industrial-300 mb-8">
            Tu proyecto <span className="text-teseo-400 font-semibold">{formData.nombreProyecto}</span> ha sido registrado exitosamente.
          </p>

          <div className="bg-teseo-500/10 border border-teseo-500/30 rounded-xl p-6 mb-8">
            <div className="flex items-center justify-center gap-3 mb-3">
              <Clock className="text-teseo-400" size={24} />
              <h3 className="text-xl font-bold text-white">48 Horas</h3>
            </div>
            <p className="text-industrial-300">
              Nuestro equipo te contactará en las próximas <span className="text-teseo-400 font-semibold">48 horas</span> para coordinar los detalles finales y activar tu simulador.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-4 mb-8">
            <div className="bg-industrial-800/50 rounded-lg p-4">
              <p className="text-sm text-industrial-400 mb-1">Suscripción Mensual</p>
              <p className="text-2xl font-bold text-white">
                ${precio.mensual.toLocaleString('es-MX')}
              </p>
            </div>
            <div className="bg-industrial-800/50 rounded-lg p-4">
              <p className="text-sm text-industrial-400 mb-1">Costo Anual</p>
              <p className="text-2xl font-bold text-teseo-400">
                ${precio.anual.toLocaleString('es-MX')}
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-sm text-industrial-400">
              Hemos enviado una confirmación a <span className="text-white font-semibold">{formData.email}</span>
            </p>

            <button
              onClick={() => onNavigate('home')}
              className="btn-primary py-3 px-8 inline-flex items-center gap-2"
            >
              <ArrowLeft size={20} />
              Volver al Inicio
            </button>
          </div>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-industrial-900 via-industrial-800 to-industrial-900 industrial-grid py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <button
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-2 text-industrial-300 hover:text-white transition-colors mb-4"
          >
            <ArrowLeft size={20} />
            <span>Volver</span>
          </button>

          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Contratar <span className="glow-text">Datalpine</span>
          </h1>
          <p className="text-xl text-industrial-300">
            Completa la información de tu proyecto y comienza en 48 horas
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Formulario */}
          <motion.form
            onSubmit={handleSubmit}
            className="lg:col-span-2 space-y-8"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            {/* Datos del Proyecto */}
            <div className="card-glass-strong p-8">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <Building2 className="text-teseo-400" size={28} />
                Datos del Proyecto
              </h2>

              {/* Tipo de Desarrollo */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-industrial-300 mb-3">
                  Tipo de Desarrollo *
                </label>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => handleTipoChange('terrenos')}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      formData.tipoDesarrollo === 'terrenos'
                        ? 'border-teseo-500 bg-teseo-500/10'
                        : 'border-industrial-700 bg-industrial-800/50 hover:border-industrial-600'
                    }`}
                  >
                    <Home className={`mx-auto mb-2 ${formData.tipoDesarrollo === 'terrenos' ? 'text-teseo-400' : 'text-industrial-400'}`} size={32} />
                    <p className={`font-semibold ${formData.tipoDesarrollo === 'terrenos' ? 'text-white' : 'text-industrial-300'}`}>
                      Terrenos/Casas
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleTipoChange('torres')}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      formData.tipoDesarrollo === 'torres'
                        ? 'border-teseo-500 bg-teseo-500/10'
                        : 'border-industrial-700 bg-industrial-800/50 hover:border-industrial-600'
                    }`}
                  >
                    <Building2 className={`mx-auto mb-2 ${formData.tipoDesarrollo === 'torres' ? 'text-teseo-400' : 'text-industrial-400'}`} size={32} />
                    <p className={`font-semibold ${formData.tipoDesarrollo === 'torres' ? 'text-white' : 'text-industrial-300'}`}>
                      Torres/Deptos
                    </p>
                  </button>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {/* Nombre del Proyecto */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-industrial-300 mb-2">
                    Nombre del Proyecto *
                  </label>
                  <input
                    type="text"
                    name="nombreProyecto"
                    value={formData.nombreProyecto}
                    onChange={handleInputChange}
                    className="input-field"
                    placeholder="Ej: Residencial Los Pinos"
                    required
                  />
                </div>

                {/* Número de Unidades */}
                <div>
                  <label className="block text-sm font-semibold text-industrial-300 mb-2">
                    Número de Unidades *
                  </label>
                  <input
                    type="number"
                    name="numUnidades"
                    value={formData.numUnidades}
                    onChange={handleInputChange}
                    className="input-field"
                    min="1"
                    max="100"
                    required
                  />
                </div>

                {/* Precio Promedio */}
                <div>
                  <label className="block text-sm font-semibold text-industrial-300 mb-2">
                    Precio Promedio por Unidad
                  </label>
                  <input
                    type="number"
                    name="precioPromedio"
                    value={formData.precioPromedio}
                    onChange={handleInputChange}
                    className="input-field"
                    step="100000"
                    placeholder="2000000"
                  />
                </div>

                {/* M2 Terreno */}
                <div>
                  <label className="block text-sm font-semibold text-industrial-300 mb-2">
                    M² de Terreno
                  </label>
                  <input
                    type="number"
                    name="m2Terreno"
                    value={formData.m2Terreno}
                    onChange={handleInputChange}
                    className="input-field"
                    placeholder="150"
                  />
                </div>

                {/* M2 Construcción */}
                <div>
                  <label className="block text-sm font-semibold text-industrial-300 mb-2">
                    M² de Construcción
                  </label>
                  <input
                    type="number"
                    name="m2Construccion"
                    value={formData.m2Construccion}
                    onChange={handleInputChange}
                    className="input-field"
                    placeholder="120"
                  />
                </div>

                {/* Ciudad */}
                <div>
                  <label className="block text-sm font-semibold text-industrial-300 mb-2">
                    Ciudad *
                  </label>
                  <input
                    type="text"
                    name="ciudad"
                    value={formData.ciudad}
                    onChange={handleInputChange}
                    className="input-field"
                    placeholder="Ej: Querétaro"
                    required
                  />
                </div>

                {/* Estado */}
                <div>
                  <label className="block text-sm font-semibold text-industrial-300 mb-2">
                    Estado *
                  </label>
                  <input
                    type="text"
                    name="estado"
                    value={formData.estado}
                    onChange={handleInputChange}
                    className="input-field"
                    placeholder="Ej: Querétaro"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Datos de Contacto */}
            <div className="card-glass-strong p-8">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <User className="text-teseo-400" size={28} />
                Datos de Contacto
              </h2>

              <div className="grid md:grid-cols-2 gap-6">
                {/* Nombre Completo */}
                <div>
                  <label className="block text-sm font-semibold text-industrial-300 mb-2">
                    Nombre Completo *
                  </label>
                  <input
                    type="text"
                    name="nombreContacto"
                    value={formData.nombreContacto}
                    onChange={handleInputChange}
                    className="input-field"
                    placeholder="Juan Pérez"
                    required
                  />
                </div>

                {/* Empresa */}
                <div>
                  <label className="block text-sm font-semibold text-industrial-300 mb-2">
                    Empresa
                  </label>
                  <input
                    type="text"
                    name="empresa"
                    value={formData.empresa}
                    onChange={handleInputChange}
                    className="input-field"
                    placeholder="Desarrollos ABC"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-semibold text-industrial-300 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="input-field"
                    placeholder="juan@empresa.com"
                    required
                  />
                </div>

                {/* Teléfono */}
                <div>
                  <label className="block text-sm font-semibold text-industrial-300 mb-2">
                    Teléfono *
                  </label>
                  <input
                    type="tel"
                    name="telefono"
                    value={formData.telefono}
                    onChange={handleInputChange}
                    className="input-field"
                    placeholder="55 1234 5678"
                    required
                  />
                </div>
              </div>
            </div>
          </motion.form>

          {/* Sidebar - Resumen del Pedido */}
          <motion.div
            className="lg:col-span-1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="card-glass-strong p-6 sticky top-24">
              <div className="flex items-center gap-3 mb-6">
                <Calculator className="text-teseo-400" size={24} />
                <h3 className="text-xl font-bold text-white">Resumen</h3>
              </div>

              {/* Tier */}
              <div className="mb-6 p-4 bg-teseo-500/10 border border-teseo-500/30 rounded-lg">
                <p className="text-sm text-industrial-300 mb-1">Plan Seleccionado</p>
                <p className="text-2xl font-bold text-teseo-400">{precio.tierName}</p>
                <p className="text-xs text-industrial-400 mt-1">
                  {formData.tipoDesarrollo === 'terrenos' ? 'Terrenos/Casas' : 'Torres/Departamentos'}
                </p>
              </div>

              {/* Detalles */}
              <div className="space-y-4 mb-6 pb-6 border-b border-industrial-700">
                <div className="flex justify-between text-sm">
                  <span className="text-industrial-400">Unidades:</span>
                  <span className="text-white font-semibold">{formData.numUnidades}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-industrial-400">Rango:</span>
                  <span className="text-white">{precio.tierRange}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-industrial-400">Precio Flat:</span>
                  <span className="text-teseo-400 font-semibold">
                    ${precio.mensual.toLocaleString('es-MX')}/mes
                  </span>
                </div>
              </div>

              {/* Precios */}
              <div className="space-y-4 mb-6">
                <div className="bg-industrial-800/50 rounded-lg p-4">
                  <p className="text-sm text-industrial-400 mb-1">Suscripción Mensual</p>
                  <p className="text-3xl font-bold text-white">
                    ${precio.mensual.toLocaleString('es-MX')}
                  </p>
                  <p className="text-xs text-industrial-500 mt-1">/mes</p>
                </div>

                <div className="bg-gradient-to-r from-teseo-500/20 to-tech-500/20 border border-teseo-500/30 rounded-lg p-4">
                  <p className="text-sm text-industrial-300 mb-1">Total Anual</p>
                  <p className="text-2xl font-bold text-teseo-400">
                    ${precio.anual.toLocaleString('es-MX')}
                  </p>
                  <p className="text-xs text-industrial-400 mt-1">12 meses</p>
                </div>
              </div>

              {/* CTA */}
              <button
                type="submit"
                onClick={handleSubmit}
                disabled={!isFormValid() || loading}
                className="w-full btn-primary py-4 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Procesando...
                  </span>
                ) : (
                  'Contratar Ahora'
                )}
              </button>

              <p className="text-xs text-industrial-500 mt-4 text-center">
                Te contactaremos en 48 horas para finalizar la configuración
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
