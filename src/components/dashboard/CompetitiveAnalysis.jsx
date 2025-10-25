/**
 * Análisis Competitivo - Herramienta Comercial para Vendedores
 * Compara Rancho Nuevo vs Competencia en Tulancingo
 * Basado en Estudio de Mercado Teseo Data - Octubre 2025
 */

import { motion } from 'framer-motion'
import { TrendingUp, Award, DollarSign, MapPin, Building2, CheckCircle, ArrowUp, Info, Zap, Calendar } from 'lucide-react'
import { BarChart, Bar, LineChart, Line, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts'

export default function CompetitiveAnalysis({ resultado, formData, loteSeleccionado }) {
  // PRECIO BASE ESTANDARIZADO PARA COMPARACIÓN JUSTA
  const precioBaseComparacion = 650000 // Ambos empiezan en $650K para ver la diferencia real

  // Datos de Rancho Nuevo (nuestro desarrollo)
  const ranchoNuevo = {
    nombre: 'Rancho Nuevo',
    precio: precioBaseComparacion, // Usamos precio estandarizado
    precioReal: loteSeleccionado?.precio || 695000, // Precio real del lote seleccionado
    area: loteSeleccionado?.area || 140,
    precioM2: ((loteSeleccionado?.precio || 695000) / (loteSeleccionado?.area || 140)),
    plusvaliaAnual: 10.8, // 10.8% anual
    amenidades: ['Jogging Track', 'Playground', 'Pet Zone', 'Áreas Verdes', 'Acceso Controlado', 'Calles Concreto', 'Cámaras Seguridad'],
    ubicacion: 'Tulancingo de Bravo, Hidalgo',
    tipo: 'Premium'
  }

  // Datos de competidores principales (del estudio de mercado)
  const competidores = [
    {
      nombre: 'La Reserva',
      precio: 700000,
      area: 172,
      precioM2: 4069.77,
      plusvaliaAnual: 8.2,
      tipo: 'Intermedio',
      amenidades: 5
    },
    {
      nombre: 'Residencial Terracota',
      precio: 838600,
      area: 140,
      precioM2: 5990,
      plusvaliaAnual: 8.8,
      tipo: 'Premium',
      amenidades: 6
    },
    {
      nombre: 'Residencial Platino',
      precio: 900000,
      area: 153,
      precioM2: 5882.35,
      plusvaliaAnual: 9.1,
      tipo: 'Premium',
      amenidades: 5
    },
    {
      nombre: 'La Toscana',
      precio: 900000,
      area: 120,
      precioM2: 7500,
      plusvaliaAnual: 8.5,
      tipo: 'Premium Plus',
      amenidades: 7
    },
    {
      nombre: 'Ciudad Vista del Valle',
      precio: 509250,
      area: 105,
      precioM2: 4850,
      plusvaliaAnual: 7.8,
      tipo: 'Económico',
      amenidades: 3
    },
    {
      nombre: 'Residencial La Quinta',
      precio: 793800,
      area: 126,
      precioM2: 6300,
      plusvaliaAnual: 8.4,
      tipo: 'Premium',
      amenidades: 5
    }
  ]

  // Promedio de competencia
  const promedioCompetencia = {
    plusvalia: competidores.reduce((sum, c) => sum + c.plusvaliaAnual, 0) / competidores.length,
    precio: precioBaseComparacion, // Mismo precio base para comparación justa
    precioM2: competidores.reduce((sum, c) => sum + c.precioM2, 0) / competidores.length
  }

  // Cálculo de ROI a 5 años
  const calcularROI5Years = (valorInicial, plusvaliaAnual) => {
    return valorInicial * Math.pow(1 + plusvaliaAnual / 100, 5)
  }

  const roi5RanchoNuevo = calcularROI5Years(ranchoNuevo.precio, ranchoNuevo.plusvaliaAnual)
  const ganancia5RanchoNuevo = roi5RanchoNuevo - ranchoNuevo.precio

  const roi5Competencia = calcularROI5Years(promedioCompetencia.precio, promedioCompetencia.plusvalia)
  const ganancia5Competencia = roi5Competencia - promedioCompetencia.precio

  // Ganancia anual (primer año)
  const gananciaAnualRanchoNuevo = ranchoNuevo.precio * (ranchoNuevo.plusvaliaAnual / 100)
  const gananciaAnualCompetencia = promedioCompetencia.precio * (promedioCompetencia.plusvalia / 100)
  const diferenciaGananciaAnual = gananciaAnualRanchoNuevo - gananciaAnualCompetencia

  // Datos para gráfica de GANANCIA A 5 AÑOS (en pesos, no porcentaje)
  const dataPlusvalia = [
    {
      nombre: 'Rancho Nuevo',
      ganancia5Years: ganancia5RanchoNuevo,
      fill: '#a855f7' // Morado teseo
    },
    {
      nombre: 'Prom. Competencia',
      ganancia5Years: ganancia5Competencia,
      fill: '#94a3b8' // Gris
    },
    {
      nombre: 'La Reserva',
      ganancia5Years: calcularROI5Years(precioBaseComparacion, competidores[0].plusvaliaAnual) - precioBaseComparacion,
      fill: '#06b6d4' // Cyan
    },
    {
      nombre: 'Terracota',
      ganancia5Years: calcularROI5Years(precioBaseComparacion, competidores[1].plusvaliaAnual) - precioBaseComparacion,
      fill: '#f59e0b' // Amber
    },
    {
      nombre: 'Platino',
      ganancia5Years: calcularROI5Years(precioBaseComparacion, competidores[2].plusvaliaAnual) - precioBaseComparacion,
      fill: '#10b981' // Emerald
    },
    {
      nombre: 'La Toscana',
      ganancia5Years: calcularROI5Years(precioBaseComparacion, competidores[3].plusvaliaAnual) - precioBaseComparacion,
      fill: '#ec4899' // Pink
    },
    {
      nombre: 'Vista del Valle',
      ganancia5Years: calcularROI5Years(precioBaseComparacion, competidores[4].plusvaliaAnual) - precioBaseComparacion,
      fill: '#8b5cf6' // Violet
    }
  ]

  // Datos para proyección de valor a 5 años (AMBOS EMPIEZAN EN $650K)
  const dataProyeccion = []
  for (let year = 0; year <= 5; year++) {
    dataProyeccion.push({
      año: `Año ${year}`,
      ranchoNuevo: calcularROI5Years(ranchoNuevo.precio, ranchoNuevo.plusvaliaAnual) / Math.pow(1 + ranchoNuevo.plusvaliaAnual / 100, 5 - year),
      competenciaPromedio: calcularROI5Years(promedioCompetencia.precio, promedioCompetencia.plusvalia) / Math.pow(1 + promedioCompetencia.plusvalia / 100, 5 - year)
    })
  }

  // Datos para ganancia acumulada año por año
  const dataGananciaAnual = []
  for (let year = 1; year <= 5; year++) {
    const valorRN = ranchoNuevo.precio * Math.pow(1 + ranchoNuevo.plusvaliaAnual / 100, year)
    const valorComp = promedioCompetencia.precio * Math.pow(1 + promedioCompetencia.plusvalia / 100, year)
    dataGananciaAnual.push({
      año: `Año ${year}`,
      ranchoNuevo: valorRN,
      competencia: valorComp,
      diferencia: valorRN - valorComp
    })
  }

  // Datos para gráfica de barras: Valor final a 5 años por desarrollo (todos empiezan en $650K)
  const dataGanancia5YearsBarras = [
    {
      nombre: 'Rancho Nuevo',
      valor: roi5RanchoNuevo,
      ganancia: ganancia5RanchoNuevo,
      fill: '#a855f7'
    },
    {
      nombre: 'La Reserva',
      valor: calcularROI5Years(precioBaseComparacion, competidores[0].plusvaliaAnual),
      ganancia: calcularROI5Years(precioBaseComparacion, competidores[0].plusvaliaAnual) - precioBaseComparacion,
      fill: '#06b6d4'
    },
    {
      nombre: 'Terracota',
      valor: calcularROI5Years(precioBaseComparacion, competidores[1].plusvaliaAnual),
      ganancia: calcularROI5Years(precioBaseComparacion, competidores[1].plusvaliaAnual) - precioBaseComparacion,
      fill: '#f59e0b'
    },
    {
      nombre: 'Platino',
      valor: calcularROI5Years(precioBaseComparacion, competidores[2].plusvaliaAnual),
      ganancia: calcularROI5Years(precioBaseComparacion, competidores[2].plusvaliaAnual) - precioBaseComparacion,
      fill: '#10b981'
    },
    {
      nombre: 'La Toscana',
      valor: calcularROI5Years(precioBaseComparacion, competidores[3].plusvaliaAnual),
      ganancia: calcularROI5Years(precioBaseComparacion, competidores[3].plusvaliaAnual) - precioBaseComparacion,
      fill: '#ec4899'
    },
    {
      nombre: 'Vista del Valle',
      valor: calcularROI5Years(precioBaseComparacion, competidores[4].plusvaliaAnual),
      ganancia: calcularROI5Years(precioBaseComparacion, competidores[4].plusvaliaAnual) - precioBaseComparacion,
      fill: '#8b5cf6'
    },
    {
      nombre: 'La Quinta',
      valor: calcularROI5Years(precioBaseComparacion, competidores[5].plusvaliaAnual),
      ganancia: calcularROI5Years(precioBaseComparacion, competidores[5].plusvaliaAnual) - precioBaseComparacion,
      fill: '#64748b'
    }
  ]

  // Análisis de radar (comparativa multifactorial)
  const dataRadar = [
    {
      factor: 'Plusvalía',
      ranchoNuevo: (ranchoNuevo.plusvaliaAnual / 12) * 100,
      competencia: (promedioCompetencia.plusvalia / 12) * 100
    },
    {
      factor: 'Amenidades',
      ranchoNuevo: (7 / 7) * 100,
      competencia: (4.8 / 7) * 100
    },
    {
      factor: 'Ubicación',
      ranchoNuevo: 95,
      competencia: 75
    },
    {
      factor: 'Infraestructura',
      ranchoNuevo: 90,
      competencia: 70
    },
    {
      factor: 'Seguridad',
      ranchoNuevo: 95,
      competencia: 60
    },
    {
      factor: 'Precio/Calidad',
      ranchoNuevo: 85,
      competencia: 70
    }
  ]

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  const formatPercentage = (value) => {
    return `${value.toFixed(1)}%`
  }

  const diferenciaPlusvalia = ranchoNuevo.plusvaliaAnual - promedioCompetencia.plusvalia
  const diferenciaGanancia5Years = ganancia5RanchoNuevo - ganancia5Competencia

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="text-center">
        <motion.div
          className="inline-flex items-center justify-center mb-4 px-6 py-3 bg-teseo-500/20 border border-teseo-500/50 rounded-full"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
        >
          <Award className="text-teseo-400 mr-2" size={24} />
          <span className="text-teseo-400 font-bold text-sm md:text-base">ANÁLISIS COMPETITIVO</span>
        </motion.div>
        <h3 className="text-2xl md:text-4xl font-bold text-white mb-3">
          Por qué <span className="glow-text">Rancho Nuevo</span> es tu mejor inversión
        </h3>
        <p className="text-industrial-300 text-sm md:text-lg max-w-3xl mx-auto">
          Comparativa vs 6 desarrollos premium en Tulancingo
        </p>
        <p className="text-xs text-industrial-400 mt-2">
          Basado en Estudio de Mercado Teseo Data - Octubre 2025
        </p>
      </div>

      {/* 📊 SECCIÓN 1: COMPARATIVA ROI LADO A LADO (MÁS VISUAL) */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-industrial-800/50 to-industrial-900/50 rounded-2xl p-6 md:p-8 border-2 border-industrial-600"
      >
        <h4 className="text-xl md:text-2xl font-bold text-white mb-6 text-center">
          💰 Comparativa de Inversión a 5 Años
        </h4>

        {/* Comparador Lado a Lado */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {/* Rancho Nuevo */}
          <motion.div
            className="bg-gradient-to-br from-teseo-600/30 to-purple-600/20 border-2 border-teseo-500/50 rounded-xl p-6"
            whileHover={{ scale: 1.02 }}
          >
            <div className="flex items-center justify-between mb-4">
              <h5 className="text-lg font-bold text-white">🏔️ Rancho Nuevo</h5>
              <Award className="text-teseo-400" size={28} />
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-center pb-3 border-b border-industrial-600">
                <span className="text-industrial-300 text-sm">Inversión Inicial</span>
                <span className="text-white font-bold text-lg">{formatCurrency(ranchoNuevo.precio)}</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b border-industrial-600">
                <span className="text-industrial-300 text-sm">Plusvalía Anual</span>
                <span className="text-success-400 font-bold text-xl">{formatPercentage(ranchoNuevo.plusvaliaAnual)}</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b border-industrial-600">
                <span className="text-industrial-300 text-sm">Ganancia Año 1</span>
                <span className="text-success-400 font-bold text-lg">{formatCurrency(gananciaAnualRanchoNuevo)}</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b border-industrial-600">
                <span className="text-industrial-300 text-sm">Valor en 5 años</span>
                <span className="text-teseo-400 font-bold text-lg">{formatCurrency(roi5RanchoNuevo)}</span>
              </div>
              <div className="flex justify-between items-center pt-2 bg-success-500/10 -mx-2 px-2 py-3 rounded-lg">
                <span className="text-white font-bold">Ganancia Total 5 años</span>
                <span className="text-2xl text-success-400 font-bold">{formatCurrency(ganancia5RanchoNuevo)}</span>
              </div>
            </div>
          </motion.div>

          {/* Competencia Promedio */}
          <motion.div
            className="bg-industrial-800/50 border-2 border-industrial-600 rounded-xl p-6"
            whileHover={{ scale: 1.02 }}
          >
            <div className="flex items-center justify-between mb-4">
              <h5 className="text-lg font-bold text-white">🏘️ Competencia Promedio</h5>
              <Building2 className="text-industrial-400" size={28} />
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-center pb-3 border-b border-industrial-600">
                <span className="text-industrial-300 text-sm">Inversión Inicial</span>
                <span className="text-white font-bold text-lg">{formatCurrency(promedioCompetencia.precio)}</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b border-industrial-600">
                <span className="text-industrial-300 text-sm">Plusvalía Anual</span>
                <span className="text-warning-400 font-bold text-xl">{formatPercentage(promedioCompetencia.plusvalia)}</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b border-industrial-600">
                <span className="text-industrial-300 text-sm">Ganancia Año 1</span>
                <span className="text-industrial-300 font-bold text-lg">{formatCurrency(gananciaAnualCompetencia)}</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b border-industrial-600">
                <span className="text-industrial-300 text-sm">Valor en 5 años</span>
                <span className="text-industrial-300 font-bold text-lg">{formatCurrency(roi5Competencia)}</span>
              </div>
              <div className="flex justify-between items-center pt-2 bg-industrial-700/30 -mx-2 px-2 py-3 rounded-lg">
                <span className="text-white font-bold">Ganancia Total 5 años</span>
                <span className="text-2xl text-industrial-300 font-bold">{formatCurrency(ganancia5Competencia)}</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Diferencias Destacadas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <motion.div
            className="bg-gradient-to-br from-success-500/20 to-success-600/10 border-2 border-success-500/50 rounded-xl p-5 text-center"
            whileHover={{ y: -4 }}
          >
            <ArrowUp className="text-success-400 mx-auto mb-2" size={32} />
            <p className="text-3xl font-bold text-success-400 mb-1">
              +{formatCurrency(diferenciaGananciaAnual)}
            </p>
            <p className="text-sm text-industrial-200">Más ganancia <strong>por año</strong></p>
          </motion.div>

          <motion.div
            className="bg-gradient-to-br from-teseo-500/20 to-purple-600/10 border-2 border-teseo-500/50 rounded-xl p-5 text-center"
            whileHover={{ y: -4 }}
          >
            <DollarSign className="text-teseo-400 mx-auto mb-2" size={32} />
            <p className="text-3xl font-bold text-teseo-400 mb-1">
              +{formatCurrency(diferenciaGanancia5Years)}
            </p>
            <p className="text-sm text-industrial-200">Más ganancia en <strong>5 años</strong></p>
          </motion.div>

          <motion.div
            className="bg-gradient-to-br from-warning-500/20 to-orange-600/10 border-2 border-warning-500/50 rounded-xl p-5 text-center"
            whileHover={{ y: -4 }}
          >
            <TrendingUp className="text-warning-400 mx-auto mb-2" size={32} />
            <p className="text-3xl font-bold text-warning-400 mb-1">
              +{formatPercentage(diferenciaPlusvalia)}
            </p>
            <p className="text-sm text-industrial-200">Más plusvalía <strong>anual</strong></p>
          </motion.div>
        </div>
      </motion.div>

      {/* 📈 SECCIÓN 2: PROYECCIÓN DE VALOR A 5 AÑOS */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-industrial-800/30 rounded-xl p-6 border border-industrial-600"
      >
        <h4 className="text-lg md:text-xl font-bold text-white mb-4 flex items-center">
          <Calendar className="text-teseo-400 mr-2" size={24} />
          Proyección de Valor del Terreno a 5 Años
        </h4>
        <p className="text-sm text-industrial-400 mb-4">
          Ambos terrenos empiezan en {formatCurrency(precioBaseComparacion)}. Observa cómo Rancho Nuevo crece más rápido.
        </p>
        <ResponsiveContainer width="100%" height={380}>
          <LineChart data={dataProyeccion} margin={{ top: 10, right: 30, left: 10, bottom: 10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#475569" strokeOpacity={0.5} />
            <XAxis
              dataKey="año"
              tick={{ fill: '#cbd5e1', fontSize: 13, fontWeight: 600 }}
              stroke="#64748b"
            />
            <YAxis
              tick={{ fill: '#cbd5e1', fontSize: 13, fontWeight: 600 }}
              tickFormatter={(value) => `$${(value / 1000).toFixed(0)}K`}
              stroke="#64748b"
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#0f172a',
                border: '2px solid #475569',
                borderRadius: '12px',
                padding: '12px 16px',
                boxShadow: '0 10px 40px rgba(0,0,0,0.5)'
              }}
              labelStyle={{
                color: '#e2e8f0',
                fontWeight: 'bold',
                fontSize: '14px',
                marginBottom: '8px'
              }}
              itemStyle={{
                color: '#cbd5e1',
                fontSize: '13px',
                padding: '4px 0'
              }}
              formatter={(value) => formatCurrency(value)}
            />
            <Legend
              wrapperStyle={{ color: '#e2e8f0', fontSize: '14px', fontWeight: 600, paddingTop: '15px' }}
              iconType="line"
            />
            <Line
              type="monotone"
              dataKey="ranchoNuevo"
              name="🏔️ Rancho Nuevo"
              stroke="#a855f7"
              strokeWidth={5}
              dot={{ fill: '#a855f7', r: 7, strokeWidth: 2, stroke: '#fff' }}
              activeDot={{ r: 9 }}
            />
            <Line
              type="monotone"
              dataKey="competenciaPromedio"
              name="🏘️ Competencia Promedio"
              stroke="#94a3b8"
              strokeWidth={4}
              strokeDasharray="8 4"
              dot={{ fill: '#94a3b8', r: 6, strokeWidth: 2, stroke: '#fff' }}
              activeDot={{ r: 8 }}
            />
          </LineChart>
        </ResponsiveContainer>

        {/* Insight debajo de la gráfica */}
        <div className="mt-4 bg-teseo-500/10 border border-teseo-500/30 rounded-lg p-4">
          <p className="text-sm text-industrial-200">
            <strong className="text-teseo-400">Diferencia en año 5:</strong> Rancho Nuevo vale{' '}
            <strong className="text-success-400">{formatCurrency(roi5RanchoNuevo)}</strong> vs{' '}
            <strong className="text-industrial-300">{formatCurrency(roi5Competencia)}</strong> de la competencia.
            Una diferencia de <strong className="text-success-400">{formatCurrency(diferenciaGanancia5Years)}</strong>.
          </p>
        </div>

        {/* Tabla de diferencias año por año */}
        <div className="mt-6 bg-industrial-700/30 rounded-lg p-5 border border-industrial-600">
          <h5 className="text-white font-bold mb-4 text-base flex items-center">
            <TrendingUp className="text-success-400 mr-2" size={20} />
            📊 Diferencia de Ganancia Año por Año
          </h5>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {dataGananciaAnual.map((item, idx) => (
              <div key={idx} className="bg-industrial-800/50 rounded-lg p-3 text-center border border-success-500/30 hover:bg-industrial-800 transition-colors">
                <p className="text-xs text-industrial-400 mb-1 font-semibold">{item.año}</p>
                <p className="text-success-400 font-bold text-base">+{formatCurrency(item.diferencia)}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* 💹 SECCIÓN 3: GANANCIA ACUMULADA AÑO POR AÑO */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        className="bg-industrial-800/30 rounded-xl p-6 border border-industrial-600"
      >
        <h4 className="text-lg md:text-xl font-bold text-white mb-4 flex items-center">
          <TrendingUp className="text-teseo-400 mr-2" size={24} />
          Valor del Terreno Año por Año: Rancho Nuevo vs Competencia
        </h4>
        <p className="text-sm text-industrial-400 mb-4">
          Evolución del valor del terreno durante 5 años. Observa cómo la ventaja de Rancho Nuevo crece cada año.
        </p>
        <ResponsiveContainer width="100%" height={380}>
          <LineChart data={dataGananciaAnual} margin={{ top: 10, right: 30, left: 10, bottom: 10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#475569" strokeOpacity={0.5} />
            <XAxis
              dataKey="año"
              tick={{ fill: '#cbd5e1', fontSize: 13, fontWeight: 600 }}
              stroke="#64748b"
            />
            <YAxis
              tick={{ fill: '#cbd5e1', fontSize: 13, fontWeight: 600 }}
              tickFormatter={(value) => `$${(value / 1000).toFixed(0)}K`}
              stroke="#64748b"
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#0f172a',
                border: '2px solid #475569',
                borderRadius: '12px',
                padding: '12px 16px',
                boxShadow: '0 10px 40px rgba(0,0,0,0.5)'
              }}
              labelStyle={{
                color: '#e2e8f0',
                fontWeight: 'bold',
                fontSize: '14px',
                marginBottom: '8px'
              }}
              itemStyle={{
                color: '#cbd5e1',
                fontSize: '13px',
                padding: '4px 0'
              }}
              formatter={(value) => formatCurrency(value)}
            />
            <Legend
              wrapperStyle={{ color: '#e2e8f0', fontSize: '14px', fontWeight: 600, paddingTop: '15px' }}
              iconType="line"
            />
            <Line
              type="monotone"
              dataKey="ranchoNuevo"
              name="🏔️ Rancho Nuevo"
              stroke="#a855f7"
              strokeWidth={5}
              dot={{ fill: '#a855f7', r: 7, strokeWidth: 2, stroke: '#fff' }}
              activeDot={{ r: 9 }}
            />
            <Line
              type="monotone"
              dataKey="competencia"
              name="🏘️ Competencia Promedio"
              stroke="#94a3b8"
              strokeWidth={4}
              strokeDasharray="8 4"
              dot={{ fill: '#94a3b8', r: 6, strokeWidth: 2, stroke: '#fff' }}
              activeDot={{ r: 8 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </motion.div>

      {/* 📊 SECCIÓN 4: GANANCIA A 5 AÑOS POR DESARROLLO (NUEVO) */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.28 }}
        className="bg-industrial-800/30 rounded-xl p-6 border border-industrial-600"
      >
        <h4 className="text-lg md:text-xl font-bold text-white mb-4 flex items-center">
          <DollarSign className="text-teseo-400 mr-2" size={24} />
          Valor del Terreno a 5 Años: basados en costo {formatCurrency(precioBaseComparacion)}
        </h4>
        <p className="text-sm text-industrial-400 mb-5">
          Comparación justa: todos los desarrollos inician con el mismo precio base.
          <strong className="text-teseo-400"> Rancho Nuevo genera el mayor valor.</strong>
        </p>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={dataGanancia5YearsBarras} margin={{ top: 20, right: 30, left: 20, bottom: 80 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#475569" strokeOpacity={0.5} />
            <XAxis
              dataKey="nombre"
              tick={{ fill: '#cbd5e1', fontSize: 13, fontWeight: 600 }}
              angle={-35}
              textAnchor="end"
              height={90}
              stroke="#64748b"
            />
            <YAxis
              tick={{ fill: '#cbd5e1', fontSize: 13, fontWeight: 600 }}
              tickFormatter={(value) => `$${(value / 1000).toFixed(0)}K`}
              stroke="#64748b"
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#0f172a',
                border: '2px solid #475569',
                borderRadius: '12px',
                padding: '12px 16px',
                boxShadow: '0 10px 40px rgba(0,0,0,0.5)'
              }}
              labelStyle={{
                color: '#e2e8f0',
                fontWeight: 'bold',
                fontSize: '14px',
                marginBottom: '8px'
              }}
              itemStyle={{
                color: '#cbd5e1',
                fontSize: '13px',
                padding: '4px 0'
              }}
              formatter={(value, name) => {
                if (name === 'valor') return [formatCurrency(value), 'Valor']
                return [formatCurrency(value), 'Ganancia']
              }}
            />
            <Bar dataKey="valor" name="Valor" radius={[12, 12, 0, 0]} maxBarSize={80}>
              {dataGanancia5YearsBarras.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>

        {/* Leyenda mejorada con todos los colores */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-xs">
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 rounded-md bg-[#a855f7]"></div>
            <span className="text-industrial-200 font-semibold">Rancho Nuevo</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 rounded-md bg-[#06b6d4]"></div>
            <span className="text-industrial-300 font-semibold">La Reserva</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 rounded-md bg-[#f59e0b]"></div>
            <span className="text-industrial-300 font-semibold">Terracota</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 rounded-md bg-[#10b981]"></div>
            <span className="text-industrial-300 font-semibold">Platino</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 rounded-md bg-[#ec4899]"></div>
            <span className="text-industrial-300 font-semibold">La Toscana</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 rounded-md bg-[#8b5cf6]"></div>
            <span className="text-industrial-300 font-semibold">Vista del Valle</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 rounded-md bg-[#64748b]"></div>
            <span className="text-industrial-300 font-semibold">La Quinta</span>
          </div>
        </div>

        {/* Insight debajo */}
        <div className="mt-5 bg-success-500/10 border border-success-500/30 rounded-lg p-4">
          <p className="text-sm text-industrial-200">
            <strong className="text-success-400">🏆 Rancho Nuevo es el líder:</strong> Con una inversión inicial de{' '}
            <strong className="text-white">{formatCurrency(precioBaseComparacion)}</strong>, tu terreno valdrá{' '}
            <strong className="text-teseo-400">{formatCurrency(roi5RanchoNuevo)}</strong> en 5 años, superando a toda la competencia.
          </p>
        </div>
      </motion.div>

      {/* 📊 SECCIÓN 5: GRÁFICA DE GANANCIA EN PESOS A 5 AÑOS */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-industrial-800/30 rounded-xl p-6 border border-industrial-600"
      >
        <h4 className="text-lg md:text-xl font-bold text-white mb-4 flex items-center">
          <TrendingUp className="text-teseo-400 mr-2" size={24} />
          Ganancia a 5 Años: Rancho Nuevo vs Competencia
        </h4>
        <p className="text-sm text-industrial-400 mb-4">
          ¿Cuánto dinero ganarás en 5 años? Rancho Nuevo supera a todos con{' '}
          <strong className="text-success-400">{formatCurrency(ganancia5RanchoNuevo)}</strong> de ganancia.
        </p>
        <ResponsiveContainer width="100%" height={380}>
          <BarChart data={dataPlusvalia} margin={{ top: 20, right: 30, left: 10, bottom: 80 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#475569" strokeOpacity={0.5} />
            <XAxis
              dataKey="nombre"
              tick={{ fill: '#cbd5e1', fontSize: 13, fontWeight: 600 }}
              angle={-35}
              textAnchor="end"
              height={90}
              stroke="#64748b"
            />
            <YAxis
              tick={{ fill: '#cbd5e1', fontSize: 13, fontWeight: 600 }}
              tickFormatter={(value) => `$${(value / 1000).toFixed(0)}K`}
              stroke="#64748b"
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#0f172a',
                border: '2px solid #475569',
                borderRadius: '12px',
                padding: '12px 16px',
                boxShadow: '0 10px 40px rgba(0,0,0,0.5)'
              }}
              labelStyle={{
                color: '#e2e8f0',
                fontWeight: 'bold',
                fontSize: '14px',
                marginBottom: '8px'
              }}
              itemStyle={{
                color: '#cbd5e1',
                fontSize: '13px',
                padding: '4px 0'
              }}
              formatter={(value) => formatCurrency(value)}
            />
            <Bar dataKey="ganancia5Years" name="Ganancia a 5 Años" radius={[12, 12, 0, 0]} maxBarSize={80}>
              {dataPlusvalia.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-xs">
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 rounded-md bg-[#a855f7]"></div>
            <span className="text-industrial-200 font-semibold">Rancho Nuevo</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 rounded-md bg-[#94a3b8]"></div>
            <span className="text-industrial-300 font-semibold">Promedio</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 rounded-md bg-[#06b6d4]"></div>
            <span className="text-industrial-300 font-semibold">La Reserva</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 rounded-md bg-[#f59e0b]"></div>
            <span className="text-industrial-300 font-semibold">Terracota</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 rounded-md bg-[#10b981]"></div>
            <span className="text-industrial-300 font-semibold">Platino</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 rounded-md bg-[#ec4899]"></div>
            <span className="text-industrial-300 font-semibold">La Toscana</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 rounded-md bg-[#8b5cf6]"></div>
            <span className="text-industrial-300 font-semibold">Vista del Valle</span>
          </div>
        </div>
      </motion.div>

      {/* ⚡ SECCIÓN 6: RADAR CHART MULTIFACTORIAL */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className="bg-industrial-800/30 rounded-xl p-6 border border-industrial-600"
      >
        <h4 className="text-lg md:text-xl font-bold text-white mb-4 flex items-center">
          <Zap className="text-teseo-400 mr-2" size={24} />
          Comparativa Multifactorial: 6 Dimensiones
        </h4>
        <p className="text-sm text-industrial-400 mb-4">
          Rancho Nuevo supera a la competencia en todos los aspectos clave
        </p>
        <ResponsiveContainer width="100%" height={450}>
          <RadarChart data={dataRadar} margin={{ top: 20, right: 50, bottom: 20, left: 50 }}>
            <PolarGrid stroke="#475569" strokeWidth={1.5} />
            <PolarAngleAxis
              dataKey="factor"
              tick={{ fill: '#cbd5e1', fontSize: 13, fontWeight: 600 }}
            />
            <PolarRadiusAxis
              angle={90}
              domain={[0, 100]}
              tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 500 }}
              stroke="#64748b"
            />
            <Radar
              name="🏔️ Rancho Nuevo"
              dataKey="ranchoNuevo"
              stroke="#a855f7"
              fill="#a855f7"
              fillOpacity={0.6}
              strokeWidth={3}
            />
            <Radar
              name="🏘️ Competencia Promedio"
              dataKey="competencia"
              stroke="#94a3b8"
              fill="#94a3b8"
              fillOpacity={0.3}
              strokeWidth={2}
            />
            <Legend
              wrapperStyle={{ color: '#e2e8f0', fontSize: '14px', fontWeight: 600, paddingTop: '15px' }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#0f172a',
                border: '2px solid #475569',
                borderRadius: '12px',
                padding: '12px 16px',
                boxShadow: '0 10px 40px rgba(0,0,0,0.5)'
              }}
              labelStyle={{
                color: '#e2e8f0',
                fontWeight: 'bold',
                fontSize: '14px',
                marginBottom: '8px'
              }}
              itemStyle={{
                color: '#cbd5e1',
                fontSize: '13px',
                padding: '4px 0'
              }}
              formatter={(value) => `${value.toFixed(1)} pts`}
            />
          </RadarChart>
        </ResponsiveContainer>
      </motion.div>

      {/* 📋 SECCIÓN 7: ROI INDIVIDUAL DE TODOS LOS DESARROLLOS */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-industrial-800/30 rounded-xl p-6 border border-industrial-600"
      >
        <h4 className="text-lg md:text-xl font-bold text-white mb-4 flex items-center">
          <DollarSign className="text-teseo-400 mr-2" size={24} />
          ROI a 5 Años: Comparativa Detallada por Desarrollo
        </h4>
        <div className="space-y-3">
          {/* Rancho Nuevo primero */}
          <div className="bg-teseo-500/10 border border-teseo-500/30 rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-3">
                <Award className="text-teseo-400" size={20} />
                <span className="text-white font-bold">{ranchoNuevo.nombre}</span>
              </div>
              <span className="px-3 py-1 bg-success-500 text-white text-xs rounded-full font-bold">TOP ROI</span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
              <div>
                <p className="text-industrial-400 mb-1">Inversión</p>
                <p className="text-white font-semibold">{formatCurrency(ranchoNuevo.precio)}</p>
              </div>
              <div>
                <p className="text-industrial-400 mb-1">Plusvalía</p>
                <p className="text-success-400 font-semibold">{formatPercentage(ranchoNuevo.plusvaliaAnual)}</p>
              </div>
              <div>
                <p className="text-industrial-400 mb-1">Ganancia 5 años</p>
                <p className="text-success-400 font-semibold">{formatCurrency(ganancia5RanchoNuevo)}</p>
              </div>
              <div>
                <p className="text-industrial-400 mb-1">ROI %</p>
                <p className="text-teseo-400 font-semibold">{formatPercentage((ganancia5RanchoNuevo / ranchoNuevo.precio) * 100)}</p>
              </div>
            </div>
          </div>

          {/* Competidores */}
          {competidores.map((comp, idx) => {
            const ganancia5 = calcularROI5Years(comp.precio, comp.plusvaliaAnual) - comp.precio
            const roiPorcentaje = (ganancia5 / comp.precio) * 100
            return (
              <div key={idx} className="bg-industrial-800/70 rounded-lg p-4 hover:bg-industrial-700/70 transition-colors border border-industrial-600">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-white font-semibold">{comp.nombre}</span>
                  <span className="px-2 py-1 bg-industrial-700 text-industrial-300 text-xs rounded-full">{comp.tipo}</span>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                  <div className="bg-industrial-900/50 p-2 rounded">
                    <p className="text-industrial-400 mb-1 text-xs">Inversión</p>
                    <p className="text-white font-semibold">{formatCurrency(comp.precio)}</p>
                  </div>
                  <div className="bg-industrial-900/50 p-2 rounded">
                    <p className="text-industrial-400 mb-1 text-xs">Plusvalía</p>
                    <p className="text-warning-400 font-semibold">{formatPercentage(comp.plusvaliaAnual)}</p>
                  </div>
                  <div className="bg-industrial-900/50 p-2 rounded">
                    <p className="text-industrial-400 mb-1 text-xs">Ganancia 5 años</p>
                    <p className="text-tech-400 font-semibold">{formatCurrency(ganancia5)}</p>
                  </div>
                  <div className="bg-industrial-900/50 p-2 rounded">
                    <p className="text-industrial-400 mb-1 text-xs">ROI %</p>
                    <p className="text-tech-300 font-semibold">{formatPercentage(roiPorcentaje)}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Promedio de competencia */}
        <div className="mt-4 bg-industrial-600/30 rounded-lg p-4 border border-industrial-500">
          <div className="flex items-center justify-between">
            <span className="text-industrial-200 font-bold">Promedio de Competencia</span>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 text-sm">
              <div className="text-right">
                <p className="text-industrial-400 mb-1">Plusvalía</p>
                <p className="text-warning-400 font-semibold">{formatPercentage(promedioCompetencia.plusvalia)}</p>
              </div>
              <div className="text-right">
                <p className="text-industrial-400 mb-1">Ganancia 5 años</p>
                <p className="text-industrial-200 font-semibold">{formatCurrency(ganancia5Competencia)}</p>
              </div>
              <div className="text-right">
                <p className="text-industrial-400 mb-1">ROI %</p>
                <p className="text-industrial-300 font-semibold">{formatPercentage((ganancia5Competencia / promedioCompetencia.precio) * 100)}</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* 🏆 SECCIÓN 8: VENTAJAS COMPETITIVAS */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45 }}
        className="bg-industrial-800/30 rounded-xl p-6 border border-industrial-600"
      >
        <h4 className="text-lg md:text-xl font-bold text-white mb-4 flex items-center">
          <CheckCircle className="text-success-400 mr-2" size={24} />
          Ventajas Competitivas de Rancho Nuevo
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            {
              titulo: 'Mayor Plusvalía del Mercado',
              descripcion: `${formatPercentage(ranchoNuevo.plusvaliaAnual)} anual vs ${formatPercentage(promedioCompetencia.plusvalia)} promedio`,
              icon: TrendingUp,
              bgClass: 'bg-success-500/10',
              borderClass: 'border-success-500/30',
              iconClass: 'text-success-400'
            },
            {
              titulo: 'Más Amenidades Premium',
              descripcion: '7 amenidades completas incluidas en el precio',
              icon: Award,
              bgClass: 'bg-teseo-500/10',
              borderClass: 'border-teseo-500/30',
              iconClass: 'text-teseo-400'
            },
            {
              titulo: 'Mejor Ubicación Estratégica',
              descripcion: '5 min del centro, cerca de todo',
              icon: MapPin,
              bgClass: 'bg-tech-500/10',
              borderClass: 'border-tech-500/30',
              iconClass: 'text-tech-400'
            },
            {
              titulo: 'Infraestructura Superior',
              descripcion: 'Calles de concreto, servicios subterráneos, cámaras',
              icon: Building2,
              bgClass: 'bg-warning-500/10',
              borderClass: 'border-warning-500/30',
              iconClass: 'text-warning-400'
            }
          ].map((ventaja, idx) => {
            const Icon = ventaja.icon
            return (
              <motion.div
                key={idx}
                className={`flex items-start space-x-3 p-4 rounded-lg ${ventaja.bgClass} border ${ventaja.borderClass}`}
                whileHover={{ x: 4 }}
              >
                <Icon className={`${ventaja.iconClass} flex-shrink-0 mt-1`} size={20} />
                <div>
                  <p className="text-white font-semibold mb-1">{ventaja.titulo}</p>
                  <p className="text-industrial-300 text-sm">{ventaja.descripcion}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </motion.div>

      {/* 🎯 SECCIÓN 9: TABLA COMPARATIVA DETALLADA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-industrial-800/30 rounded-xl p-6 border border-industrial-600 overflow-x-auto"
      >
        <h4 className="text-lg md:text-xl font-bold text-white mb-4 flex items-center">
          <Building2 className="text-teseo-400 mr-2" size={24} />
          Tabla Comparativa Detallada - Top Desarrollos
        </h4>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px]">
            <thead className="bg-industrial-700">
              <tr className="border-b border-industrial-600">
                <th className="text-left text-xs md:text-sm font-semibold text-industrial-300 py-3 px-3 md:px-4">Desarrollo</th>
                <th className="text-right text-xs md:text-sm font-semibold text-industrial-300 py-3 px-3 md:px-4">Plusvalía</th>
                <th className="text-right text-xs md:text-sm font-semibold text-industrial-300 py-3 px-3 md:px-4">Precio</th>
                <th className="text-right text-xs md:text-sm font-semibold text-industrial-300 py-3 px-3 md:px-4">Área</th>
                <th className="text-center text-xs md:text-sm font-semibold text-industrial-300 py-3 px-3 md:px-4">Amenidades</th>
              </tr>
            </thead>
            <tbody>
              {/* Rancho Nuevo destacado */}
              <tr className="bg-teseo-500/10 border-2 border-teseo-500/50">
                <td className="py-4 px-3 md:px-4">
                  <div className="flex items-center space-x-2">
                    <Award className="text-teseo-400 flex-shrink-0" size={16} />
                    <span className="text-white font-bold text-sm md:text-base">{ranchoNuevo.nombre}</span>
                    <span className="px-2 py-0.5 bg-teseo-500 text-white text-xs rounded-full">TU ELECCIÓN</span>
                  </div>
                </td>
                <td className="text-right py-4 px-3 md:px-4">
                  <span className="px-2 md:px-3 py-1 bg-success-500/20 text-success-400 rounded-full font-bold text-sm md:text-base">
                    {formatPercentage(ranchoNuevo.plusvaliaAnual)}
                  </span>
                </td>
                <td className="text-right text-white font-bold py-4 px-3 md:px-4 text-sm md:text-base">{formatCurrency(ranchoNuevo.precioReal)}</td>
                <td className="text-right text-white py-4 px-3 md:px-4 text-sm md:text-base">{ranchoNuevo.area} m²</td>
                <td className="text-center text-success-400 font-bold py-4 px-3 md:px-4 text-sm md:text-base">{ranchoNuevo.amenidades.length}</td>
              </tr>

              {/* Competidores */}
              {competidores.map((comp, idx) => (
                <tr key={idx} className="border-b border-industrial-600/50 hover:bg-industrial-600/20">
                  <td className="py-3 px-3 md:px-4">
                    <span className="text-industrial-200 text-sm md:text-base">{comp.nombre}</span>
                  </td>
                  <td className="text-right py-3 px-3 md:px-4">
                    <span className="px-2 py-0.5 md:px-2 md:py-1 bg-industrial-700 text-industrial-300 rounded-full text-xs md:text-sm">
                      {formatPercentage(comp.plusvaliaAnual)}
                    </span>
                  </td>
                  <td className="text-right text-industrial-200 py-3 px-3 md:px-4 text-sm md:text-base">{formatCurrency(comp.precio)}</td>
                  <td className="text-right text-industrial-200 py-3 px-3 md:px-4 text-sm md:text-base">{comp.area} m²</td>
                  <td className="text-center text-industrial-300 py-3 px-3 md:px-4 text-sm md:text-base">{comp.amenidades}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* 💡 SECCIÓN 10: CTA PARA VENDEDORES */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-gradient-to-r from-success-600/20 to-emerald-600/20 border-2 border-success-500/50 rounded-xl p-6"
      >
        <div className="flex items-start space-x-4">
          <Info className="text-success-400 flex-shrink-0 mt-1" size={28} />
          <div>
            <h5 className="text-white font-bold text-lg md:text-xl mb-3">🎯 Argumento de Cierre para Vendedores</h5>
            <p className="text-industrial-200 mb-3 text-sm md:text-base">
              "Al invertir en <strong className="text-teseo-400">Rancho Nuevo</strong>, tu cliente no solo está comprando un terreno,
              está asegurando <strong className="text-success-400">{formatCurrency(diferenciaGananciaAnual)} más de ganancia cada año</strong> y{' '}
              <strong className="text-success-400">{formatCurrency(diferenciaGanancia5Years)} más en 5 años</strong> comparado con el promedio de la competencia."
            </p>
            <p className="text-industrial-200 text-sm md:text-base">
              "Eso es una diferencia de <strong className="text-success-400">{formatPercentage(diferenciaPlusvalia)}</strong> más de plusvalía
              cada año. <strong>Rancho Nuevo es la inversión más inteligente en Tulancingo</strong>."
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
