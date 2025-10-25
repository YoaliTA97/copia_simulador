import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { User, DollarSign, FileCheck, UserCircle, Phone, Mail, MapPin, Info, Award, CheckCircle2, TrendingUp, AlertCircle } from 'lucide-react'
import { PONDERACIONES } from '../../../lib/modeloRiesgo'

export default function Step2_Profile({ formData, onInputChange }) {
  const [focusedField, setFocusedField] = useState(null)
  // Mapeo de emoticons únicos para cada rango de edad
  const edadEmoticons = {
    '18-22': '🧒',
    '23-27': '👨',
    '28-32': '👔',
    '33-37': '💼',
    '38-42': '👨‍💼',
    '43-47': '🎯',
    '48-52': '🏆',
    '53-57': '📈',
    '58-62': '🌟',
    '63-67': '👴',
    '68-72': '🏡',
    '73-77': '🌅',
    'Más de 77': '🌺'
  }

  // Mapeo de emoticons únicos para cada rango de ingresos
  const ingresosEmoticons = {
    'Menos de 10K': '💵',
    '10-15K': '💸',
    '15-20K': '💰',
    '20-25K': '💳',
    '25-30K': '💎',
    '30-35K': '🏦',
    '35-40K': '💴',
    '40-45K': '🤑',
    '45-50K': '💷',
    '50-55K': '🏆',
    '55-60K': '👑',
    '60-65K': '💲',
    '65-70K': '💹',
    '70-75K': '🌟',
    'Más de 75K': '🚀'
  }

  // Obtener rangos de edad del modelo con emoticons únicos
  const rangoEdades = Object.keys(PONDERACIONES.edad).map(rango => ({
    value: rango,
    label: rango,
    icon: edadEmoticons[rango] || '📅'
  }))

  // Obtener rangos de ingresos del modelo con emoticons únicos
  const rangoIngresos = Object.keys(PONDERACIONES.rangoIngresos).map(rango => ({
    value: rango,
    label: rango,
    icon: ingresosEmoticons[rango] || '💰'
  }))

  // Tipos de ingreso del modelo
  const tiposIngreso = Object.keys(PONDERACIONES.tipoIngreso).map(tipo => ({
    value: tipo,
    label: tipo,
    icon: tipo.includes('100') ? '💯' : tipo.includes('75') ? '🟢' : tipo.includes('50') ? '📋' : tipo.includes('25') ? '📄' : '💼',
    description: tipo.includes('100') ? 'Muy bajo riesgo' : tipo.includes('75') ? 'Bajo riesgo' : tipo.includes('50') ? 'Riesgo moderado' : tipo.includes('25') ? 'Riesgo alto' : 'Riesgo muy alto'
  }))

  return (
    <div className="space-y-6">
      {/* ========== CONTENEDOR 0: INFORMACIÓN DEL CLIENTE ========== */}
      <motion.div
        className="card-glass p-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
      >
        {/* Header con ícono en cuadro */}
        <div className="flex items-center space-x-2 mb-6">
          <div className="w-10 h-10 rounded-lg bg-teseo-500/20 flex items-center justify-center">
            <UserCircle className="text-teseo-400" size={20} />
          </div>
          <h3 className="text-white font-semibold text-lg">Información del Cliente</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Nombre del Cliente - HouseCanary Style */}
          <div className="relative">
            <label className="block text-industrial-200 text-sm font-medium mb-2 flex items-center gap-2">
              <UserCircle size={14} />
              Nombre del Cliente <span className="text-warning-400">*</span>
              {formData.nombreCliente && formData.nombreCliente.length >= 3 && (
                <CheckCircle2 size={14} className="text-emerald-400" />
              )}
            </label>
            <div className="relative">
              <input
                type="text"
                placeholder="Ej. María González"
                value={formData.nombreCliente}
                onChange={(e) => onInputChange('nombreCliente', e.target.value)}
                onFocus={() => setFocusedField('nombre')}
                onBlur={() => setFocusedField(null)}
                className={`
                  input-field pr-10 transition-all
                  ${focusedField === 'nombre' ? 'ring-2 ring-teseo-500/50 border-teseo-500' : ''}
                  ${formData.nombreCliente && formData.nombreCliente.length >= 3 ? 'border-emerald-500/50' : ''}
                `}
              />
              {formData.nombreCliente && formData.nombreCliente.length >= 3 && (
                <div className="absolute right-3 top-1/2 -translate-y-1/2">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="text-emerald-400"
                  >
                    <CheckCircle2 size={18} />
                  </motion.div>
                </div>
              )}
            </div>
            <AnimatePresence>
              {focusedField === 'nombre' && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="mt-2 p-2 bg-blue-500/10 border border-blue-500/30 rounded-lg"
                >
                  <p className="text-xs text-blue-300 flex items-start gap-2">
                    <Info size={12} className="mt-0.5" />
                    <span>Ingresa el nombre completo del solicitante del crédito</span>
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Agente Inmobiliario - HouseCanary Style */}
          <div className="relative">
            <label className="block text-industrial-200 text-sm font-medium mb-2 flex items-center gap-2">
              <User size={14} />
              Agente Inmobiliario
              {formData.agenteInmobiliario && (
                <CheckCircle2 size={14} className="text-blue-400" />
              )}
            </label>
            <div className="relative">
              <input
                type="text"
                placeholder="Ej. Julián González"
                value={formData.agenteInmobiliario}
                onChange={(e) => onInputChange('agenteInmobiliario', e.target.value)}
                onFocus={() => setFocusedField('agente')}
                onBlur={() => setFocusedField(null)}
                className={`
                  input-field pr-10 transition-all
                  ${focusedField === 'agente' ? 'ring-2 ring-blue-500/50 border-blue-500' : ''}
                  ${formData.agenteInmobiliario ? 'border-blue-500/50' : ''}
                `}
              />
              {formData.agenteInmobiliario && (
                <div className="absolute right-3 top-1/2 -translate-y-1/2">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="text-blue-400"
                  >
                    <CheckCircle2 size={18} />
                  </motion.div>
                </div>
              )}
            </div>
            <AnimatePresence>
              {focusedField === 'agente' && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="mt-2 p-2 bg-blue-500/10 border border-blue-500/30 rounded-lg"
                >
                  <p className="text-xs text-blue-300 flex items-start gap-2">
                    <Info size={12} className="mt-0.5" />
                    <span>Nombre del agente que gestiona esta venta (opcional)</span>
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Teléfono - HouseCanary Style */}
          <div className="relative">
            <label className="block text-industrial-200 text-sm font-medium mb-2 flex items-center gap-2">
              <Phone size={14} />
              Teléfono
              {formData.telefono && formData.telefono.length >= 10 && (
                <CheckCircle2 size={14} className="text-emerald-400" />
              )}
            </label>
            <div className="relative">
              <input
                type="tel"
                placeholder="55 1234 5678"
                value={formData.telefono}
                onChange={(e) => onInputChange('telefono', e.target.value)}
                onFocus={() => setFocusedField('telefono')}
                onBlur={() => setFocusedField(null)}
                className={`
                  input-field pr-10 transition-all
                  ${focusedField === 'telefono' ? 'ring-2 ring-violet-500/50 border-violet-500' : ''}
                  ${formData.telefono && formData.telefono.length >= 10 ? 'border-emerald-500/50' : ''}
                `}
              />
              {formData.telefono && formData.telefono.length >= 10 && (
                <div className="absolute right-3 top-1/2 -translate-y-1/2">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="text-emerald-400"
                  >
                    <CheckCircle2 size={18} />
                  </motion.div>
                </div>
              )}
            </div>
            <AnimatePresence>
              {focusedField === 'telefono' && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="mt-2 p-2 bg-violet-500/10 border border-violet-500/30 rounded-lg"
                >
                  <p className="text-xs text-violet-300 flex items-start gap-2">
                    <Info size={12} className="mt-0.5" />
                    <span>Número de contacto del cliente (10 dígitos)</span>
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Email - HouseCanary Style */}
          <div className="relative">
            <label className="block text-industrial-200 text-sm font-medium mb-2 flex items-center gap-2">
              <Mail size={14} />
              Email
              {formData.email && formData.email.includes('@') && formData.email.includes('.') && (
                <CheckCircle2 size={14} className="text-emerald-400" />
              )}
            </label>
            <div className="relative">
              <input
                type="email"
                placeholder="contacto@empresa.com"
                value={formData.email}
                onChange={(e) => onInputChange('email', e.target.value)}
                onFocus={() => setFocusedField('email')}
                onBlur={() => setFocusedField(null)}
                className={`
                  input-field pr-10 transition-all
                  ${focusedField === 'email' ? 'ring-2 ring-cyan-500/50 border-cyan-500' : ''}
                  ${formData.email && formData.email.includes('@') && formData.email.includes('.') ? 'border-emerald-500/50' : ''}
                `}
              />
              {formData.email && formData.email.includes('@') && formData.email.includes('.') && (
                <div className="absolute right-3 top-1/2 -translate-y-1/2">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="text-emerald-400"
                  >
                    <CheckCircle2 size={18} />
                  </motion.div>
                </div>
              )}
            </div>
            <AnimatePresence>
              {focusedField === 'email' && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="mt-2 p-2 bg-cyan-500/10 border border-cyan-500/30 rounded-lg"
                >
                  <p className="text-xs text-cyan-300 flex items-start gap-2">
                    <Info size={12} className="mt-0.5" />
                    <span>Correo electrónico para envío de documentación</span>
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Ciudad - HouseCanary Style */}
          <div className="md:col-span-2 relative">
            <label className="block text-industrial-200 text-sm font-medium mb-2 flex items-center gap-2">
              <MapPin size={14} />
              Ciudad de Origen
              {formData.ciudad && (
                <CheckCircle2 size={14} className="text-amber-400" />
              )}
            </label>
            <div className="relative">
              <input
                type="text"
                placeholder="Ej. Tulancingo, Hidalgo"
                value={formData.ciudad}
                onChange={(e) => onInputChange('ciudad', e.target.value)}
                onFocus={() => setFocusedField('ciudad')}
                onBlur={() => setFocusedField(null)}
                className={`
                  input-field pr-10 transition-all
                  ${focusedField === 'ciudad' ? 'ring-2 ring-amber-500/50 border-amber-500' : ''}
                  ${formData.ciudad ? 'border-amber-500/50' : ''}
                `}
              />
              {formData.ciudad && (
                <div className="absolute right-3 top-1/2 -translate-y-1/2">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="text-amber-400"
                  >
                    <CheckCircle2 size={18} />
                  </motion.div>
                </div>
              )}
            </div>
            <AnimatePresence>
              {focusedField === 'ciudad' && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="mt-2 p-2 bg-amber-500/10 border border-amber-500/30 rounded-lg"
                >
                  <p className="text-xs text-amber-300 flex items-start gap-2">
                    <Info size={12} className="mt-0.5" />
                    <span>Ciudad de residencia del cliente</span>
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Completion Progress */}
        {(formData.nombreCliente || formData.telefono || formData.email || formData.ciudad || formData.agenteInmobiliario) && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 p-4 bg-gradient-to-r from-emerald-500/10 to-blue-500/10 border border-emerald-500/30 rounded-xl"
          >
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs text-emerald-300 font-semibold flex items-center gap-2">
                <Award size={14} />
                Progreso del Perfil
              </p>
              <span className="text-sm font-bold text-white">
                {[formData.nombreCliente, formData.telefono, formData.email, formData.ciudad, formData.agenteInmobiliario].filter(Boolean).length}/5
              </span>
            </div>
            <div className="h-2 bg-industrial-700 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-emerald-500 to-blue-500"
                initial={{ width: 0 }}
                animate={{
                  width: `${([formData.nombreCliente, formData.telefono, formData.email, formData.ciudad, formData.agenteInmobiliario].filter(Boolean).length / 5) * 100}%`
                }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </motion.div>
        )}
      </motion.div>

      {/* ========== CONTENEDOR 1: RANGO DE EDAD ========== */}
      <motion.div
        className="card-glass p-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        {/* Header con ícono en cuadro */}
        <div className="flex items-center space-x-2 mb-6">
          <div className="w-10 h-10 rounded-lg bg-tech-500/20 flex items-center justify-center">
            <User className="text-tech-400" size={20} />
          </div>
          <h3 className="text-white font-semibold text-lg">Rango de Edad</h3>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {rangoEdades.map((edad, index) => {
            const isSelected = formData.rangoEdad === edad.value
            const buttonClasses = isSelected
              ? 'card-glass-strong p-4 cursor-pointer transition-all text-center border-2 border-tech-500 bg-tech-500/20 scale-105'
              : 'card-glass-strong p-4 cursor-pointer transition-all text-center border border-industrial-600 hover:border-tech-400/50'

            return (
              <motion.button
                key={edad.value}
                className={buttonClasses}
                onClick={() => onInputChange('rangoEdad', edad.value)}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.05 * index }}
              >
                <div className="relative">
                  <div className="w-10 h-10 rounded-lg bg-industrial-600 flex items-center justify-center mx-auto mb-2">
                    <span className="text-2xl">{edad.icon}</span>
                  </div>
                  {isSelected && (
                    <motion.div
                      className="absolute -top-1 -right-1 w-5 h-5 bg-tech-500 rounded-full flex items-center justify-center"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                    >
                      <span className="text-white text-xs">✓</span>
                    </motion.div>
                  )}
                </div>
                <h3 className="font-semibold text-white text-sm">{edad.label}</h3>
              </motion.button>
            )
          })}
        </div>

        <p className="text-xs text-industrial-400 mt-4 text-center">
          Edad seleccionada: <span className="text-white font-semibold">{formData.rangoEdad}</span>
        </p>
      </motion.div>

      {/* ========== CONTENEDOR 2: INGRESOS MENSUALES ========== */}
      <motion.div
        className="card-glass p-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        {/* Header con ícono en cuadro */}
        <div className="flex items-center space-x-2 mb-6">
          <div className="w-10 h-10 rounded-lg bg-success-500/20 flex items-center justify-center">
            <DollarSign className="text-success-400" size={20} />
          </div>
          <h3 className="text-white font-semibold text-lg">Ingresos Mensuales</h3>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
          {rangoIngresos.map((ingreso, index) => {
            // Color según rango
            const isHighIncome = ingreso.value.includes('75K') || ingreso.value.includes('Más')
            const isMediumIncome = ingreso.value.includes('50') || ingreso.value.includes('60') || ingreso.value.includes('70')
            const isLowIncome = ingreso.value.includes('Menos') || ingreso.value.includes('10-15')

            const borderColor = isHighIncome
              ? 'border-success-500'
              : isMediumIncome
              ? 'border-warning-500'
              : isLowIncome
              ? 'border-red-500'
              : 'border-tech-500'

            const bgColor = isHighIncome
              ? 'bg-success-500/20'
              : isMediumIncome
              ? 'bg-warning-500/20'
              : isLowIncome
              ? 'bg-red-500/20'
              : 'bg-tech-500/20'

            const isSelected = formData.rangoIngresos === ingreso.value
            const buttonClasses = isSelected
              ? `card-glass-strong p-4 cursor-pointer transition-all text-center border-2 ${borderColor} ${bgColor} scale-105`
              : 'card-glass-strong p-4 cursor-pointer transition-all text-center border border-industrial-600 hover:border-success-400/50'

            return (
              <motion.button
                key={ingreso.value}
                className={buttonClasses}
                onClick={() => onInputChange('rangoIngresos', ingreso.value)}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.05 * index }}
              >
                <div className="relative">
                  <div className="w-10 h-10 rounded-lg bg-industrial-600 flex items-center justify-center mx-auto mb-2">
                    <span className="text-2xl">{ingreso.icon}</span>
                  </div>
                  {isSelected && (
                    <motion.div
                      className={`absolute -top-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center ${
                        isHighIncome
                          ? 'bg-success-500'
                          : isMediumIncome
                          ? 'bg-warning-500'
                          : isLowIncome
                          ? 'bg-red-500'
                          : 'bg-tech-500'
                      }`}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                    >
                      <span className="text-white text-xs">✓</span>
                    </motion.div>
                  )}
                </div>
                <h3 className="font-semibold text-white text-sm">{ingreso.label}</h3>
              </motion.button>
            )
          })}
        </div>

        <p className="text-xs text-industrial-400 mt-4 text-center">
          Ingreso seleccionado: <span className="text-white font-semibold">{formData.rangoIngresos}</span>
        </p>
      </motion.div>

      {/* ========== CONTENEDOR 3: COMPROBABILIDAD DE INGRESOS ========== */}
      <motion.div
        className="card-glass p-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        {/* Header con ícono en cuadro */}
        <div className="flex items-center space-x-2 mb-6">
          <div className="w-10 h-10 rounded-lg bg-warning-500/20 flex items-center justify-center">
            <FileCheck className="text-warning-400" size={20} />
          </div>
          <h3 className="text-white font-semibold text-lg">Comprobabilidad de Ingresos</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {tiposIngreso.map((tipo, index) => {
            const isSelected = formData.tipoIngreso === tipo.value
            const buttonClasses = isSelected
              ? 'card-glass-strong p-6 cursor-pointer transition-all border-2 border-warning-500 bg-warning-500/20 scale-105'
              : 'card-glass-strong p-6 cursor-pointer transition-all border border-industrial-600 hover:border-warning-400/50'

            return (
              <motion.button
                key={tipo.value}
                className={buttonClasses}
                onClick={() => onInputChange('tipoIngreso', tipo.value)}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 * index }}
              >
                <div className="flex items-start space-x-3">
                  <div className="relative">
                    <div className="w-12 h-12 rounded-lg bg-industrial-600 flex items-center justify-center flex-shrink-0">
                      <span className="text-3xl">{tipo.icon}</span>
                    </div>
                    {isSelected && (
                      <motion.div
                        className="absolute -top-1 -right-1 w-5 h-5 bg-warning-500 rounded-full flex items-center justify-center"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                      >
                        <span className="text-white text-xs">✓</span>
                      </motion.div>
                    )}
                  </div>
                  <div className="flex-1 text-left">
                    <h3 className="font-semibold text-white mb-1">{tipo.label}</h3>
                    <p className="text-xs text-industrial-300">{tipo.description}</p>
                  </div>
                </div>
              </motion.button>
            )
          })}
        </div>

        <p className="text-xs text-industrial-400 mt-4 text-center">
          Tipo seleccionado: <span className="text-white font-semibold">{formData.tipoIngreso}</span>
        </p>
      </motion.div>

      {/* Info Box */}
      <motion.div
        className="bg-teseo-500/10 border border-teseo-500/30 rounded-xl p-4 flex items-start space-x-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <div className="text-teseo-400 text-xl">💡</div>
        <div className="text-sm text-industrial-200">
          <strong className="text-white">Tip:</strong> La comprobabilidad de ingresos afecta
          significativamente tu evaluación de riesgo. Ingresos más comprobables resultan en mejores
          condiciones crediticias.
        </div>
      </motion.div>
    </div>
  )
}
