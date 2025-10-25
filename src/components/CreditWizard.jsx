import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, ArrowRight, Calculator, Home } from 'lucide-react'
import { ModeloRiesgoTerrenos } from '../lib/modeloRiesgo'
import { trackSimulacionIniciada, trackWizardStepCompleted, trackSimulacionCompletada } from '../lib/analytics'
import StepIndicator from './wizard/StepIndicator'
import ProgressBar from './wizard/ProgressBar'
import EstimatedPreview from './wizard/EstimatedPreview'
import Step1_TerrainCredit from './wizard/steps/Step1_TerrainCredit'
import Step2_Profile from './wizard/steps/Step2_Profile'
import Step3_Results from './wizard/steps/Step3_Results'
import CalculationProgress from './wizard/CalculationProgress'
import MapaTerrenos from './MapaTerrenos'

export default function CreditWizard({ onVerHistorial }) {
  const [currentStep, setCurrentStep] = useState(-1) // -1 = lot selection, 0+ = wizard steps
  const [isCalculating, setIsCalculating] = useState(false)
  const [calculationProgress, setCalculationProgress] = useState(0)
  const [showResults, setShowResults] = useState(false)
  const [loteSeleccionado, setLoteSeleccionado] = useState(null)

  // Datos de los lotes (mismo formato que MapaTerrenos)
  const lotesData = {
    'L28 MZA15': { estado: 'disponible', precio: 650000, area: 105, zona: 'Estándar' },
    'L27 MZA15': { estado: 'no_disponible', precio: 0, area: 105, zona: 'Estándar' },
    'L26 MZA15': { estado: 'amenidad', precio: 0, area: 0, zona: 'Premium' },
    'L25 MZA15': { estado: 'no_disponible', precio: 0, area: 105, zona: 'Intermedia' },
    'L24 MZA15': { estado: 'disponible', precio: 650000, area: 105, zona: 'Intermedia' },
    'L23 MZA15': { estado: 'vendido', precio: 650000, area: 105, zona: 'Intermedia' },
    'L22 MZA15': { estado: 'vendido', precio: 650000, area: 105, zona: 'Premium' },
    'L21 MZA15': { estado: 'disponible', precio: 650000, area: 105, zona: 'Premium' },
    'L20 M15': { estado: 'vendido', precio: 650000, area: 105, zona: 'Premium' },
    'L19 M15': { estado: 'no_disponible', precio: 0, area: 105, zona: 'Premium' },
    'L10 M16': { estado: 'vendido', precio: 650000, area: 105, zona: 'Estándar' },
    'L11 M16': { estado: 'disponible', precio: 650000, area: 105, zona: 'Estándar' },
    'L12 M16': { estado: 'no_disponible', precio: 0, area: 105, zona: 'Estándar' },
    'L13 M16': { estado: 'disponible', precio: 650000, area: 105, zona: 'Intermedia' },
    'L14 M16': { estado: 'vendido', precio: 650000, area: 105, zona: 'Intermedia' },
    'L15 M16': { estado: 'vendido', precio: 650000, area: 105, zona: 'Intermedia' },
    'L16 M16': { estado: 'vendido', precio: 650000, area: 105, zona: 'Premium' },
    'L17 M16': { estado: 'vendido', precio: 650000, area: 105, zona: 'Premium' },
    'L18 M16': { estado: 'vendido', precio: 650000, area: 105, zona: 'Premium' },
    'L19 M16': { estado: 'no_disponible', precio: 0, area: 105, zona: 'Premium' }
  }

  // Filtrar solo lotes disponibles
  const lotesDisponibles = Object.entries(lotesData)
    .filter(([_, lote]) => lote.estado === 'disponible')
    .map(([codigo, lote]) => ({
      codigo,
      precio: lote.precio,
      area: lote.area,
      zona: lote.zona
    }))

  // Form data
  const [formData, setFormData] = useState({
    // Paso 1: Terreno y Crédito
    precioFinal: 650000,
    zonaLote: 'Estándar',
    enganchePorcentaje: 20,
    plazoAnios: 3,
    frecuenciaPago: 'Mensual',
    tipoCredito: 'De la empresa',

    // Paso 2: Perfil
    rangoEdad: '33-37',
    rangoIngresos: '25-30K',
    tipoIngreso: 'Comprobable 100%',

    // Información del Cliente
    nombreCliente: '',
    agenteInmobiliario: '',
    telefono: '',
    email: '',
    ciudad: ''
  })

  const [resultado, setResultado] = useState(null)
  const [modelo] = useState(new ModeloRiesgoTerrenos())

  // Definición de los 3 pasos
  const steps = [
    {
      id: 1,
      title: 'Información del Terreno',
      subtitle: 'Datos básicos y condiciones del crédito',
      icon: '🏠',
      completed: false,
      active: true
    },
    {
      id: 2,
      title: 'Perfil del Solicitante',
      subtitle: 'Información personal y financiera',
      icon: '👤',
      completed: false,
      active: false
    },
    {
      id: 3,
      title: 'Resultados',
      subtitle: 'Análisis completo de tu crédito',
      icon: '📊',
      completed: false,
      active: false
    }
  ]

  // Actualizar form data
  const handleInputChange = (field, value) => {
    console.log(`[CreditWizard] handleInputChange called - field: ${field}, value:`, value)
    setFormData(prev => {
      const newData = {
        ...prev,
        [field]: value
      }
      console.log('[CreditWizard] New formData:', newData)
      return newData
    })
  }

  // Handler para selección de lote
  const handleLoteSelect = (loteInfo) => {
    console.log('[CreditWizard] Lote seleccionado:', loteInfo)
    setLoteSeleccionado(loteInfo)
    setFormData(prev => ({
      ...prev,
      precioFinal: loteInfo.precio,
      zonaLote: loteInfo.zona
    }))
    // Track inicio de simulación
    trackSimulacionIniciada(loteInfo.codigo)
    setCurrentStep(0) // Ir a Step 1
    setTimeout(scrollToTop, 150)
  }

  // Handler para saltar selección de lote
  const handleSkipLotSelection = () => {
    // Track inicio de simulación sin lote
    trackSimulacionIniciada(null)
    setCurrentStep(0) // Ir directamente a Step 1
    setTimeout(scrollToTop, 150)
  }

  // Handler para volver al mapa desde Step1
  const handleVolverMapa = () => {
    setCurrentStep(-1) // Volver al mapa
    setLoteSeleccionado(null) // Limpiar selección
    setTimeout(scrollToTop, 150)
  }

  // Navegación
  const handleNext = () => {
    if (currentStep < 2) {
      // Track paso completado antes de avanzar
      trackWizardStepCompleted(currentStep + 1, {
        lote: loteSeleccionado?.codigo,
        precio: formData.precioFinal,
      })
      setCurrentStep(currentStep + 1)
      setTimeout(scrollToTop, 150)
    } else {
      // Track paso 3 completado antes de calcular
      trackWizardStepCompleted(3, {
        lote: loteSeleccionado?.codigo,
        precio: formData.precioFinal,
        plazo: formData.plazoMeses,
      })
      // Iniciar cálculo
      startCalculation()
    }
  }

  const handlePrevious = () => {
    if (currentStep > -1) {
      setCurrentStep(currentStep - 1)
      setTimeout(scrollToTop, 150)
    }
  }

  const handleStepClick = (stepIndex) => {
    if (stepIndex <= currentStep && !showResults) {
      setCurrentStep(stepIndex)
      setTimeout(scrollToTop, 150)
    }
  }

  // Auto-scroll al cambiar step
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    const wizardContainer = document.getElementById('wizard-container')
    if (wizardContainer) {
      wizardContainer.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  // Simulación de cálculo
  const startCalculation = () => {
    setIsCalculating(true)
    setCalculationProgress(0)

    const interval = setInterval(() => {
      setCalculationProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          setTimeout(() => {
            // Calcular resultado
            const resultadoSimulacion = modelo.simularCreditoConROI(formData)
            setResultado(resultadoSimulacion)
            setIsCalculating(false)
            setShowResults(true)

            // Track simulación completada
            trackSimulacionCompletada({
              folio: resultadoSimulacion.folio,
              montoCredito: formData.precioFinal - formData.enganche,
              plazoMeses: formData.plazoMeses,
              scoreRiesgo: resultadoSimulacion.scoreRiesgo,
              tir: resultadoSimulacion.tir,
              lote: loteSeleccionado?.codigo,
            })
          }, 500)
          return 100
        }
        return prev + 5
      })
    }, 60)
  }

  // Volver al wizard desde resultados
  const handleNewCalculation = () => {
    setShowResults(false)
    setCurrentStep(-1) // Volver a selección de lote
    setResultado(null)
    setLoteSeleccionado(null)
    scrollToTop()
  }

  // Cálculo estimado en tiempo real (para preview card)
  const getEstimatedPayment = () => {
    if (currentStep === 0) return null

    try {
      const tempResult = modelo.simularCreditoCompleto(formData)
      return {
        payment: tempResult.calculoFinanciero.pagoPeriodicoPrincipal,
        frequency: formData.frecuenciaPago
      }
    } catch {
      return null
    }
  }

  // Si está calculando, mostrar pantalla de progreso
  if (isCalculating) {
    return (
      <CalculationProgress
        progress={calculationProgress}
      />
    )
  }

  // Si hay resultados, mostrar dashboard
  if (showResults && resultado) {
    return (
      <Step3_Results
        resultado={resultado}
        formData={formData}
        loteSeleccionado={loteSeleccionado}
        onNewCalculation={handleNewCalculation}
        onVerHistorial={onVerHistorial}
      />
    )
  }

  // Step -1: Lot Selection Screen
  if (currentStep === -1) {
    return (
      <div className="min-h-screen bg-industrial-900 industrial-grid py-8" id="wizard-container">
        <div className="max-w-7xl mx-auto px-4">

          {/* Header */}
          <motion.div
            className="text-center mb-8"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center justify-center mb-4">
              <div className="w-12 h-12 bg-gradient-teseo rounded-xl flex items-center justify-center mr-3 neon-glow">
                <Home className="text-white" size={24} />
              </div>
              <div className="text-center">
                <h1 className="text-3xl md:text-4xl font-bold text-white">
                  Simulador de <span className="glow-text">Crédito</span>
                </h1>
                <p className="text-teseo-400 text-sm">Terrenos en Tulancingo - Análisis de Rentabilidad</p>
              </div>
            </div>
            <p className="text-industrial-300 text-lg">
              Selecciona un lote o ingresa los datos manualmente
            </p>
          </motion.div>

          {/* Mapa de Terrenos con opción de Skip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <MapaTerrenos onLoteSelect={handleLoteSelect} />

            {/* Botón para saltar selección */}
            <motion.div
              className="text-center mt-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <button
                onClick={handleSkipLotSelection}
                className="btn-secondary flex items-center space-x-2 mx-auto"
              >
                <Calculator size={20} />
                <span>Ingresar Datos Manualmente</span>
              </button>
              <p className="text-industrial-400 text-sm mt-2">
                O selecciona un lote disponible del mapa para continuar
              </p>
            </motion.div>
          </motion.div>

        </div>
      </div>
    )
  }

  // Wizard principal
  return (
    <div className="min-h-screen bg-industrial-900 industrial-grid py-8" id="wizard-container">
      <div className="max-w-7xl mx-auto px-4">

        {/* ========== HEADER ========== */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Logo + Título */}
          <div className="flex items-center justify-center mb-4">
            <div className="w-12 h-12 bg-gradient-teseo rounded-xl flex items-center justify-center mr-3 neon-glow">
              <Calculator className="text-white" size={24} />
            </div>
            <div className="text-center">
              <h1 className="text-3xl md:text-4xl font-bold text-white">
                Simulador de <span className="glow-text">Crédito</span>
              </h1>
              <p className="text-teseo-400 text-sm">Terrenos en Tulancingo - Análisis de Rentabilidad</p>
            </div>
          </div>

          {/* Subtitle con paso actual */}
          <p className="text-industrial-300 text-lg">
            Paso {currentStep + 1} de {steps.length}: {steps[currentStep]?.title}
          </p>

          {/* Mostrar lote seleccionado si existe */}
          {loteSeleccionado && (
            <motion.div
              className="mt-4 inline-block bg-teseo-500/20 border border-teseo-500/30 rounded-lg px-4 py-2"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <p className="text-teseo-300 text-sm">
                📍 Lote seleccionado: <strong className="text-white">{loteSeleccionado.codigo}</strong> • {loteSeleccionado.area}M² • {loteSeleccionado.zona}
              </p>
            </motion.div>
          )}
        </motion.div>

        {/* ========== STEP INDICATOR ========== */}
        <StepIndicator
          steps={steps}
          currentStep={currentStep}
          onStepClick={handleStepClick}
        />

        {/* ========== MAIN GRID: SIDEBAR + CONTENT ========== */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mt-12">

          {/* ========== SIDEBAR (1/4) ========== */}
          <motion.div
            className="lg:col-span-1 space-y-6"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {/* Progress Card */}
            <ProgressBar currentStep={currentStep} totalSteps={steps.length} />

            {/* Current Step Info Card */}
            <div className="card-industrial p-6">
              <h3 className="text-white font-semibold mb-4 flex items-center">
                <span className="text-2xl mr-2">{steps[currentStep]?.icon}</span>
                {steps[currentStep]?.title}
              </h3>
              <p className="text-industrial-300 text-sm mb-4">
                {steps[currentStep]?.subtitle}
              </p>

              {/* Información del Cliente (solo en step 1 y 2) */}
              {currentStep >= 1 && formData.nombreCliente && (
                <div className="mb-4 p-3 bg-teseo-500/10 border border-teseo-500/20 rounded-lg">
                  <h4 className="text-xs text-teseo-300 font-semibold mb-2">👤 Cliente</h4>
                  <p className="text-white text-sm font-semibold">{formData.nombreCliente}</p>
                  {formData.telefono && (
                    <p className="text-industrial-300 text-xs mt-1">📱 {formData.telefono}</p>
                  )}
                  {formData.email && (
                    <p className="text-industrial-300 text-xs mt-1">✉️ {formData.email}</p>
                  )}
                  {formData.ciudad && (
                    <p className="text-industrial-300 text-xs mt-1">📍 {formData.ciudad}</p>
                  )}
                  {formData.agenteInmobiliario && (
                    <p className="text-industrial-400 text-xs mt-2">
                      <strong>Agente:</strong> {formData.agenteInmobiliario}
                    </p>
                  )}
                </div>
              )}

              {/* Tip Box */}
              <div className="bg-teseo-500/10 border border-teseo-500/20 rounded-lg p-3">
                <div className="flex items-start space-x-2">
                  <span className="text-teseo-400 text-lg">💡</span>
                  <div className="text-xs text-teseo-300">
                    <strong>Tip:</strong> Los valores se basan en datos reales del mercado inmobiliario en Tulancingo.
                    Puedes ajustarlos según tu situación.
                  </div>
                </div>
              </div>
            </div>

            {/* Estimated Preview (después de step 0) */}
            {currentStep > 0 && (
              <EstimatedPreview estimation={getEstimatedPayment()} />
            )}
          </motion.div>

          {/* ========== MAIN CONTENT AREA (3/4) ========== */}
          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >

            {/* Step Content Container */}
            <div className="wizard-step active min-h-96" id="step-content">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Renderizar step actual */}
                  {currentStep === 0 && (
                    <Step1_TerrainCredit
                      formData={formData}
                      onInputChange={handleInputChange}
                      lotesDisponibles={lotesDisponibles}
                      loteSeleccionado={loteSeleccionado}
                      onVolverMapa={handleVolverMapa}
                    />
                  )}
                  {currentStep === 1 && (
                    <Step2_Profile
                      formData={formData}
                      onInputChange={handleInputChange}
                    />
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* ========== NAVIGATION BUTTONS ========== */}
            <motion.div
              className="flex justify-between items-center mt-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              {/* Botón Anterior */}
              <motion.button
                onClick={handlePrevious}
                className="btn-secondary flex items-center space-x-2"
                whileHover={{ scale: 1.02, x: -5 }}
                whileTap={{ scale: 0.98 }}
              >
                <ArrowLeft size={20} />
                <span>{currentStep === 0 ? 'Volver a Selección de Lote' : 'Anterior'}</span>
              </motion.button>

              {/* Indicador paso */}
              <div className="text-center text-industrial-400 text-sm">
                Paso {currentStep + 1} de {steps.length}
              </div>

              {/* Botón Siguiente/Calcular */}
              <motion.button
                onClick={handleNext}
                className="btn-primary flex items-center space-x-2"
                whileHover={{ scale: 1.02, x: 5 }}
                whileTap={{ scale: 0.98 }}
              >
                <span>{currentStep === steps.length - 1 ? 'Calcular Crédito' : 'Continuar'}</span>
                <ArrowRight size={20} />
              </motion.button>
            </motion.div>

          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          className="mt-12 text-center text-sm text-industrial-400"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <p>Simulador de Crédito para Terrenos en Tulancingo</p>
          <p>Modelo de Riesgo v{modelo.version} | Desarrollado con ❤️</p>
        </motion.div>

      </div>
    </div>
  )
}
