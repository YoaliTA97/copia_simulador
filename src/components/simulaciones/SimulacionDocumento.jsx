/**
 * Documento Profesional de Simulación
 * Vista completa imprimible de una simulación de crédito
 * Similar a CotizacionMiracleDocumento
 */

import { motion } from 'framer-motion'
import { ArrowLeft, Printer, Download, Building2, Phone, Mail, MapPin, User, Calendar, CheckCircle, Send, XCircle, Clock, FileText, DollarSign, Home, Percent, TrendingUp, AlertTriangle, CreditCard } from 'lucide-react'
import StatusBadge from './StatusBadge'

export default function SimulacionDocumento({ simulacion, onBack }) {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  const formatDate = (fecha) => {
    if (!fecha) return 'No especificada'
    return new Date(fecha).toLocaleDateString('es-MX', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })
  }

  const formatDateShort = (fecha) => {
    if (!fecha) return 'N/A'
    return new Date(fecha).toLocaleDateString('es-MX', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    })
  }

  const handlePrint = () => {
    window.print()
  }

  // Verificar si hay timeline de historial
  const hasTimeline = simulacion.statusTracking && Object.keys(simulacion.statusTracking).length > 0

  return (
    <div className="min-h-screen bg-industrial-900 py-8">
      {/* Header de Navegación - Solo visible en pantalla */}
      <motion.div
        className="max-w-6xl mx-auto px-4 mb-6 print:hidden"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex justify-between items-center">
          <motion.button
            onClick={onBack}
            className="btn-secondary flex items-center gap-2"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <ArrowLeft size={20} />
            Volver
          </motion.button>

          <div className="flex gap-2">
            <motion.button
              onClick={handlePrint}
              className="btn-primary flex items-center gap-2"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Printer size={20} />
              Imprimir
            </motion.button>
            <motion.button
              onClick={handlePrint}
              className="btn-secondary flex items-center gap-2"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Download size={20} />
              Descargar PDF
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Documento Principal */}
      <div id="simulacion-documento" className="max-w-6xl mx-auto bg-white shadow-2xl print:shadow-none">
        {/* Header del Documento */}
        <div className="bg-gradient-to-r from-teseo-600 to-tech-600 p-8 text-white">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold mb-2">Simulación de Crédito</h1>
              <p className="text-teseo-100 text-sm">Terrenos en Tulancingo, Hidalgo</p>
            </div>
            <div className="text-right">
              <div className="text-sm text-teseo-100 mb-1">Folio</div>
              <div className="text-2xl font-bold">{simulacion.folioSimulacion}</div>
              <div className="text-xs text-teseo-100 mt-2">
                Fecha: {formatDateShort(simulacion.fecha)}
              </div>
              <div className="inline-block mt-2 px-3 py-1 bg-white/20 rounded-full text-xs font-semibold">
                Válida por 30 días
              </div>
            </div>
          </div>
        </div>

        {/* Información del Cliente */}
        <div className="p-8 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
            <User className="text-teseo-600 mr-2" size={24} />
            Información del Cliente
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <User className="text-gray-400 mt-1" size={18} />
                <div>
                  <div className="text-sm text-gray-500">Cliente</div>
                  <div className="text-lg font-semibold text-gray-800">
                    {simulacion.cliente.nombre || 'No especificado'}
                  </div>
                </div>
              </div>

              {simulacion.cliente.telefono && (
                <div className="flex items-start gap-3">
                  <Phone className="text-gray-400 mt-1" size={18} />
                  <div>
                    <div className="text-sm text-gray-500">Teléfono</div>
                    <div className="text-gray-800">{simulacion.cliente.telefono}</div>
                  </div>
                </div>
              )}

              {simulacion.cliente.email && (
                <div className="flex items-start gap-3">
                  <Mail className="text-gray-400 mt-1" size={18} />
                  <div>
                    <div className="text-sm text-gray-500">Email</div>
                    <div className="text-gray-800">{simulacion.cliente.email}</div>
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-3">
              {simulacion.cliente.ciudad && (
                <div className="flex items-start gap-3">
                  <MapPin className="text-gray-400 mt-1" size={18} />
                  <div>
                    <div className="text-sm text-gray-500">Ciudad</div>
                    <div className="text-gray-800">{simulacion.cliente.ciudad}</div>
                  </div>
                </div>
              )}

              {simulacion.cliente.agenteInmobiliario && (
                <div className="flex items-start gap-3">
                  <Building2 className="text-gray-400 mt-1" size={18} />
                  <div>
                    <div className="text-sm text-gray-500">Agente Inmobiliario</div>
                    <div className="text-gray-800">{simulacion.cliente.agenteInmobiliario}</div>
                  </div>
                </div>
              )}

              <div className="flex items-start gap-3">
                <Calendar className="text-gray-400 mt-1" size={18} />
                <div>
                  <div className="text-sm text-gray-500">Fecha de Simulación</div>
                  <div className="text-gray-800">{formatDate(simulacion.fecha)}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Timeline de Historial - Solo si hay statusTracking */}
        {hasTimeline && (
          <div className="p-8 bg-gray-50 border-b border-gray-200 print:hidden">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
              <Clock className="text-teseo-600 mr-2" size={24} />
              Historial de Estados
            </h2>

            <div className="flex items-center mb-4">
              <StatusBadge status={simulacion.status} size="md" />
              <span className="ml-3 text-gray-600">Estado Actual</span>
            </div>

            <div className="space-y-3">
              {simulacion.statusTracking.fechaBorrador && (
                <div className="flex items-center gap-3 text-gray-700">
                  <FileText className="text-gray-400" size={18} />
                  <span className="font-semibold">Creada como borrador:</span>
                  <span className="text-gray-600">{formatDate(simulacion.statusTracking.fechaBorrador)}</span>
                </div>
              )}

              {simulacion.statusTracking.fechaEnviada && (
                <div className="flex items-center gap-3 text-blue-700">
                  <Send className="text-blue-400" size={18} />
                  <span className="font-semibold">Enviada al cliente:</span>
                  <span className="text-gray-600">{formatDate(simulacion.statusTracking.fechaEnviada)}</span>
                </div>
              )}

              {simulacion.statusTracking.fechaAprobada && (
                <div className="flex items-center gap-3 text-green-700">
                  <CheckCircle className="text-green-400" size={18} />
                  <span className="font-semibold">Aprobada:</span>
                  <span className="text-gray-600">{formatDate(simulacion.statusTracking.fechaAprobada)}</span>
                </div>
              )}

              {simulacion.statusTracking.fechaRechazada && (
                <div className="flex items-center gap-3 text-red-700">
                  <XCircle className="text-red-400" size={18} />
                  <span className="font-semibold">Rechazada:</span>
                  <span className="text-gray-600">{formatDate(simulacion.statusTracking.fechaRechazada)}</span>
                </div>
              )}

              {simulacion.statusTracking.fechaExpirada && (
                <div className="flex items-center gap-3 text-orange-700">
                  <Clock className="text-orange-400" size={18} />
                  <span className="font-semibold">Expirada:</span>
                  <span className="text-gray-600">{formatDate(simulacion.statusTracking.fechaExpirada)}</span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Información del Terreno */}
        <div className="p-8 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
            <Home className="text-teseo-600 mr-2" size={24} />
            Información del Terreno
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {simulacion.terreno.loteSeleccionado && (
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="text-sm text-gray-500 mb-1">Lote Seleccionado</div>
                <div className="text-xl font-bold text-teseo-600">
                  {simulacion.terreno.loteSeleccionado}
                </div>
              </div>
            )}

            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="text-sm text-gray-500 mb-1">Precio</div>
              <div className="text-xl font-bold text-gray-800">
                {formatCurrency(simulacion.terreno.precio)}
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="text-sm text-gray-500 mb-1">Área</div>
              <div className="text-xl font-bold text-gray-800">
                {simulacion.terreno.area} m²
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="text-sm text-gray-500 mb-1">Zona</div>
              <div className="text-xl font-bold text-gray-800">
                {simulacion.terreno.zona}
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="text-sm text-gray-500 mb-1">Precio/m²</div>
              <div className="text-xl font-bold text-gray-800">
                {formatCurrency(simulacion.terreno.precio / simulacion.terreno.area)}
              </div>
            </div>
          </div>
        </div>

        {/* Condiciones del Crédito */}
        <div className="p-8 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
            <CreditCard className="text-teseo-600 mr-2" size={24} />
            Condiciones del Crédito
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-green-50 border border-green-200 p-4 rounded-lg">
              <Percent className="text-green-600 mb-2" size={24} />
              <div className="text-sm text-gray-600 mb-1">Enganche</div>
              <div className="text-2xl font-bold text-green-700">
                {simulacion.credito.enganchePorcentaje}%
              </div>
              <div className="text-sm text-gray-600 mt-1">
                {formatCurrency(simulacion.credito.enganche)}
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
              <Calendar className="text-blue-600 mb-2" size={24} />
              <div className="text-sm text-gray-600 mb-1">Plazo</div>
              <div className="text-2xl font-bold text-blue-700">
                {simulacion.credito.plazo || simulacion.credito.plazoAnios} años
              </div>
              <div className="text-sm text-gray-600 mt-1">
                {simulacion.credito.frecuenciaPago}
              </div>
            </div>

            <div className="bg-purple-50 border border-purple-200 p-4 rounded-lg">
              <TrendingUp className="text-purple-600 mb-2" size={24} />
              <div className="text-sm text-gray-600 mb-1">Tasa de Interés</div>
              <div className="text-2xl font-bold text-purple-700">
                {(simulacion.resultado.tasaInteres * 100).toFixed(2)}%
              </div>
              <div className="text-sm text-gray-600 mt-1">Anual</div>
            </div>

            <div className="bg-orange-50 border border-orange-200 p-4 rounded-lg">
              <Building2 className="text-orange-600 mb-2" size={24} />
              <div className="text-sm text-gray-600 mb-1">Tipo de Crédito</div>
              <div className="text-lg font-bold text-orange-700">
                {simulacion.credito.tipoCredito}
              </div>
            </div>
          </div>
        </div>

        {/* Resumen Financiero */}
        <div className="p-8 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
            <DollarSign className="text-teseo-600 mr-2" size={24} />
            Resumen Financiero
          </h2>

          <div className="space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-gray-200">
              <span className="text-gray-600">Precio del Terreno</span>
              <span className="text-xl font-semibold text-gray-800">
                {formatCurrency(simulacion.terreno.precio)}
              </span>
            </div>

            <div className="flex justify-between items-center pb-3 border-b border-gray-200">
              <span className="text-gray-600">
                Enganche ({simulacion.credito.enganchePorcentaje}%)
              </span>
              <span className="text-xl font-semibold text-green-600">
                -{formatCurrency(simulacion.credito.enganche)}
              </span>
            </div>

            <div className="flex justify-between items-center pb-3 border-b border-gray-200">
              <span className="text-gray-600">Monto a Financiar</span>
              <span className="text-xl font-semibold text-blue-600">
                {formatCurrency(simulacion.terreno.precio - simulacion.credito.enganche)}
              </span>
            </div>

            <div className="flex justify-between items-center pb-3 border-b border-gray-200">
              <span className="text-gray-600">Total de Intereses</span>
              <span className="text-xl font-semibold text-red-600">
                +{formatCurrency(simulacion.resultado.totalIntereses || 0)}
              </span>
            </div>

            <div className="flex justify-between items-center pt-4 bg-teseo-50 p-4 rounded-lg">
              <span className="text-lg font-bold text-gray-800">Total a Pagar</span>
              <span className="text-3xl font-bold text-teseo-600">
                {formatCurrency(simulacion.resultado.totalAPagar)}
              </span>
            </div>

            <div className="flex justify-between items-center bg-orange-50 p-4 rounded-lg">
              <span className="text-lg font-bold text-gray-800">
                Pago {simulacion.credito.frecuenciaPago}
              </span>
              <span className="text-3xl font-bold text-orange-600">
                {formatCurrency(simulacion.resultado.pagoMensual)}
              </span>
            </div>
          </div>
        </div>

        {/* Evaluación de Riesgo */}
        <div className="p-8 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
            <AlertTriangle className="text-teseo-600 mr-2" size={24} />
            Evaluación de Riesgo
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className={`p-6 rounded-lg border-2 ${
              simulacion.resultado.nivelRiesgo === 'Riesgo Mínimo' ? 'bg-green-50 border-green-300' :
              simulacion.resultado.nivelRiesgo === 'Riesgo Bajo' ? 'bg-blue-50 border-blue-300' :
              simulacion.resultado.nivelRiesgo === 'Riesgo Medio' ? 'bg-yellow-50 border-yellow-300' :
              'bg-red-50 border-red-300'
            }`}>
              <div className="text-sm text-gray-600 mb-2">Nivel de Riesgo</div>
              <div className={`text-3xl font-bold ${
                simulacion.resultado.nivelRiesgo === 'Riesgo Mínimo' ? 'text-green-700' :
                simulacion.resultado.nivelRiesgo === 'Riesgo Bajo' ? 'text-blue-700' :
                simulacion.resultado.nivelRiesgo === 'Riesgo Medio' ? 'text-yellow-700' :
                'text-red-700'
              }`}>
                {simulacion.resultado.nivelRiesgo}
              </div>
            </div>

            <div className="p-6 rounded-lg bg-gray-50 border border-gray-200">
              <div className="text-sm text-gray-600 mb-2">Puntaje de Riesgo</div>
              <div className="text-3xl font-bold text-gray-800">
                {simulacion.resultado.puntajeRiesgo || 'N/A'} puntos
              </div>
            </div>
          </div>
        </div>

        {/* Perfil del Solicitante */}
        <div className="p-8 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Perfil del Solicitante</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="text-sm text-gray-500 mb-2">Rango de Edad</div>
              <div className="text-lg font-semibold text-gray-800">
                {simulacion.cliente.rangoEdad || 'No especificado'}
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="text-sm text-gray-500 mb-2">Rango de Ingresos</div>
              <div className="text-lg font-semibold text-gray-800">
                {simulacion.cliente.rangoIngresos || 'No especificado'}
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="text-sm text-gray-500 mb-2">Comprobabilidad</div>
              <div className="text-lg font-semibold text-gray-800">
                {simulacion.cliente.tipoIngreso || 'No especificado'}
              </div>
            </div>
          </div>
        </div>

        {/* Términos y Condiciones */}
        <div className="p-8 bg-gray-50">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Términos y Condiciones</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
            <div>
              <h3 className="font-semibold text-gray-700 mb-2">✓ Incluido en la Simulación</h3>
              <ul className="space-y-1 text-gray-600">
                <li>• Cálculo de tasa de interés personalizada</li>
                <li>• Análisis de riesgo crediticio</li>
                <li>• Proyección de pagos completa</li>
                <li>• Recomendaciones personalizadas</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-gray-700 mb-2">⚠ Condiciones Importantes</h3>
              <ul className="space-y-1 text-gray-600">
                <li>• Vigencia de simulación: 30 días naturales</li>
                <li>• Tasa sujeta a análisis crediticio final</li>
                <li>• Disponibilidad sujeta a inventario</li>
                <li>• Documentación requerida para aprobación</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gradient-to-r from-teseo-600 to-tech-600 p-6 text-white text-center">
          <p className="text-sm">
            Este documento es una simulación de crédito generada automáticamente.
          </p>
          <p className="text-xs mt-2 text-teseo-100">
            Simulador de Crédito - Terrenos en Tulancingo, Hidalgo
          </p>
          <p className="text-xs text-teseo-100">
            Fecha de impresión: {formatDate(new Date())}
          </p>
        </div>
      </div>

      {/* CSS para impresión */}
      <style jsx>{`
        @media print {
          body {
            background: white !important;
          }
          .print\\:hidden {
            display: none !important;
          }
          #simulacion-documento {
            box-shadow: none !important;
            margin: 0 !important;
          }
          .grid.md\\:grid-cols-2 {
            display: grid !important;
            grid-template-columns: 1fr 1fr !important;
          }
          .grid.md\\:grid-cols-3 {
            display: grid !important;
            grid-template-columns: 1fr 1fr 1fr !important;
          }
          .grid.lg\\:grid-cols-4 {
            display: grid !important;
            grid-template-columns: 1fr 1fr 1fr 1fr !important;
          }
          @page {
            margin: 0.5in;
          }
        }
      `}</style>
    </div>
  )
}
