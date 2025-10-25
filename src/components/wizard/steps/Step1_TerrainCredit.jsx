import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MapPin, CreditCard, Calendar, Repeat, TrendingUp, TrendingDown, Award, Info, CheckCircle2, AlertCircle, Sparkles, Map } from 'lucide-react'

export default function Step1_TerrainCredit({ formData, onInputChange, lotesDisponibles = [], loteSeleccionado = null, onVolverMapa }) {
  const [showEngancheTooltip, setShowEngancheTooltip] = useState(false)
  const [showPlazoInfo, setShowPlazoInfo] = useState(false)
  const [showFrecuenciaInfo, setShowFrecuenciaInfo] = useState(false)

  // Usar lotes reales del mapa si están disponibles, sino usar terrenos por defecto
  const terrenosDisponibles = lotesDisponibles.length > 0
    ? lotesDisponibles.map(lote => ({
        value: lote.precio,
        codigo: lote.codigo,
        label: `Lote ${lote.codigo}`,
        icon: lote.zona === 'Premium' ? '⭐' : lote.zona === 'Intermedia' ? '📍' : '🏘️',
        description: `Zona ${lote.zona}`,
        m2: `${lote.area} m²`,
        zona: lote.zona
      }))
    : [
        {
          value: 650000,
          label: 'Lote Estándar',
          icon: '🏡',
          description: 'Zona Estándar',
          m2: '105 m²',
          zona: 'Estándar'
        }
      ]

  const zonas = [
    { value: 'Premium', label: 'Premium', icon: '⭐', description: 'Cerca de amenidades' },
    { value: 'Intermedia', label: 'Intermedia', icon: '📍', description: 'Distancia mediana' },
    { value: 'Estándar', label: 'Estándar', icon: '🏘️', description: 'Más alejadas' }
  ]

  const tiposCredito = [
    { value: 'De la empresa', label: 'De la empresa', icon: '🏢' },
    { value: 'FOVISSSTE', label: 'FOVISSSTE', icon: '🏛️' },
    { value: 'IMSS', label: 'IMSS', icon: '🏥' },
    { value: 'INFONAVIT', label: 'INFONAVIT', icon: '🏠' },
    { value: 'Hipotecario', label: 'Hipotecario', icon: '🏦' }
  ]

  const frecuencias = [
    { value: 'Mensual', label: 'Mensual', icon: '📆' },
    { value: 'Bimestral', label: 'Bimestral', icon: '📋' },
    { value: 'Anual', label: 'Anual', icon: '📊' }
  ]

  const plazosDisponibles = [3, 4, 5, 6, 7, 8, 9, 10]

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value)
  }

  const handleClick = (field, value) => {
    console.log('Clicking button:', field, value)
    console.log('Current formData:', formData)
    onInputChange(field, value)
    console.log('After update - formData[' + field + ']:', formData[field])
  }

  return (
    <div className="space-y-6">
      {/* ========== CONTENEDOR 1: SELECCIÓN DEL TERRENO ========== */}
      <motion.div
        className="card-glass p-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        {/* Header con ícono en cuadro y botón Volver al Mapa */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 rounded-lg bg-teseo-500/20 flex items-center justify-center">
              <MapPin className="text-teseo-400" size={20} />
            </div>
            <h3 className="text-white font-semibold text-lg">Selección del Terreno</h3>
          </div>
          {onVolverMapa && (
            <motion.button
              onClick={onVolverMapa}
              className="flex items-center gap-2 px-4 py-2 bg-tech-500/20 hover:bg-tech-500/30 border border-tech-500/40 hover:border-tech-400 rounded-lg text-tech-300 hover:text-tech-200 text-sm font-medium transition-all"
              whileHover={{ scale: 1.05, x: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <Map size={16} />
              <span>Volver al Mapa</span>
            </motion.button>
          )}
        </div>

        {/* Mostrar lote pre-seleccionado si existe */}
        {loteSeleccionado && (
          <motion.div
            className="mb-4 p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-xl"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle2 size={18} className="text-emerald-400" />
              <span className="text-emerald-300 text-sm font-semibold">Lote seleccionado desde el mapa:</span>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white font-bold text-lg">{loteSeleccionado.codigo}</p>
                <p className="text-emerald-300 text-sm">{loteSeleccionado.area}m² • Zona {loteSeleccionado.zona}</p>
              </div>
              <p className="text-emerald-400 font-bold text-xl">{formatCurrency(loteSeleccionado.precio)}</p>
            </div>
          </motion.div>
        )}

        {/* Selección de Terreno - Grid dinámico según cantidad de lotes */}
        <div className={`grid gap-4 mb-6 ${terrenosDisponibles.length > 3 ? 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4' : 'grid-cols-1 md:grid-cols-2'}`}>
          {terrenosDisponibles.map((terreno) => {
            const isSelected = formData.precioFinal === terreno.value
            const isFromMap = loteSeleccionado && terreno.codigo === loteSeleccionado.codigo

            return (
              <motion.div
                key={terreno.codigo || terreno.value}
                className={`
                  card-glass-strong p-5 cursor-pointer transition-all duration-300 relative overflow-hidden
                  ${
                    isSelected
                      ? 'border-2 border-teseo-500 bg-teseo-500/20 shadow-lg shadow-teseo-500/30'
                      : 'border border-industrial-600 hover:border-teseo-400/50'
                  }
                `}
                onClick={() => {
                  onInputChange('precioFinal', terreno.value)
                  if (terreno.zona) {
                    onInputChange('zonaLote', terreno.zona)
                  }
                }}
                whileHover={{ y: -4, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.05 }}
              >
                {/* Badge si fue seleccionado desde el mapa */}
                {isFromMap && (
                  <motion.div
                    className="absolute top-2 right-2 bg-emerald-500 text-white text-[9px] font-bold px-2 py-1 rounded-full flex items-center gap-1"
                    initial={{ scale: 0, rotate: -45 }}
                    animate={{ scale: 1, rotate: 0 }}
                  >
                    <Map size={10} />
                    DESDE MAPA
                  </motion.div>
                )}

                <div className="flex items-start justify-between mb-3">
                  <div className="w-10 h-10 rounded-lg bg-industrial-600 flex items-center justify-center">
                    <span className="text-2xl">{terreno.icon}</span>
                  </div>
                  {isSelected && (
                    <motion.div
                      className="w-6 h-6 bg-teseo-500 rounded-full flex items-center justify-center"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                    >
                      <span className="text-white text-xs">✓</span>
                    </motion.div>
                  )}
                </div>
                <h3 className="text-lg font-bold text-white mb-1">{terreno.label}</h3>
                <p className="text-industrial-300 text-xs mb-2">{terreno.description}</p>
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-[10px] text-industrial-400">Superficie</p>
                    <p className="text-success-400 font-semibold text-sm">{terreno.m2}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-industrial-400">Precio</p>
                    <p className="text-lg font-bold text-teseo-400">
                      {formatCurrency(terreno.value)}
                    </p>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Enganche % - HouseCanary Style Slider */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <label className="text-industrial-200 text-sm font-medium flex items-center gap-2">
              Enganche
              <button
                className="text-industrial-400 hover:text-white transition-colors"
                onClick={() => setShowEngancheTooltip(!showEngancheTooltip)}
              >
                <Info size={14} />
              </button>
            </label>
            <div className="flex items-center gap-2">
              <span className="text-3xl font-bold bg-gradient-to-r from-emerald-400 to-success-400 bg-clip-text text-transparent">
                {formData.enganchePorcentaje}%
              </span>
              {formData.enganchePorcentaje >= 20 && formData.enganchePorcentaje <= 30 && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="flex items-center gap-1 px-2 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/30"
                >
                  <Award size={12} className="text-emerald-400" />
                  <span className="text-[10px] text-emerald-300 font-semibold">ÓPTIMO</span>
                </motion.div>
              )}
            </div>
          </div>

          {/* Info tooltip */}
          <AnimatePresence>
            {showEngancheTooltip && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mb-3 p-3 bg-blue-500/10 border border-blue-500/30 rounded-lg"
              >
                <p className="text-xs text-blue-300 flex items-start gap-2">
                  <Info size={14} className="mt-0.5 flex-shrink-0" />
                  <span>
                    El mercado recomienda <strong>20-30%</strong> de enganche para mejores tasas.
                    Promedios en Tulancingo: <strong>25%</strong>
                  </span>
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Slider Container with Floating Tooltip */}
          <div className="px-2 mb-4">
            <div className="relative pt-6">
              {/* Floating Value Tooltip */}
              <motion.div
                className="absolute -top-1 bg-gradient-to-r from-emerald-500 to-success-500 text-white px-3 py-1.5 rounded-lg text-sm font-bold shadow-lg"
                style={{ left: `calc(${((formData.enganchePorcentaje - 10) / 80) * 100}% - 20px)` }}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
              >
                {formData.enganchePorcentaje}%
                <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-success-500"></div>
              </motion.div>

              {/* Track Background with gradient zones */}
              <div className="h-4 bg-industrial-700 rounded-full relative overflow-hidden">
                {/* Zone markers */}
                <div className="absolute inset-0 flex">
                  <div className="flex-1 bg-red-500/10"></div>
                  <div className="flex-1 bg-amber-500/10"></div>
                  <div className="flex-1 bg-emerald-500/20"></div>
                  <div className="flex-1 bg-amber-500/10"></div>
                  <div className="flex-1 bg-red-500/10"></div>
                </div>

                {/* Filled Track */}
                <div
                  className="absolute top-0 left-0 h-full bg-gradient-to-r from-emerald-500 to-success-500 rounded-full transition-all duration-300 shadow-lg shadow-emerald-500/50"
                  style={{ width: `${((formData.enganchePorcentaje - 10) / 80) * 100}%` }}
                />
              </div>

              {/* Slider Input */}
              <input
                type="range"
                min="10"
                max="90"
                step="5"
                value={formData.enganchePorcentaje}
                onChange={(e) => {
                  onInputChange('enganchePorcentaje', parseInt(e.target.value))
                  setShowEngancheTooltip(true)
                }}
                onMouseEnter={() => setShowEngancheTooltip(true)}
                onMouseLeave={() => setShowEngancheTooltip(false)}
                className="absolute top-6 left-0 w-full h-4 appearance-none bg-transparent cursor-pointer slider-enganche"
              />
            </div>

            {/* Labels con comparativa de mercado */}
            <div className="flex justify-between text-xs mt-4">
              <div className="text-center">
                <div className="text-red-400">10%</div>
                <div className="text-[9px] text-industrial-500">Mínimo</div>
              </div>
              <div className="text-center relative">
                <div className="text-emerald-400 font-semibold">25%</div>
                <div className="text-[9px] text-emerald-500">Promedio</div>
                <TrendingUp size={10} className="text-emerald-400 mx-auto mt-0.5" />
              </div>
              <div className="text-center">
                <div className="text-amber-400">50%</div>
                <div className="text-[9px] text-industrial-500">Ideal</div>
              </div>
              <div className="text-center">
                <div className="text-industrial-400">90%</div>
                <div className="text-[9px] text-industrial-500">Máximo</div>
              </div>
            </div>
          </div>

          {/* Financial Summary Cards - HouseCanary style */}
          <div className="grid grid-cols-2 gap-3">
            <motion.div
              className="relative p-4 bg-gradient-to-br from-emerald-500/10 to-success-500/10 border border-emerald-500/30 rounded-xl overflow-hidden group"
              whileHover={{ scale: 1.02 }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-1">
                  <TrendingUp size={14} className="text-emerald-400" />
                  <span className="text-[10px] text-emerald-400 font-semibold uppercase tracking-wide">Enganche</span>
                </div>
                <div className="text-2xl font-bold text-white">
                  {formatCurrency((formData.precioFinal * formData.enganchePorcentaje) / 100)}
                </div>
                <div className="text-[10px] text-industrial-400 mt-1">
                  {formData.enganchePorcentaje}% del precio total
                </div>
              </div>
            </motion.div>

            <motion.div
              className="relative p-4 bg-gradient-to-br from-blue-500/10 to-tech-500/10 border border-blue-500/30 rounded-xl overflow-hidden group"
              whileHover={{ scale: 1.02 }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-1">
                  <CreditCard size={14} className="text-blue-400" />
                  <span className="text-[10px] text-blue-400 font-semibold uppercase tracking-wide">A Financiar</span>
                </div>
                <div className="text-2xl font-bold text-white">
                  {formatCurrency(formData.precioFinal - (formData.precioFinal * formData.enganchePorcentaje) / 100)}
                </div>
                <div className="text-[10px] text-industrial-400 mt-1">
                  {100 - formData.enganchePorcentaje}% del precio total
                </div>
              </div>
            </motion.div>
          </div>

          {/* Market Insight - Gamification */}
          {formData.enganchePorcentaje < 20 && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="mt-3 p-3 bg-amber-500/10 border border-amber-500/30 rounded-lg flex items-start gap-2"
            >
              <AlertCircle size={16} className="text-amber-400 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-xs text-amber-300 font-semibold">Consejo del mercado</p>
                <p className="text-xs text-amber-400/80 mt-1">
                  Un enganche mayor a 20% puede reducir tu tasa de interés hasta 2 puntos
                </p>
              </div>
            </motion.div>
          )}

          {formData.enganchePorcentaje >= 40 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mt-3 p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-lg flex items-start gap-2"
            >
              <Sparkles size={16} className="text-emerald-400 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-xs text-emerald-300 font-semibold">¡Excelente decisión!</p>
                <p className="text-xs text-emerald-400/80 mt-1">
                  Con {formData.enganchePorcentaje}% de enganche calificas para tasas preferenciales
                </p>
              </div>
            </motion.div>
          )}
        </div>

        {/* Zona del Lote - HouseCanary Style */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <label className="text-industrial-200 text-sm font-medium flex items-center gap-2">
              <MapPin size={16} />
              Zona del Lote
            </label>
            <div className="flex items-center gap-2 px-3 py-1 bg-gradient-to-r from-amber-500/20 to-orange-500/20 border border-amber-500/30 rounded-lg">
              <span className="text-sm font-bold text-white">{formData.zonaLote}</span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {zonas.map((zona) => {
              const isSelected = formData.zonaLote === zona.value

              // Factores de plusvalía por zona (mock data)
              const plusvaliaFactors = {
                'Premium': { factor: '+15%', periodo: 'anual', color: 'emerald' },
                'Intermedia': { factor: '+12%', periodo: 'anual', color: 'amber' },
                'Estándar': { factor: '+10%', periodo: 'anual', color: 'slate' }
              }

              const info = plusvaliaFactors[zona.value]

              return (
                <motion.button
                  key={zona.value}
                  type="button"
                  className={`
                    group relative card-glass-strong p-5 transition-all text-center overflow-hidden rounded-xl
                    ${isSelected
                      ? 'border-2 border-amber-500 bg-amber-500/20 shadow-lg shadow-amber-500/30'
                      : 'border border-industrial-600 hover:border-amber-400/50'
                    }
                  `}
                  onClick={(e) => {
                    e.preventDefault()
                    e.stopPropagation()
                    handleClick('zonaLote', zona.value)
                  }}
                  whileHover={{ y: -4, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {/* Hover overlay con plusvalía estimada */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center p-3 z-10">
                    <div className="text-center">
                      <p className="text-[10px] text-emerald-300 font-semibold">Plusvalía estimada</p>
                      <p className="text-sm text-white font-bold">{info.factor} {info.periodo}</p>
                    </div>
                  </div>

                  <div className="relative z-5">
                    <div className="w-12 h-12 rounded-xl bg-industrial-600/50 backdrop-blur-sm flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                      <span className="text-3xl">{zona.icon}</span>
                    </div>
                    {isSelected && (
                      <motion.div
                        className="absolute -top-1 -right-1 w-6 h-6 bg-amber-500 rounded-full flex items-center justify-center shadow-lg"
                        initial={{ scale: 0, rotate: -90 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: 'spring', stiffness: 200 }}
                      >
                        <CheckCircle2 size={12} className="text-white" />
                      </motion.div>
                    )}
                    <h3 className="font-semibold text-white text-sm mb-1">{zona.label}</h3>
                    <p className="text-xs text-industrial-400">{zona.description}</p>

                    {/* Plusvalía badge */}
                    <div className="mt-3 pt-3 border-t border-industrial-600">
                      <div className="flex items-center justify-center gap-1">
                        <TrendingUp size={10} className="text-emerald-400" />
                        <span className="text-[10px] text-emerald-400 font-semibold">{info.factor}</span>
                      </div>
                    </div>
                  </div>
                </motion.button>
              )
            })}
          </div>

          {/* Zone Summary */}
          {formData.zonaLote && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 p-4 bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/30 rounded-xl"
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center flex-shrink-0">
                  <MapPin size={18} className="text-amber-400" />
                </div>
                <div className="flex-1">
                  <p className="text-xs text-amber-300 font-semibold mb-1">Características de la zona</p>
                  <p className="text-xs text-industrial-300">
                    {formData.zonaLote === 'Premium' && 'Zona de alta plusvalía, cerca de amenidades principales, servicios completos y accesos principales.'}
                    {formData.zonaLote === 'Intermedia' && 'Zona en crecimiento con buen potencial de plusvalía, servicios disponibles y buena accesibilidad.'}
                    {formData.zonaLote === 'Estándar' && 'Zona en desarrollo inicial, mayor potencial a largo plazo, ideal para inversionistas pacientes.'}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-industrial-400">Plusvalía</p>
                  <p className="text-lg font-bold text-emerald-400">
                    {formData.zonaLote === 'Premium' ? '+15%' : formData.zonaLote === 'Intermedia' ? '+12%' : '+10%'}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>

      {/* ========== CONTENEDOR 2: CONDICIONES DEL CRÉDITO ========== */}
      <motion.div
        className="card-glass p-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        {/* Header con ícono en cuadro */}
        <div className="flex items-center space-x-2 mb-6">
          <div className="w-10 h-10 rounded-lg bg-success-500/20 flex items-center justify-center">
            <CreditCard className="text-success-400" size={20} />
          </div>
          <h3 className="text-white font-semibold text-lg">Condiciones del Crédito</h3>
        </div>

        {/* Plazo del Crédito - HouseCanary Style */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <label className="text-industrial-200 text-sm font-medium flex items-center gap-2">
              <Calendar size={16} />
              Plazo del Crédito
              <button
                className="text-industrial-400 hover:text-white transition-colors"
                onClick={() => setShowPlazoInfo(!showPlazoInfo)}
              >
                <Info size={14} />
              </button>
            </label>
            <div className="flex items-center gap-2 px-3 py-1 bg-gradient-to-r from-blue-500/20 to-tech-500/20 border border-blue-500/30 rounded-lg">
              <Calendar size={14} className="text-blue-400" />
              <span className="text-sm font-bold text-white">{formData.plazoAnios} años</span>
            </div>
          </div>

          {/* Info Panel */}
          <AnimatePresence>
            {showPlazoInfo && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mb-3 p-3 bg-blue-500/10 border border-blue-500/30 rounded-lg overflow-hidden"
              >
                <p className="text-xs text-blue-300 flex items-start gap-2">
                  <Info size={14} className="mt-0.5 flex-shrink-0" />
                  <span>
                    Plazos más cortos = pagos mayores pero menos intereses totales.
                    Promedio en Tulancingo: <strong>3-5 años</strong>
                  </span>
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Plazo Selector Grid with Payment Preview */}
          <div className="grid grid-cols-4 md:grid-cols-8 gap-2 mb-4">
            {plazosDisponibles.map((plazo) => {
              const isSelected = formData.plazoAnios === plazo
              // Cálculo aproximado de pago mensual (simplificado para preview)
              const montoFinanciar = formData.precioFinal - (formData.precioFinal * formData.enganchePorcentaje) / 100
              const tasaEstimada = 0.12 // 12% anual aproximado
              const pagoMensualEstimado = (montoFinanciar * (tasaEstimada / 12) * Math.pow(1 + tasaEstimada / 12, plazo * 12)) / (Math.pow(1 + tasaEstimada / 12, plazo * 12) - 1)

              return (
                <motion.button
                  key={plazo}
                  type="button"
                  className={`
                    relative group card-glass-strong p-3 rounded-xl font-semibold transition-all text-center overflow-hidden
                    ${isSelected
                      ? 'border-2 border-blue-500 bg-blue-500/20 text-white shadow-lg shadow-blue-500/30'
                      : 'border border-industrial-600 text-industrial-300 hover:border-blue-400/50 hover:text-white'
                    }
                  `}
                  onClick={(e) => {
                    e.preventDefault()
                    e.stopPropagation()
                    handleClick('plazoAnios', plazo)
                  }}
                  whileHover={{ scale: 1.08, y: -4 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {/* Hover Tooltip con pago estimado */}
                  <motion.div
                    className="absolute inset-x-0 -top-16 bg-gradient-to-r from-blue-500 to-tech-500 text-white px-2 py-1.5 rounded-lg text-xs font-semibold shadow-xl opacity-0 group-hover:opacity-100 transition-opacity z-20 whitespace-nowrap"
                    initial={false}
                  >
                    ~{formatCurrency(pagoMensualEstimado)}/mes
                    <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-3 border-r-3 border-t-4 border-transparent border-t-tech-500"></div>
                  </motion.div>

                  <div className="relative">
                    <div className="text-xl font-bold">{plazo}</div>
                    <div className="text-[9px] text-industrial-400 mt-0.5">años</div>
                    {isSelected && (
                      <motion.div
                        className="absolute -top-2 -right-2 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center shadow-lg"
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: 'spring' }}
                      >
                        <CheckCircle2 size={12} className="text-white" />
                      </motion.div>
                    )}
                  </div>
                </motion.button>
              )
            })}
          </div>

          {/* Comparativa de Intereses - HouseCanary style */}
          <div className="grid grid-cols-3 gap-3">
            {[3, 5, 10].map((plazo) => {
              const isSelected = formData.plazoAnios === plazo
              const montoFinanciar = formData.precioFinal - (formData.precioFinal * formData.enganchePorcentaje) / 100
              const tasaEstimada = 0.12
              const pagoMensual = (montoFinanciar * (tasaEstimada / 12) * Math.pow(1 + tasaEstimada / 12, plazo * 12)) / (Math.pow(1 + tasaEstimada / 12, plazo * 12) - 1)
              const totalPagado = pagoMensual * plazo * 12
              const totalIntereses = totalPagado - montoFinanciar

              return (
                <motion.div
                  key={plazo}
                  className={`
                    p-3 rounded-xl border transition-all cursor-pointer
                    ${isSelected
                      ? 'bg-gradient-to-br from-blue-500/20 to-tech-500/20 border-blue-500/50'
                      : 'bg-industrial-800/30 border-industrial-700 hover:border-blue-500/30'
                    }
                  `}
                  onClick={() => handleClick('plazoAnios', plazo)}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-industrial-300">{plazo} años</span>
                    {totalIntereses < montoFinanciar * 0.3 && (
                      <Award size={12} className="text-emerald-400" />
                    )}
                  </div>
                  <div className="text-sm font-bold text-white mb-1">
                    {formatCurrency(pagoMensual)}<span className="text-[10px] text-industrial-400">/mes</span>
                  </div>
                  <div className="flex items-center gap-1">
                    {totalIntereses > montoFinanciar * 0.5 ? (
                      <TrendingUp size={10} className="text-red-400" />
                    ) : (
                      <TrendingDown size={10} className="text-emerald-400" />
                    )}
                    <span className="text-[9px] text-industrial-400">
                      Intereses: {formatCurrency(totalIntereses)}
                    </span>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Frecuencia de Pago - HouseCanary Style */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <label className="text-industrial-200 text-sm font-medium flex items-center gap-2">
              <Repeat size={16} />
              Frecuencia de Pago
              <button
                className="text-industrial-400 hover:text-white transition-colors"
                onClick={() => setShowFrecuenciaInfo(!showFrecuenciaInfo)}
              >
                <Info size={14} />
              </button>
            </label>
            <div className="flex items-center gap-2 px-3 py-1 bg-gradient-to-r from-violet-500/20 to-purple-500/20 border border-violet-500/30 rounded-lg">
              <Repeat size={14} className="text-violet-400" />
              <span className="text-sm font-bold text-white">{formData.frecuenciaPago}</span>
            </div>
          </div>

          {/* Info Panel */}
          <AnimatePresence>
            {showFrecuenciaInfo && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mb-3 p-3 bg-violet-500/10 border border-violet-500/30 rounded-lg overflow-hidden"
              >
                <p className="text-xs text-violet-300 flex items-start gap-2">
                  <Info size={14} className="mt-0.5 flex-shrink-0" />
                  <span>
                    <strong>Mensual</strong> es la opción más común y facilita el control de flujo de efectivo.
                    <strong className="ml-1">Anual</strong> reduce el número total de pagos pero requiere mayor liquidez.
                  </span>
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Frecuencia Selector Grid with Payment Preview */}
          <div className="grid grid-cols-3 gap-3 mb-4">
            {frecuencias.map((frec) => {
              const isSelected = formData.frecuenciaPago === frec.value

              // Cálculo de pagos por frecuencia
              const montoFinanciar = formData.precioFinal - (formData.precioFinal * formData.enganchePorcentaje) / 100
              const tasaAnual = 0.12
              const añosPlazo = formData.plazoAnios

              // Frecuencias: Mensual=12, Bimestral=6, Anual=1
              const pagosPorAño = frec.value === 'Mensual' ? 12 : frec.value === 'Bimestral' ? 6 : 1
              const totalPagos = pagosPorAño * añosPlazo
              const tasaPorPeriodo = tasaAnual / pagosPorAño

              const pagoPorPeriodo = (montoFinanciar * tasaPorPeriodo * Math.pow(1 + tasaPorPeriodo, totalPagos)) /
                                     (Math.pow(1 + tasaPorPeriodo, totalPagos) - 1)

              return (
                <motion.button
                  key={frec.value}
                  type="button"
                  className={`
                    group relative card-glass-strong p-4 text-center transition-all rounded-xl overflow-hidden
                    ${isSelected
                      ? 'border-2 border-violet-500 bg-violet-500/20 shadow-lg shadow-violet-500/30'
                      : 'border border-industrial-600 hover:border-violet-400/50'
                    }
                  `}
                  onClick={(e) => {
                    e.preventDefault()
                    e.stopPropagation()
                    handleClick('frecuenciaPago', frec.value)
                  }}
                  whileHover={{ scale: 1.05, y: -4 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {/* Hover Tooltip con pago estimado */}
                  <motion.div
                    className="absolute inset-x-0 -top-20 bg-gradient-to-r from-violet-500 to-purple-500 text-white px-3 py-2 rounded-lg text-xs font-semibold shadow-xl opacity-0 group-hover:opacity-100 transition-opacity z-20"
                    initial={false}
                  >
                    <div className="text-center">
                      <div className="text-sm font-bold">{formatCurrency(pagoPorPeriodo)}</div>
                      <div className="text-[9px] text-violet-200">por pago</div>
                      <div className="text-[9px] text-violet-200 mt-1">{totalPagos} pagos totales</div>
                    </div>
                    <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-3 border-r-3 border-t-4 border-transparent border-t-purple-500"></div>
                  </motion.div>

                  <div className="relative">
                    <div className="w-12 h-12 rounded-xl bg-industrial-600/50 backdrop-blur-sm flex items-center justify-center mx-auto mb-2 group-hover:scale-110 transition-transform">
                      <span className="text-3xl">{frec.icon}</span>
                    </div>
                    {isSelected && (
                      <motion.div
                        className="absolute -top-1 -right-1 w-6 h-6 bg-violet-500 rounded-full flex items-center justify-center shadow-lg"
                        initial={{ scale: 0, rotate: -90 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: 'spring', stiffness: 200 }}
                      >
                        <CheckCircle2 size={12} className="text-white" />
                      </motion.div>
                    )}
                  </div>
                  <span className="text-white font-semibold text-sm">{frec.label}</span>
                  <div className="text-[10px] text-industrial-400 mt-1">
                    {totalPagos} pagos
                  </div>
                </motion.button>
              )
            })}
          </div>

          {/* Comparativa de Frecuencias - Total a Pagar */}
          <div className="grid grid-cols-3 gap-3">
            {frecuencias.map((frec) => {
              const isSelected = formData.frecuenciaPago === frec.value
              const montoFinanciar = formData.precioFinal - (formData.precioFinal * formData.enganchePorcentaje) / 100
              const tasaAnual = 0.12
              const añosPlazo = formData.plazoAnios

              const pagosPorAño = frec.value === 'Mensual' ? 12 : frec.value === 'Bimestral' ? 6 : 1
              const totalPagos = pagosPorAño * añosPlazo
              const tasaPorPeriodo = tasaAnual / pagosPorAño

              const pagoPorPeriodo = (montoFinanciar * tasaPorPeriodo * Math.pow(1 + tasaPorPeriodo, totalPagos)) /
                                     (Math.pow(1 + tasaPorPeriodo, totalPagos) - 1)
              const totalAPagar = pagoPorPeriodo * totalPagos
              const totalIntereses = totalAPagar - montoFinanciar

              return (
                <motion.div
                  key={frec.value}
                  className={`
                    p-3 rounded-xl border transition-all cursor-pointer
                    ${isSelected
                      ? 'bg-gradient-to-br from-violet-500/20 to-purple-500/20 border-violet-500/50'
                      : 'bg-industrial-800/30 border-industrial-700 hover:border-violet-500/30'
                    }
                  `}
                  onClick={() => handleClick('frecuenciaPago', frec.value)}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-industrial-300">{frec.label}</span>
                    {frec.value === 'Mensual' && (
                      <Award size={12} className="text-emerald-400" />
                    )}
                  </div>
                  <div className="text-xs font-bold text-white mb-1">
                    Total: {formatCurrency(totalAPagar)}
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="text-[9px] text-industrial-400">
                      Intereses: {formatCurrency(totalIntereses)}
                    </span>
                  </div>
                  <div className="mt-2 pt-2 border-t border-industrial-600">
                    <div className="text-[9px] text-violet-400">
                      {formatCurrency(pagoPorPeriodo)} × {totalPagos}
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* Selected Frequency Summary */}
          {formData.frecuenciaPago && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 p-4 bg-gradient-to-r from-violet-500/10 to-purple-500/10 border border-violet-500/30 rounded-xl"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-violet-500/20 flex items-center justify-center">
                    <Repeat size={18} className="text-violet-400" />
                  </div>
                  <div>
                    <p className="text-xs text-violet-300 font-semibold">Frecuencia seleccionada</p>
                    <p className="text-sm text-white font-bold">{formData.frecuenciaPago}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs text-industrial-400">
                    {formData.frecuenciaPago === 'Mensual' ? '12' : formData.frecuenciaPago === 'Bimestral' ? '6' : '1'} pagos/año
                  </p>
                  <p className="text-sm font-bold text-violet-400">
                    {formData.frecuenciaPago === 'Mensual' ? formData.plazoAnios * 12 :
                     formData.frecuenciaPago === 'Bimestral' ? formData.plazoAnios * 6 :
                     formData.plazoAnios} pagos totales
                  </p>
                </div>
              </div>

              {/* Ventajas según frecuencia */}
              <div className="mt-3 pt-3 border-t border-violet-500/20">
                <div className="flex items-start gap-2">
                  <Sparkles size={14} className="text-violet-400 mt-0.5 flex-shrink-0" />
                  <p className="text-xs text-violet-300">
                    {formData.frecuenciaPago === 'Mensual' && '✓ Fácil de presupuestar • Control mensual del gasto'}
                    {formData.frecuenciaPago === 'Bimestral' && '✓ Menos transacciones • Balance entre liquidez y control'}
                    {formData.frecuenciaPago === 'Anual' && '✓ Menos pagos totales • Ideal si tienes liquidez anual'}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </div>

        {/* Tipo de Crédito - HouseCanary with Rate Comparison */}
        <div>
          <label className="block text-industrial-200 text-sm font-medium mb-4">
            Tipo de Crédito
          </label>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {tiposCredito.map((tipo) => {
              const isSelected = formData.tipoCredito === tipo.value

              // Tasas estimadas por tipo (mock data)
              const tasasEstimadas = {
                'De la empresa': { tasa: '9.5%', ventaja: 'Más flexible', color: 'emerald' },
                'FOVISSSTE': { tasa: '10.5%', ventaja: 'Gobierno', color: 'blue' },
                'IMSS': { tasa: '11%', ventaja: 'Seguro', color: 'cyan' },
                'INFONAVIT': { tasa: '10%', ventaja: 'Accesible', color: 'violet' },
                'Hipotecario': { tasa: '12%', ventaja: 'Tradicional', color: 'amber' }
              }

              const info = tasasEstimadas[tipo.value]

              return (
                <motion.button
                  key={tipo.value}
                  type="button"
                  className={`
                    group relative card-glass-strong p-4 text-center transition-all overflow-hidden
                    ${isSelected
                      ? `border-2 border-${info.color}-500 bg-${info.color}-500/20 shadow-lg shadow-${info.color}-500/30`
                      : 'border border-industrial-600 hover:border-tech-400/50'
                    }
                  `}
                  onClick={(e) => {
                    e.preventDefault()
                    e.stopPropagation()
                    handleClick('tipoCredito', tipo.value)
                  }}
                  whileHover={{ y: -4, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {/* Hover Info Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center p-3 z-10">
                    <div className="text-center">
                      <p className="text-[10px] text-emerald-300 font-semibold">{info.ventaja}</p>
                      <p className="text-xs text-white font-bold">Tasa: {info.tasa}</p>
                    </div>
                  </div>

                  <div className="relative z-5">
                    <div className="w-12 h-12 rounded-xl bg-industrial-600/50 backdrop-blur-sm flex items-center justify-center mx-auto mb-2 group-hover:scale-110 transition-transform">
                      <span className="text-3xl">{tipo.icon}</span>
                    </div>
                    {isSelected && (
                      <motion.div
                        className={`absolute top-0 right-0 w-6 h-6 bg-${info.color}-500 rounded-full flex items-center justify-center shadow-lg`}
                        initial={{ scale: 0, rotate: -90 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: 'spring', stiffness: 200 }}
                      >
                        <Sparkles size={12} className="text-white" />
                      </motion.div>
                    )}
                  </div>
                  <h3 className="font-semibold text-white text-xs leading-tight">{tipo.label}</h3>
                </motion.button>
              )
            })}
          </div>

          {/* Comparativa rápida de tasas seleccionadas */}
          {formData.tipoCredito && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 p-4 bg-gradient-to-r from-blue-500/10 to-tech-500/10 border border-blue-500/30 rounded-xl"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
                    <Info size={18} className="text-blue-400" />
                  </div>
                  <div>
                    <p className="text-xs text-blue-300 font-semibold">Crédito seleccionado</p>
                    <p className="text-sm text-white font-bold">{formData.tipoCredito}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs text-industrial-400">Tasa estimada</p>
                  <p className="text-xl font-bold text-emerald-400">
                    {formData.tipoCredito === 'De la empresa' ? '9.5%' :
                     formData.tipoCredito === 'FOVISSSTE' ? '10.5%' :
                     formData.tipoCredito === 'IMSS' ? '11%' :
                     formData.tipoCredito === 'INFONAVIT' ? '10%' : '12%'}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>

      {/* Info Box */}
      <motion.div
        className="bg-tech-500/10 border border-tech-500/30 rounded-xl p-4 flex items-start space-x-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        <div className="text-tech-400 text-xl">ℹ️</div>
        <div className="text-sm text-industrial-200">
          <strong className="text-white">Nota:</strong> Los valores predeterminados están basados en
          promedios del mercado en Tulancingo. Ajusta según tus necesidades específicas.
        </div>
      </motion.div>

    </div>
  )
}
