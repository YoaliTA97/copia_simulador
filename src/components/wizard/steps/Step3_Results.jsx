import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, TrendingUp, DollarSign, AlertTriangle, CheckCircle, BarChart3, PieChart, Activity, TrendingDown, Calendar, Mail, Share2, GitCompare, Lightbulb, Target, Home, Percent, CreditCard, Hash, Save, FileText, Database, Calculator, Award } from 'lucide-react'
import { useSimulacionesStore } from '../../../store/simulacionesStore'
import { capturarDashboardCompleto } from '../../../lib/dashboardDataStructure'
import RiskBreakdownPieChart from '../../dashboard/RiskBreakdownPieChart'
import RiskEvaluationRadarChart from '../../dashboard/RiskEvaluationRadarChart'
import FinancialBreakdownBarChart from '../../dashboard/FinancialBreakdownBarChart'
import ROIPlusvaliaLineChart from '../../dashboard/ROIPlusvaliaLineChart'
import PlusvaliaDetailedPanel from '../../dashboard/PlusvaliaDetailedPanel'
import AmortizationTable from '../../dashboard/AmortizationTable'
import PrincipalVsInterestChart from '../../dashboard/PrincipalVsInterestChart'
import LeadCaptureModal from '../../dashboard/LeadCaptureModal'
import ShareButtons from '../../dashboard/ShareButtons'
import PDFGenerator from '../../dashboard/PDFGenerator'
import ScenarioComparator from '../../dashboard/ScenarioComparator'
import AIRecommendations from '../../dashboard/AIRecommendations'
import FloatingChatbot from '../../chat/FloatingChatbot'

// Fase 1 Components
import InvestmentScorecard from '../../dashboard/InvestmentScorecard'
import AffordabilityIndex from '../../dashboard/AffordabilityIndex'
import RiskHeatMap from '../../dashboard/RiskHeatMap'

// Fase 2 Components
import IRRNPVCalculator from '../../dashboard/IRRNPVCalculator'
import CashFlowWaterfall from '../../dashboard/CashFlowWaterfall'
import EquityBuildUpChart from '../../dashboard/EquityBuildUpChart'

// Documento profesional
import SimulacionDocumento from '../../simulaciones/SimulacionDocumento'

// Análisis Competitivo
import CompetitiveAnalysis from '../../dashboard/CompetitiveAnalysis'

