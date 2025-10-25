import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  MapPin,
  Home,
  Trees,
  CheckCircle,
  XCircle,
  DollarSign,
  Ruler,
  X
} from 'lucide-react'

export default function MapaTerrenos({ onLoteSelect }) {
  const [loteSeleccionado, setLoteSeleccionado] = useState(null)
  const [dialogAbierto, setDialogAbierto] = useState(false)

  // Datos de los lotes basados en la imagen proporcionada
  const lotesData = {
    // Fila superior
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

    // Fila inferior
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

  const getEstadoColor = (estado) => {
    switch (estado) {
      case 'disponible':
        return 'bg-gradient-to-br from-emerald-500/20 to-emerald-600/30 hover:from-emerald-500/30 hover:to-emerald-600/40 border-emerald-500/60 hover:border-emerald-400 shadow-xl shadow-emerald-500/30 hover:shadow-emerald-400/50'
      case 'vendido':
        return 'bg-gradient-to-br from-slate-500/15 to-slate-600/25 border-slate-500/40 shadow-md'
      case 'no_disponible':
        return 'bg-gradient-to-br from-industrial-700/30 to-industrial-800/40 border-industrial-600/50 cursor-not-allowed opacity-50'
      case 'amenidad':
        return 'bg-gradient-to-br from-violet-500/20 to-violet-600/30 border-violet-500/50 shadow-lg shadow-violet-500/20'
      default:
        return 'bg-industrial-700'
    }
  }

  const getEstadoTexto = (estado) => {
    switch (estado) {
      case 'disponible':
        return 'DISPONIBLE'
      case 'vendido':
        return 'VENDIDO'
      case 'no_disponible':
        return 'NO DISPONIBLE'
      case 'amenidad':
        return 'AMENIDAD'
      default:
        return 'DESCONOCIDO'
    }
  }

  const getEstadoTextColor = (estado) => {
    switch (estado) {
      case 'disponible':
        return 'text-emerald-200'
      case 'vendido':
        return 'text-slate-400'
      case 'no_disponible':
        return 'text-industrial-500'
      case 'amenidad':
        return 'text-violet-300'
      default:
        return 'text-white'
    }
  }

  const getEstadoBadgeColor = (estado) => {
    switch (estado) {
      case 'disponible':
        return 'bg-emerald-500/90 text-white'
      case 'vendido':
        return 'bg-slate-500/90 text-white'
      case 'no_disponible':
        return 'bg-industrial-600/90 text-industrial-300'
      case 'amenidad':
        return 'bg-violet-500/90 text-white'
      default:
        return 'bg-industrial-700 text-white'
    }
  }

  const getEstadoIcon = (estado) => {
    switch (estado) {
      case 'disponible':
        return <Home className="h-4 w-4" />
      case 'vendido':
        return <CheckCircle className="h-4 w-4" />
      case 'no_disponible':
        return <XCircle className="h-4 w-4" />
      case 'amenidad':
        return <Trees className="h-4 w-4" />
      default:
        return <XCircle className="h-4 w-4" />
    }
  }

  const getZonaBadgeColor = (zona) => {
    switch (zona) {
      case 'Premium':
        return 'bg-teseo-500/20 text-teseo-300 border-teseo-500/30'
      case 'Intermedia':
        return 'bg-tech-500/20 text-tech-300 border-tech-500/30'
      case 'Estándar':
        return 'bg-industrial-500/20 text-industrial-300 border-industrial-500/30'
      default:
        return 'bg-industrial-500/20 text-industrial-300 border-industrial-500/30'
    }
  }

  const handleLoteClick = (codigoLote, loteInfo) => {
    if (loteInfo.estado === 'amenidad') return

    setLoteSeleccionado({ codigo: codigoLote, ...loteInfo })
    setDialogAbierto(true)
  }

  const handleSeleccionarLote = () => {
    if (loteSeleccionado && onLoteSelect) {
      onLoteSelect({
        codigo: loteSeleccionado.codigo,
        precio: loteSeleccionado.precio,
        zona: loteSeleccionado.zona,
        area: loteSeleccionado.area
      })
    }
    setDialogAbierto(false)
  }

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  // Organizar lotes por filas
  const filaSuperior = [
    'L28 MZA15', 'L27 MZA15', 'L26 MZA15', 'L25 MZA15', 'L24 MZA15',
    'L23 MZA15', 'L22 MZA15', 'L21 MZA15', 'L20 M15', 'L19 M15'
  ]

  const filaInferior = [
    'L10 M16', 'L11 M16', 'L12 M16', 'L13 M16', 'L14 M16',
    'L15 M16', 'L16 M16', 'L17 M16', 'L18 M16', 'L19 M16'
  ]

  const lotesDisponibles = Object.entries(lotesData).filter(([_, lote]) => lote.estado === 'disponible').length
  const lotesVendidos = Object.entries(lotesData).filter(([_, lote]) => lote.estado === 'vendido').length

  return (
    <div className="space-y-6">
      {/* Main Card */}
      <motion.div
        className="dashboard-panel"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {/* Header */}
        <div className="flex items-center mb-6">
          <MapPin className="text-teseo-400 mr-3" size={28} />
          <div>
            <h2 className="text-2xl font-bold text-white">Mapa de Terrenos - Tulancingo</h2>
            <p className="text-industrial-400 text-sm mt-1">
              Selecciona un lote para ver detalles y simular tu crédito
            </p>
          </div>
        </div>

        {/* Market Stats - HouseCanary style */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <motion.div
            className="relative bg-white/5 border border-white/10 rounded-2xl p-6 text-center backdrop-blur-xl overflow-hidden group"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            whileHover={{ y: -6, scale: 1.02 }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative z-10">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-emerald-500/20 mb-3">
                <Home className="h-6 w-6 text-emerald-400" />
              </div>
              <p className="text-3xl font-bold text-white mb-1">{lotesDisponibles}</p>
              <p className="text-xs text-emerald-400 font-semibold uppercase tracking-wide">Disponibles</p>
              <p className="text-[10px] text-industrial-400 mt-1">{((lotesDisponibles / 20) * 100).toFixed(0)}% del total</p>
            </div>
          </motion.div>

          <motion.div
            className="relative bg-white/5 border border-white/10 rounded-2xl p-6 text-center backdrop-blur-xl overflow-hidden group"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            whileHover={{ y: -6, scale: 1.02 }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-slate-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative z-10">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-slate-500/20 mb-3">
                <CheckCircle className="h-6 w-6 text-slate-400" />
              </div>
              <p className="text-3xl font-bold text-white mb-1">{lotesVendidos}</p>
              <p className="text-xs text-slate-400 font-semibold uppercase tracking-wide">Vendidos</p>
              <p className="text-[10px] text-industrial-400 mt-1">{((lotesVendidos / 20) * 100).toFixed(0)}% del total</p>
            </div>
          </motion.div>

          <motion.div
            className="relative bg-white/5 border border-white/10 rounded-2xl p-6 text-center backdrop-blur-xl overflow-hidden group"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            whileHover={{ y: -6, scale: 1.02 }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative z-10">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-violet-500/20 mb-3">
                <Trees className="h-6 w-6 text-violet-400" />
              </div>
              <p className="text-3xl font-bold text-white mb-1">1</p>
              <p className="text-xs text-violet-400 font-semibold uppercase tracking-wide">Amenidades</p>
              <p className="text-[10px] text-industrial-400 mt-1">Áreas verdes</p>
            </div>
          </motion.div>

          <motion.div
            className="relative bg-white/5 border border-white/10 rounded-2xl p-6 text-center backdrop-blur-xl overflow-hidden group"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            whileHover={{ y: -6, scale: 1.02 }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative z-10">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-amber-500/20 mb-3">
                <DollarSign className="h-6 w-6 text-amber-400" />
              </div>
              <p className="text-2xl font-bold text-white mb-1">$650K</p>
              <p className="text-xs text-amber-400 font-semibold uppercase tracking-wide">Precio Único</p>
              <p className="text-[10px] text-industrial-400 mt-1">Por lote</p>
            </div>
          </motion.div>
        </div>

        {/* Leyenda */}
        <motion.div
          className="flex flex-wrap gap-4 mb-8 p-5 bg-industrial-800/50 border border-industrial-700 rounded-xl backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <motion.div
            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-success-500/5 border border-success-500/20"
            whileHover={{ scale: 1.05 }}
          >
            <div className="w-5 h-5 bg-success-500/30 border-2 border-success-500 rounded-lg shadow-sm shadow-success-500/50"></div>
            <span className="text-sm text-success-300 font-medium">Disponible</span>
          </motion.div>
          <motion.div
            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-tech-500/5 border border-tech-500/20"
            whileHover={{ scale: 1.05 }}
          >
            <div className="w-5 h-5 bg-tech-500/30 border-2 border-tech-500 rounded-lg shadow-sm shadow-tech-500/50"></div>
            <span className="text-sm text-tech-300 font-medium">Vendido</span>
          </motion.div>
          <motion.div
            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-industrial-700/30 border border-industrial-600"
            whileHover={{ scale: 1.05 }}
          >
            <div className="w-5 h-5 bg-industrial-700 border-2 border-industrial-600 rounded-lg"></div>
            <span className="text-sm text-industrial-400 font-medium">No Disponible</span>
          </motion.div>
          <motion.div
            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-teseo-500/5 border border-teseo-500/20"
            whileHover={{ scale: 1.05 }}
          >
            <div className="w-5 h-5 bg-teseo-500/30 border-2 border-teseo-500 rounded-lg shadow-sm shadow-teseo-500/50"></div>
            <span className="text-sm text-teseo-300 font-medium">Amenidad</span>
          </motion.div>
        </motion.div>

        {/* Mapa de Lotes */}
        <div className="space-y-4">
          {/* Fila Superior */}
          <div className="grid grid-cols-5 md:grid-cols-10 gap-3">
            {filaSuperior.map((codigoLote, index) => {
              const loteInfo = lotesData[codigoLote]
              const isInteractive = loteInfo.estado !== 'amenidad' && loteInfo.estado !== 'no_disponible'
              return (
                <motion.div
                  key={codigoLote}
                  className={`
                    group relative aspect-square border-2 rounded-2xl transition-all duration-300
                    flex flex-col items-center justify-center p-3 text-center
                    backdrop-blur-md overflow-hidden
                    ${getEstadoColor(loteInfo.estado)}
                    ${isInteractive ? 'cursor-pointer' : 'cursor-default'}
                  `}
                  onClick={() => handleLoteClick(codigoLote, loteInfo)}
                  whileHover={isInteractive ? { scale: 1.1, y: -8 } : {}}
                  whileTap={isInteractive ? { scale: 0.92 } : {}}
                  initial={{ opacity: 0, scale: 0.8, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.02 }}
                >
                  {/* Status Badge - HouseCanary style */}
                  {loteInfo.estado === 'disponible' && (
                    <motion.div
                      className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-400 rounded-full border-2 border-industrial-900 shadow-lg shadow-emerald-500/50 z-20"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: index * 0.02 + 0.3, type: 'spring' }}
                    >
                      <div className="absolute inset-0 bg-emerald-400 rounded-full animate-ping opacity-75"></div>
                    </motion.div>
                  )}

                  {/* Hover overlay with pricing - HouseCanary style */}
                  {isInteractive && loteInfo.precio > 0 && (
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-end p-2 z-10"
                    >
                      <div className="text-white text-xs font-bold mb-1">
                        {formatCurrency(loteInfo.precio)}
                      </div>
                      <div className={`text-[9px] px-2 py-0.5 rounded-full ${getEstadoBadgeColor(loteInfo.estado)}`}>
                        {getEstadoTexto(loteInfo.estado)}
                      </div>
                    </motion.div>
                  )}

                  {/* Content */}
                  <div className="relative z-5 w-full">
                    <div className={`${getEstadoTextColor(loteInfo.estado)} text-xs font-bold mb-1 tracking-tight`}>
                      {codigoLote}
                    </div>
                    <div className={`${getEstadoTextColor(loteInfo.estado)} flex items-center justify-center gap-1 mb-1`}>
                      {getEstadoIcon(loteInfo.estado)}
                    </div>
                    {loteInfo.area > 0 && (
                      <div className={`${getEstadoTextColor(loteInfo.estado)} text-[9px] font-semibold opacity-80`}>
                        {loteInfo.area}M²
                      </div>
                    )}
                  </div>

                  {/* Shine effect on hover - HouseCanary style */}
                  {isInteractive && (
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                    </div>
                  )}
                </motion.div>
              )
            })}
          </div>

          {/* Separador TILO */}
          <div className="text-center py-4">
            <div className="bg-industrial-700 h-px w-full mb-2"></div>
            <h3 className="text-2xl font-bold text-teseo-400 glow-text">TILO</h3>
            <div className="bg-industrial-700 h-px w-full mt-2"></div>
          </div>

          {/* Fila Inferior */}
          <div className="grid grid-cols-5 md:grid-cols-10 gap-3">
            {filaInferior.map((codigoLote, index) => {
              const loteInfo = lotesData[codigoLote]
              const isInteractive = loteInfo.estado !== 'amenidad' && loteInfo.estado !== 'no_disponible'
              return (
                <motion.div
                  key={codigoLote}
                  className={`
                    group relative aspect-square border-2 rounded-2xl transition-all duration-300
                    flex flex-col items-center justify-center p-3 text-center
                    backdrop-blur-md overflow-hidden
                    ${getEstadoColor(loteInfo.estado)}
                    ${isInteractive ? 'cursor-pointer' : 'cursor-default'}
                  `}
                  onClick={() => handleLoteClick(codigoLote, loteInfo)}
                  whileHover={isInteractive ? { scale: 1.1, y: -8 } : {}}
                  whileTap={isInteractive ? { scale: 0.92 } : {}}
                  initial={{ opacity: 0, scale: 0.8, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.02 }}
                >
                  {/* Status Badge - HouseCanary style */}
                  {loteInfo.estado === 'disponible' && (
                    <motion.div
                      className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-400 rounded-full border-2 border-industrial-900 shadow-lg shadow-emerald-500/50 z-20"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: index * 0.02 + 0.3, type: 'spring' }}
                    >
                      <div className="absolute inset-0 bg-emerald-400 rounded-full animate-ping opacity-75"></div>
                    </motion.div>
                  )}

                  {/* Hover overlay with pricing - HouseCanary style */}
                  {isInteractive && loteInfo.precio > 0 && (
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-end p-2 z-10"
                    >
                      <div className="text-white text-xs font-bold mb-1">
                        {formatCurrency(loteInfo.precio)}
                      </div>
                      <div className={`text-[9px] px-2 py-0.5 rounded-full ${getEstadoBadgeColor(loteInfo.estado)}`}>
                        {getEstadoTexto(loteInfo.estado)}
                      </div>
                    </motion.div>
                  )}

                  {/* Content */}
                  <div className="relative z-5 w-full">
                    <div className={`${getEstadoTextColor(loteInfo.estado)} text-xs font-bold mb-1 tracking-tight`}>
                      {codigoLote}
                    </div>
                    <div className={`${getEstadoTextColor(loteInfo.estado)} flex items-center justify-center gap-1 mb-1`}>
                      {getEstadoIcon(loteInfo.estado)}
                    </div>
                    {loteInfo.area > 0 && (
                      <div className={`${getEstadoTextColor(loteInfo.estado)} text-[9px] font-semibold opacity-80`}>
                        {loteInfo.area}M²
                      </div>
                    )}
                  </div>

                  {/* Shine effect on hover - HouseCanary style */}
                  {isInteractive && (
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                    </div>
                  )}
                </motion.div>
              )
            })}
          </div>
        </div>
      </motion.div>

      {/* Dialog Modal */}
      <AnimatePresence>
        {dialogAbierto && loteSeleccionado && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDialogAbierto(false)}
            />

            {/* Modal Content */}
            <motion.div
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
            >
              <div className="dashboard-panel max-w-md w-full">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <MapPin className="text-teseo-400" size={24} />
                    <h3 className="text-xl font-bold text-white">Lote {loteSeleccionado.codigo}</h3>
                  </div>
                  <button
                    onClick={() => setDialogAbierto(false)}
                    className="text-industrial-400 hover:text-white transition-colors"
                  >
                    <X size={24} />
                  </button>
                </div>

                <p className="text-industrial-400 text-sm mb-6">
                  Información detallada del terreno seleccionado
                </p>

                {/* Información del Lote */}
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-industrial-800/50 border border-success-500/30 p-4 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <DollarSign className="h-4 w-4 text-success-400" />
                        <span className="text-sm text-industrial-400">Precio:</span>
                      </div>
                      <p className="text-lg font-bold text-success-400">
                        {loteSeleccionado.precio > 0 ? formatCurrency(loteSeleccionado.precio) : 'No disponible'}
                      </p>
                    </div>

                    <div className="bg-industrial-800/50 border border-tech-500/30 p-4 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <Ruler className="h-4 w-4 text-tech-400" />
                        <span className="text-sm text-industrial-400">Área:</span>
                      </div>
                      <p className="text-lg font-bold text-tech-400">
                        {loteSeleccionado.area} m²
                      </p>
                    </div>
                  </div>

                  <div className="bg-industrial-800/50 border border-teseo-500/30 p-4 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <MapPin className="h-4 w-4 text-teseo-400" />
                      <span className="text-sm text-industrial-400">Zona:</span>
                    </div>
                    <span className={`inline-block px-3 py-1 rounded-lg text-sm font-semibold border ${getZonaBadgeColor(loteSeleccionado.zona)}`}>
                      {loteSeleccionado.zona}
                    </span>
                  </div>

                  <div className="bg-industrial-800/50 border border-industrial-600 p-4 rounded-lg">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-industrial-400">Estado:</span>
                      <div className="flex items-center gap-2">
                        {getEstadoIcon(loteSeleccionado.estado)}
                        <span className="font-medium text-white">{getEstadoTexto(loteSeleccionado.estado)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Botón de acción según estado */}
                  {loteSeleccionado.estado === 'disponible' && (
                    <motion.button
                      onClick={handleSeleccionarLote}
                      className="btn-primary w-full mt-4"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      Simular Crédito para este Lote
                    </motion.button>
                  )}

                  {loteSeleccionado.estado === 'vendido' && (
                    <div className="bg-tech-500/10 border border-tech-500/30 p-4 rounded-lg mt-4">
                      <p className="text-sm text-tech-300">
                        Este lote ya ha sido vendido. Explora otros lotes disponibles.
                      </p>
                    </div>
                  )}

                  {loteSeleccionado.estado === 'no_disponible' && (
                    <div className="bg-industrial-700/50 border border-industrial-600 p-4 rounded-lg mt-4">
                      <p className="text-sm text-industrial-300">
                        Este lote no está disponible actualmente. Contacta a nuestro equipo para más información.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