export default function Step3_Results({ resultado, formData, onNewCalculation, loteSeleccionado, onVerHistorial }) {
  const [activeTab, setActiveTab] = useState('executive')
  const [showLeadModal, setShowLeadModal] = useState(false)
  const [simulacionGuardada, setSimulacionGuardada] = useState(null)
  const [mostrarDocumento, setMostrarDocumento] = useState(false)
  const { guardar } = useSimulacionesStore()

  // Si hay documento para mostrar, renderizar documento
  if (mostrarDocumento && simulacionGuardada) {
    return (
      <SimulacionDocumento
        simulacion={simulacionGuardada}
        onBack={() => setMostrarDocumento(false)}
      />
    )
  }

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  const getRiskColor = (nivel) => {
    const colors = {
      'Riesgo Mínimo': 'text-success-500',
      'Riesgo Bajo': 'text-tech-500',
      'Riesgo Medio': 'text-warning-500',
      'Riesgo Alto': 'text-red-500',
      'Riesgo Crítico': 'text-red-700'
    }
    return colors[nivel] || 'text-gray-500'
  }

  const getRiskBg = (nivel) => {
    const colors = {
      'Riesgo Mínimo': 'bg-success-500/10 border-success-500/30',
      'Riesgo Bajo': 'bg-tech-500/10 border-tech-500/30',
      'Riesgo Medio': 'bg-warning-500/10 border-warning-500/30',
      'Riesgo Alto': 'bg-red-500/10 border-red-500/30',
      'Riesgo Crítico': 'bg-red-700/10 border-red-700/30'
    }
    return colors[nivel] || 'bg-gray-500/10'
  }

  const handleLeadSubmit = (leadData) => {
    console.log('Lead captured:', leadData)
    // Aquí integrarías con tu backend/CRM
    // Ejemplo: enviar email, guardar en base de datos, etc.
  }

  const handleGuardarSimulacion = () => {
    try {
      // NUEVO: Capturar dashboard completo
      const dashboardData = capturarDashboardCompleto(resultado, formData, loteSeleccionado)

      const simulacion = guardar({
        status: 'borrador',
        cliente: {
          nombre: formData.nombreCliente || 'Cliente sin nombre',
          telefono: formData.telefono || '',
          email: formData.email || '',
          ciudad: formData.ciudad || '',
          agenteInmobiliario: formData.agenteInmobiliario || ''
        },
        terreno: {
          loteSeleccionado: loteSeleccionado?.codigo || null,
          precio: formData.precioFinal || resultado.condicionesCredito.precioTerreno,
          zona: formData.zonaLote || 'Estándar',
          area: loteSeleccionado?.area || 105
        },
        credito: {
          enganche: resultado.condicionesCredito.valorEnganche,
          enganchePorcentaje: formData.enganchePorcentaje || resultado.condicionesCredito.porcentajeEnganche * 100,
          plazo: formData.plazoAnios || 3,
          frecuenciaPago: formData.frecuenciaPago || 'Mensual',
          tipoCredito: formData.tipoCredito || 'De la empresa'
        },
        resultado: {
          pagoMensual: resultado.calculoFinanciero.pagoPeriodicoPrincipal,
          totalAPagar: resultado.calculoFinanciero.totalPagado,
          totalIntereses: resultado.calculoFinanciero.totalIntereses,
          tasaInteres: resultado.evaluacionRiesgo.tasaInteres,
          nivelRiesgo: resultado.evaluacionRiesgo.nivelRiesgo,
          puntajeRiesgo: resultado.evaluacionRiesgo.puntajeTotal
        },
        metadata: {
          creadoPor: 'current-user', // Aquí irá el ID del usuario cuando tengas auth
        },
        // NUEVO: Guardar dashboard completo
        dashboardData: dashboardData
      })

      setSimulacionGuardada(simulacion)
      alert(`✅ Simulación guardada exitosamente!\n\nFolio: ${simulacion.folioSimulacion}\n\n📊 Dashboard completo guardado para consulta posterior.\n\nPodrás ver todos los análisis financieros y competitivos en tu historial.`)
    } catch (error) {
      console.error('Error al guardar simulación:', error)
      alert('❌ Error al guardar la simulación. Por favor intenta de nuevo.')
    }
  }

  const handleGuardarYVerDocumento = () => {
    try {
      // NUEVO: Capturar dashboard completo
      const dashboardData = capturarDashboardCompleto(resultado, formData, loteSeleccionado)

      const simulacion = guardar({
        status: 'borrador',
        cliente: {
          nombre: formData.nombreCliente || 'Cliente sin nombre',
          telefono: formData.telefono || '',
          email: formData.email || '',
          ciudad: formData.ciudad || '',
          agenteInmobiliario: formData.agenteInmobiliario || '',
          rangoEdad: formData.rangoEdad || '',
          rangoIngresos: formData.rangoIngresos || '',
          tipoIngreso: formData.tipoIngreso || ''
        },
        terreno: {
          loteSeleccionado: loteSeleccionado?.codigo || null,
          precio: formData.precioFinal || resultado.condicionesCredito.precioTerreno,
          zona: formData.zonaLote || 'Estándar',
          area: loteSeleccionado?.area || 105
        },
        credito: {
          enganche: resultado.condicionesCredito.valorEnganche,
          enganchePorcentaje: formData.enganchePorcentaje || resultado.condicionesCredito.porcentajeEnganche * 100,
          plazo: formData.plazoAnios || 3,
          plazoAnios: formData.plazoAnios || 3,
          frecuenciaPago: formData.frecuenciaPago || 'Mensual',
          tipoCredito: formData.tipoCredito || 'De la empresa'
        },
        resultado: {
          pagoMensual: resultado.calculoFinanciero.pagoPeriodicoPrincipal,
          totalAPagar: resultado.calculoFinanciero.totalPagado,
          totalIntereses: resultado.calculoFinanciero.totalIntereses,
          tasaInteres: resultado.evaluacionRiesgo.tasaInteres,
          nivelRiesgo: resultado.evaluacionRiesgo.nivelRiesgo,
          puntajeRiesgo: resultado.evaluacionRiesgo.puntajeTotal
        },
        metadata: {
          creadoPor: 'current-user',
        },
        // NUEVO: Guardar dashboard completo
        dashboardData: dashboardData
      })

      setSimulacionGuardada(simulacion)

      // Mostrar el documento directamente
      setMostrarDocumento(true)
    } catch (error) {
      console.error('Error al guardar simulación:', error)
      alert('❌ Error al guardar la simulación. Por favor intenta de nuevo.')
    }
  }

  const parseIngresos = (rangoIngresos) => {
    const rangos = {
      '50-55K': 52500,
      '55-60K': 57500,
      '60-65K': 62500,
      '65-70K': 67500,
      '70-75K': 72500,
      'Más de 75K': 80000
    }
    return rangos[rangoIngresos] || 60000
  }

  const tabs = [
    { id: 'executive', label: 'Resumen Ejecutivo', icon: CheckCircle },
    { id: 'analysis', label: 'Análisis Completo', icon: BarChart3 },
    { id: 'competitive', label: 'Análisis Competitivo', icon: Award },
    { id: 'actions', label: 'Recomendaciones y Acciones', icon: Lightbulb }
  ]

  return (
    <div className="min-h-screen bg-industrial-900 industrial-grid py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center justify-center mb-4">
            <div className="w-12 h-12 bg-gradient-teseo rounded-xl flex items-center justify-center mr-3 neon-glow">
              <CheckCircle className="text-white" size={24} />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-white">
              Resultados del <span className="glow-text">Análisis</span>
            </h1>
          </div>
          <p className="text-industrial-300 text-lg">
            Análisis completo de tu solicitud de crédito
          </p>
        </motion.div>

        {/* KPIs Principales - Grid Expandido */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {/* Fila 1: Información del Terreno y Enganche */}
          <motion.div
            className="card-industrial p-5 text-center"
            whileHover={{ y: -4 }}
          >
            <Home className="text-teseo-400 mx-auto mb-2" size={28} />
            <p className="text-industrial-300 text-xs mb-1">Precio Terreno</p>
            <p className="text-2xl font-bold text-white">
              {formatCurrency(resultado.condicionesCredito.precioTerreno)}
            </p>
          </motion.div>

          <motion.div
            className="card-industrial p-5 text-center bg-success-500/5 border-success-500/20"
            whileHover={{ y: -4 }}
          >
            <Percent className="text-success-400 mx-auto mb-2" size={28} />
            <p className="text-industrial-300 text-xs mb-1">Enganche %</p>
            <p className="text-2xl font-bold text-success-400">
              {(resultado.condicionesCredito.porcentajeEnganche * 100).toFixed(0)}%
            </p>
          </motion.div>

          <motion.div
            className="card-industrial p-5 text-center bg-success-500/5 border-success-500/20"
            whileHover={{ y: -4 }}
          >
            <DollarSign className="text-success-400 mx-auto mb-2" size={28} />
            <p className="text-industrial-300 text-xs mb-1">Enganche $</p>
            <p className="text-2xl font-bold text-success-400">
              {formatCurrency(resultado.condicionesCredito.valorEnganche)}
            </p>
          </motion.div>

          <motion.div
            className="card-industrial p-5 text-center bg-tech-500/5 border-tech-500/20"
            whileHover={{ y: -4 }}
          >
            <CreditCard className="text-tech-400 mx-auto mb-2" size={28} />
            <p className="text-industrial-300 text-xs mb-1">Crédito $</p>
            <p className="text-2xl font-bold text-tech-400">
              {formatCurrency(resultado.condicionesCredito.montoPrestamo)}
            </p>
          </motion.div>

          <motion.div
            className="card-industrial p-5 text-center bg-tech-500/5 border-tech-500/20"
            whileHover={{ y: -4 }}
          >
            <Percent className="text-tech-400 mx-auto mb-2" size={28} />
            <p className="text-industrial-300 text-xs mb-1">Crédito %</p>
            <p className="text-2xl font-bold text-tech-400">
              {((resultado.condicionesCredito.montoPrestamo / resultado.condicionesCredito.precioTerreno) * 100).toFixed(0)}%
            </p>
          </motion.div>

          {/* Fila 2: Información de Pagos y Riesgo */}
          <motion.div
            className="card-industrial p-5 text-center bg-warning-500/5 border-warning-500/20"
            whileHover={{ y: -4 }}
          >
            <DollarSign className="text-warning-400 mx-auto mb-2" size={28} />
            <p className="text-industrial-300 text-xs mb-1">Pago {formData.frecuenciaPago}</p>
            <p className="text-2xl font-bold text-warning-400">
              {formatCurrency(resultado.calculoFinanciero.pagoPeriodicoPrincipal)}
            </p>
          </motion.div>

          <motion.div
            className="card-industrial p-5 text-center"
            whileHover={{ y: -4 }}
          >
            <Hash className="text-industrial-300 mx-auto mb-2" size={28} />
            <p className="text-industrial-300 text-xs mb-1">Pagos Totales</p>
            <p className="text-2xl font-bold text-white">
              {resultado.calculoFinanciero.numeroPagos}
            </p>
          </motion.div>

          <motion.div
            className="card-industrial p-5 text-center"
            whileHover={{ y: -4 }}
          >
            <TrendingUp className="text-teseo-400 mx-auto mb-2" size={28} />
            <p className="text-industrial-300 text-xs mb-1">Tasa Anual</p>
            <p className="text-2xl font-bold text-white">
              {(resultado.evaluacionRiesgo.tasaInteres * 100).toFixed(2)}%
            </p>
          </motion.div>

          <motion.div
            className={`card-industrial p-5 text-center border-2 ${getRiskBg(resultado.evaluacionRiesgo.nivelRiesgo)}`}
            whileHover={{ y: -4 }}
          >
            <AlertTriangle className={`${getRiskColor(resultado.evaluacionRiesgo.nivelRiesgo)} mx-auto mb-2`} size={28} />
            <p className="text-industrial-300 text-xs mb-1">Nivel de Riesgo</p>
            <p className={`text-lg font-bold ${getRiskColor(resultado.evaluacionRiesgo.nivelRiesgo)}`}>
              {resultado.evaluacionRiesgo.nivelRiesgo}
            </p>
          </motion.div>

          <motion.div
            className="card-industrial p-5 text-center"
            whileHover={{ y: -4 }}
          >
            <CheckCircle className="text-success-400 mx-auto mb-2" size={28} />
            <p className="text-industrial-300 text-xs mb-1">Puntaje Total</p>
            <p className="text-2xl font-bold text-white">
              {resultado.evaluacionRiesgo.puntajeTotal} pts
            </p>
          </motion.div>
        </motion.div>

        {/* Tabs */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <div className="flex space-x-2 border-b border-industrial-600">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`
                    flex items-center space-x-2 px-6 py-3 font-medium transition-all
                    ${activeTab === tab.id
                      ? 'text-teseo-400 border-b-2 border-teseo-500'
                      : 'text-industrial-400 hover:text-industrial-200'
                    }
                  `}
                >
                  <Icon size={18} />
                  <span>{tab.label}</span>
                </button>
              )
            })}
          </div>
        </motion.div>

        {/* Tab Content */}
        <div className="min-h-[600px]">
          {/* EXECUTIVE TAB - Resumen Ejecutivo */}
          {activeTab === 'executive' && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-8"
            >
              {/* Investment Scorecard - FASE 1 */}
              <InvestmentScorecard resultado={resultado} formData={formData} />

              {/* Affordability Index - FASE 1 */}
              <AffordabilityIndex resultado={resultado} formData={formData} />

              {/* Predictor de Aprobación */}
              <div className="dashboard-panel">
                <ApprovalPredictor resultado={resultado} formData={formData} />
              </div>

              {/* Desglose Financiero + Factores de Evaluación */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Desglose Financiero */}
                <div className="dashboard-panel">
                  <h3 className="text-xl font-bold text-white mb-6 flex items-center">
                    <DollarSign className="text-success-400 mr-2" size={24} />
                    Desglose Financiero
                  </h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center pb-3 border-b border-industrial-600">
                      <span className="text-industrial-300">Precio del Terreno</span>
                      <span className="text-white font-bold">
                        {formatCurrency(resultado.condicionesCredito.precioTerreno)}
                      </span>
                    </div>
                    <div className="flex justify-between items-center pb-3 border-b border-industrial-600">
                      <span className="text-industrial-300">Enganche ({(resultado.condicionesCredito.porcentajeEnganche * 100).toFixed(0)}%)</span>
                      <span className="text-success-400 font-bold">
                        {formatCurrency(resultado.condicionesCredito.valorEnganche)}
                      </span>
                    </div>
                    <div className="flex justify-between items-center pb-3 border-b border-industrial-600">
                      <span className="text-industrial-300">Monto del Préstamo</span>
                      <span className="text-tech-400 font-bold">
                        {formatCurrency(resultado.condicionesCredito.montoPrestamo)}
                      </span>
                    </div>
                    <div className="flex justify-between items-center pb-3 border-b border-industrial-600">
                      <span className="text-industrial-300">Total de Intereses</span>
                      <span className="text-red-400 font-bold">
                        {formatCurrency(resultado.calculoFinanciero.totalIntereses)}
                      </span>
                    </div>
                    <div className="flex justify-between items-center pt-2">
                      <span className="text-white font-semibold">Total a Pagar</span>
                      <span className="text-2xl text-teseo-400 font-bold">
                        {formatCurrency(resultado.calculoFinanciero.totalPagado)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Factores de Evaluación */}
                <div className="dashboard-panel">
                  <h3 className="text-xl font-bold text-white mb-6 flex items-center">
                    <AlertTriangle className="text-warning-400 mr-2" size={24} />
                    Factores de Evaluación
                  </h3>
                  <div className="space-y-3">
                    {Object.entries(resultado.evaluacionRiesgo.desglosePuntaje).map(([factor, puntos]) => (
                      <div key={factor} className="flex justify-between items-center">
                        <span className="text-industrial-200 capitalize">
                          {factor.replace(/([A-Z])/g, ' $1').trim()}:
                        </span>
                        <span
                          className={`px-3 py-1 rounded-full text-sm font-semibold ${
                            puntos > 10
                              ? 'bg-red-500/20 text-red-400'
                              : puntos > 5
                              ? 'bg-warning-500/20 text-warning-400'
                              : puntos > 0
                              ? 'bg-tech-500/20 text-tech-400'
                              : 'bg-success-500/20 text-success-400'
                          }`}
                        >
                          {puntos} puntos
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Resumen de Amortización (primeros 5 pagos + totales) */}
              <div className="dashboard-panel">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                  <Calendar className="text-teseo-400 mr-2" size={24} />
                  Vista Rápida de Amortización
                </h3>
                <p className="text-sm text-industrial-400 mb-4">
                  Primeros pagos de tu plan. Ve al tab "Análisis Completo" para la tabla completa.
                </p>
                <AmortizationTableSummary resultado={resultado} formData={formData} />
              </div>
            </motion.div>
          )}

          {/* ANALYSIS TAB - Análisis Completo */}
          {activeTab === 'analysis' && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-8"
            >
              {/* IRR & NPV Calculator - FASE 2 */}
              <IRRNPVCalculator resultado={resultado} formData={formData} />

              {/* Cash Flow Waterfall - FASE 2 */}
              <CashFlowWaterfall resultado={resultado} formData={formData} />

              {/* Equity Build-Up Chart - FASE 2 */}
              <EquityBuildUpChart resultado={resultado} formData={formData} />

              {/* Panel Detallado de Plusvalía */}
              <PlusvaliaDetailedPanel resultado={resultado} formData={formData} />

              {/* Gráfico Principal vs Interés */}
              <PrincipalVsInterestChart resultado={resultado} formData={formData} />

              {/* Tabla de Amortización Completa */}
              <AmortizationTable resultado={resultado} formData={formData} />

              {/* Comparador de Escenarios */}
              <ScenarioComparator baseScenario={resultado} baseFormData={formData} />

              {/* Charts de Riesgo y Financieros */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <RiskBreakdownPieChart desglosePuntaje={resultado.evaluacionRiesgo.desglosePuntaje} />
                <RiskEvaluationRadarChart desglosePuntaje={resultado.evaluacionRiesgo.desglosePuntaje} />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <FinancialBreakdownBarChart
                  condicionesCredito={resultado.condicionesCredito}
                  calculoFinanciero={resultado.calculoFinanciero}
                />
                <ROIPlusvaliaLineChart
                  analisisROI={resultado.analisisROI}
                  calculoFinanciero={resultado.calculoFinanciero}
                  condicionesCredito={resultado.condicionesCredito}
                />
              </div>
            </motion.div>
          )}

          {/* COMPETITIVE TAB - Análisis Competitivo */}
          {activeTab === 'competitive' && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <CompetitiveAnalysis
                resultado={resultado}
                formData={formData}
                loteSeleccionado={loteSeleccionado}
              />
            </motion.div>
          )}

          {/* ACTIONS TAB - Recomendaciones y Acciones */}
          {activeTab === 'actions' && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-8"
            >
              {/* Risk Heat Map - FASE 1 */}
              <RiskHeatMap resultado={resultado} formData={formData} />

              {/* Recomendaciones IA */}
              <AIRecommendations resultado={resultado} formData={formData} />

              {/* CTA para recibir análisis */}
              {!formData.email && (
                <motion.div
                  className="bg-gradient-to-r from-teseo-600/20 to-tech-600/20 border-2 border-teseo-500/50 rounded-2xl p-8 text-center"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  <Mail className="text-teseo-400 mx-auto mb-4" size={48} />
                  <h3 className="text-2xl font-bold text-white mb-3">
                    📧 ¿Quieres recibir este análisis?
                  </h3>
                  <p className="text-industrial-300 mb-6 max-w-2xl mx-auto">
                    Te lo enviamos completo por email y WhatsApp. ¡Gratis y sin compromiso!
                  </p>
                  <button
                    onClick={() => setShowLeadModal(true)}
                    className="btn-primary text-lg px-8 py-4"
                  >
                    <Mail className="inline mr-2" size={20} />
                    Recibir Análisis Completo
                  </button>
                </motion.div>
              )}

              {/* PDF Generator */}
              <PDFGenerator resultado={resultado} formData={formData} />

              {/* Share Buttons */}
              <ShareButtons resultado={resultado} formData={formData} />

              {/* Mensajes de Advertencia */}
              {resultado.mensajes && resultado.mensajes.length > 0 && (
                <div className="bg-warning-500/10 border border-warning-500/30 rounded-xl p-6">
                  <h3 className="text-warning-400 font-bold mb-3 flex items-center">
                    <AlertTriangle className="mr-2" size={20} />
                    Avisos Importantes
                  </h3>
                  <ul className="space-y-2">
                    {resultado.mensajes.map((mensaje, index) => (
                      <li key={index} className="text-industrial-200 text-sm flex items-start">
                        <span className="text-warning-400 mr-2">•</span>
                        {mensaje}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </motion.div>
          )}
        </div>

        {/* Sección de Guardar Simulación */}
        <motion.div
          className="mt-12 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <div className={`rounded-2xl border-2 p-8 ${
            simulacionGuardada
              ? 'bg-success-500/10 border-success-500/50'
              : 'bg-gradient-to-r from-teseo-600/20 to-tech-600/20 border-teseo-500/50'
          }`}>
            <div className="text-center mb-6">
              {simulacionGuardada ? (
                <Database className="text-success-400 mx-auto mb-4" size={48} />
              ) : (
                <Save className="text-teseo-400 mx-auto mb-4" size={48} />
              )}
              <h3 className="text-2xl font-bold text-white mb-3">
                {simulacionGuardada ? '✅ Simulación Guardada' : '💾 Guardar esta Simulación'}
              </h3>
              {simulacionGuardada ? (
                <div className="space-y-2">
                  <p className="text-success-300 text-lg">
                    Folio: <strong className="text-white">{simulacionGuardada.folioSimulacion}</strong>
                  </p>
                  <p className="text-industrial-300">
                    Podrás consultar esta simulación en tu historial en cualquier momento.
                  </p>
                </div>
              ) : (
                <p className="text-industrial-300 max-w-2xl mx-auto">
                  Guarda esta simulación para consultarla más tarde, compartirla con tu cliente
                  o generar un documento profesional. Tus simulaciones se guardan automáticamente en tu historial.
                </p>
              )}
            </div>

            {!simulacionGuardada && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <motion.button
                  onClick={handleGuardarSimulacion}
                  className="btn-primary flex items-center justify-center space-x-2 text-lg py-4"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Save size={24} />
                  <span>Guardar Simulación</span>
                </motion.button>

                <motion.button
                  onClick={handleGuardarYVerDocumento}
                  className="btn-secondary flex items-center justify-center space-x-2 text-lg py-4"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <FileText size={24} />
                  <span>Guardar y Ver Documento</span>
                </motion.button>
              </div>
            )}

            {simulacionGuardada && onVerHistorial && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <motion.button
                  onClick={onVerHistorial}
                  className="btn-secondary flex items-center justify-center space-x-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Database size={20} />
                  <span>Ver Historial de Simulaciones</span>
                </motion.button>

                <motion.button
                  onClick={onNewCalculation}
                  className="btn-primary flex items-center justify-center space-x-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Calculator size={20} />
                  <span>Nueva Simulación</span>
                </motion.button>
              </div>
            )}
          </div>
        </motion.div>

        {/* Botón Nueva Simulación */}
        <motion.div
          className="text-center mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
        >
          <motion.button
            onClick={onNewCalculation}
            className="btn-primary flex items-center space-x-2 mx-auto"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <ArrowLeft size={20} />
            <span>Nueva Simulación</span>
          </motion.button>
        </motion.div>

        {/* Footer */}
        <motion.div
          className="mt-12 text-center text-sm text-industrial-400"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <p>Simulador de Crédito para Terrenos en Tulancingo</p>
          <p className="text-xs mt-1">{resultado.fechaSimulacion}</p>
        </motion.div>

        {/* Lead Capture Modal */}
        <LeadCaptureModal
          isOpen={showLeadModal}
          onClose={() => setShowLeadModal(false)}
          onSubmit={handleLeadSubmit}
          formData={formData}
        />

        {/* Floating Chatbot */}
        <FloatingChatbot formData={formData} resultado={resultado} />
      </div>
    </div>
  )
}

// Componente interno: Predictor de Aprobación
function ApprovalPredictor({ resultado, formData }) {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  const parseIngresos = (rangoIngresos) => {
    const rangos = {
      '50-55K': 52500,
      '55-60K': 57500,
      '60-65K': 62500,
      '65-70K': 67500,
      '70-75K': 72500,
      'Más de 75K': 80000
    }
    return rangos[rangoIngresos] || 60000
  }

  const calculateApprovalProbability = () => {
    const { puntajeTotal } = resultado.evaluacionRiesgo
    const ingresosEstimados = parseIngresos(formData.rangoIngresos)
    const dti = (resultado.calculoFinanciero.pagoPeriodicoPrincipal / ingresosEstimados) * 100

    let probabilidad = 0
    let confianza = 0
    let mensaje = ''
    let color = ''

    if (puntajeTotal <= 10 && dti < 28) {
      probabilidad = 95
      confianza = 90
      mensaje = 'Excelente probabilidad de aprobación'
      color = 'success'
    } else if (puntajeTotal <= 20 && dti < 35) {
      probabilidad = 80
      confianza = 85
      mensaje = 'Alta probabilidad de aprobación'
      color = 'tech'
    } else if (puntajeTotal <= 35) {
      probabilidad = 65
      confianza = 75
      mensaje = 'Probabilidad moderada de aprobación'
      color = 'warning'
    } else if (puntajeTotal <= 50) {
      probabilidad = 45
      confianza = 70
      mensaje = 'Probabilidad baja, requiere mejoras'
      color = 'red'
    } else {
      probabilidad = 25
      confianza = 65
      mensaje = 'Probabilidad muy baja, cambios necesarios'
      color = 'red'
    }

    return { probabilidad, confianza, mensaje, color, dti }
  }

  const prediction = calculateApprovalProbability()

  // Determinar clases de color estáticas (Tailwind necesita clases completas)
  const getColorClasses = (colorName) => {
    switch (colorName) {
      case 'success':
        return {
          text: 'text-success-400',
          gradient: 'bg-gradient-to-r from-success-500 to-success-400'
        }
      case 'tech':
        return {
          text: 'text-tech-400',
          gradient: 'bg-gradient-to-r from-tech-500 to-tech-400'
        }
      case 'warning':
        return {
          text: 'text-warning-400',
          gradient: 'bg-gradient-to-r from-warning-500 to-warning-400'
        }
      case 'red':
        return {
          text: 'text-red-400',
          gradient: 'bg-gradient-to-r from-red-500 to-red-400'
        }
      default:
        return {
          text: 'text-industrial-400',
          gradient: 'bg-gradient-to-r from-industrial-500 to-industrial-400'
        }
    }
  }

  const colorClasses = getColorClasses(prediction.color)

  return (
    <div>
      <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
        <Target className="text-teseo-400 mr-2" size={28} />
        Predicción de Aprobación
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        {/* Probabilidad */}
        <div className="text-center bg-industrial-700/30 p-6 rounded-lg border border-industrial-600">
          <div className={`text-5xl font-bold ${colorClasses.text} mb-2`}>
            {prediction.probabilidad}%
          </div>
          <p className="text-industrial-300 text-sm">Probabilidad de Aprobación</p>
        </div>

        {/* Confianza */}
        <div className="text-center bg-industrial-700/30 p-6 rounded-lg border border-industrial-600">
          <div className="text-5xl font-bold text-tech-400 mb-2">
            {prediction.confianza}%
          </div>
          <p className="text-industrial-300 text-sm">Nivel de Confianza</p>
        </div>

        {/* DTI */}
        <div className="text-center bg-industrial-700/30 p-6 rounded-lg border border-industrial-600">
          <div className={`text-5xl font-bold ${prediction.dti < 28 ? 'text-success-400' : prediction.dti < 35 ? 'text-warning-400' : 'text-red-400'} mb-2`}>
            {prediction.dti.toFixed(1)}%
          </div>
          <p className="text-industrial-300 text-sm">DTI (Deuda/Ingreso)</p>
        </div>

        {/* Nivel de Riesgo */}
        <div className="text-center bg-industrial-700/30 p-6 rounded-lg border border-industrial-600">
          <div className="text-lg font-bold text-white mb-2">
            {resultado.evaluacionRiesgo.nivelRiesgo}
          </div>
          <p className="text-industrial-300 text-sm mb-2">Clasificación de Riesgo</p>
          <p className={`${colorClasses.text} text-xs font-semibold`}>
            {prediction.mensaje}
          </p>
        </div>
      </div>

      {/* Barra de progreso */}
      <div className="relative">
        <div className="w-full bg-industrial-600 rounded-full h-4 overflow-hidden">
          <motion.div
            className={`h-full ${colorClasses.gradient}`}
            initial={{ width: 0 }}
            animate={{ width: `${prediction.probabilidad}%` }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
          />
        </div>
        <div className="flex justify-between mt-2 text-xs text-industrial-400">
          <span>0%</span>
          <span>25%</span>
          <span>50%</span>
          <span>75%</span>
          <span>100%</span>
        </div>
      </div>
    </div>
  )
}

// Componente interno: Resumen de Tabla de Amortización
function AmortizationTableSummary({ resultado, formData }) {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  const calculateAmortizationSchedule = () => {
    const { montoPrestamo } = resultado.condicionesCredito
    const { tasaInteres } = resultado.evaluacionRiesgo
    const { plazoAnios, frecuenciaPago } = formData

    let tasaPeriodica, numPagos
    if (frecuenciaPago === 'Mensual') {
      tasaPeriodica = tasaInteres / 12
      numPagos = plazoAnios * 12
    } else if (frecuenciaPago === 'Bimestral') {
      tasaPeriodica = tasaInteres / 6
      numPagos = plazoAnios * 6
    } else {
      tasaPeriodica = tasaInteres
      numPagos = plazoAnios
    }

    const pagoMensual = resultado.calculoFinanciero.pagoPeriodicoPrincipal
    let balance = montoPrestamo
    const schedule = []

    for (let i = 1; i <= numPagos; i++) {
      const interesPago = balance * tasaPeriodica
      const principalPago = pagoMensual - interesPago
      balance = Math.max(0, balance - principalPago)

      schedule.push({
        periodo: i,
        pago: pagoMensual,
        principal: principalPago,
        interes: interesPago,
        balance: balance
      })
    }

    return schedule
  }

  const schedule = calculateAmortizationSchedule()
  const displayedSchedule = schedule.slice(0, 5) // Primeros 5 pagos

  const totalPrincipal = schedule.reduce((sum, row) => sum + row.principal, 0)
  const totalInteres = schedule.reduce((sum, row) => sum + row.interes, 0)

  const getPeriodLabel = (periodo) => {
    if (formData.frecuenciaPago === 'Mensual') {
      return `Mes ${periodo}`
    } else if (formData.frecuenciaPago === 'Bimestral') {
      return `Bimestre ${periodo}`
    } else {
      return `Año ${periodo}`
    }
  }

  return (
    <div>
      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-industrial-800/50 p-3 rounded-lg border border-industrial-600 text-center">
          <p className="text-xs text-industrial-400 mb-1">Total Principal</p>
          <p className="text-lg font-bold text-success-400">{formatCurrency(totalPrincipal)}</p>
        </div>
        <div className="bg-industrial-800/50 p-3 rounded-lg border border-industrial-600 text-center">
          <p className="text-xs text-industrial-400 mb-1">Total Intereses</p>
          <p className="text-lg font-bold text-red-400">{formatCurrency(totalInteres)}</p>
        </div>
        <div className="bg-industrial-800/50 p-3 rounded-lg border border-industrial-600 text-center">
          <p className="text-xs text-industrial-400 mb-1">Total Pagos</p>
          <p className="text-lg font-bold text-white">{schedule.length}</p>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-industrial-700">
            <tr className="border-b border-industrial-600">
              <th className="text-left text-xs font-semibold text-industrial-300 py-3 px-4">#</th>
              <th className="text-left text-xs font-semibold text-industrial-300 py-3 px-4">Periodo</th>
              <th className="text-right text-xs font-semibold text-industrial-300 py-3 px-4">Pago</th>
              <th className="text-right text-xs font-semibold text-industrial-300 py-3 px-4">Principal</th>
              <th className="text-right text-xs font-semibold text-industrial-300 py-3 px-4">Interés</th>
              <th className="text-right text-xs font-semibold text-industrial-300 py-3 px-4">Balance</th>
            </tr>
          </thead>
          <tbody>
            {displayedSchedule.map((row) => (
              <tr key={row.periodo} className="border-b border-industrial-600/50 hover:bg-industrial-600/20">
                <td className="text-sm text-industrial-400 py-3 px-4 font-mono">{row.periodo}</td>
                <td className="text-sm text-white py-3 px-4 font-medium">{getPeriodLabel(row.periodo)}</td>
                <td className="text-sm text-industrial-200 py-3 px-4 text-right">{formatCurrency(row.pago)}</td>
                <td className="text-sm text-success-400 py-3 px-4 text-right font-semibold">{formatCurrency(row.principal)}</td>
                <td className="text-sm text-red-400 py-3 px-4 text-right font-semibold">{formatCurrency(row.interes)}</td>
                <td className="text-sm text-tech-400 py-3 px-4 text-right font-bold">{formatCurrency(row.balance)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-xs text-industrial-400 mt-4 text-center">
        Mostrando primeros 5 pagos de {schedule.length}. Ve al tab "Análisis Completo" para ver la tabla completa.
      </p>
    </div>
  )
}
