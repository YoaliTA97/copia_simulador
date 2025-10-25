/**
 * CategoryHub - Hub por ciudad/categoría
 * Muestra datos de la ciudad + posts relacionados
 */

import { useState, useMemo, useEffect } from 'react'
import { motion } from 'framer-motion'
import { MapPin, TrendingUp, Home, DollarSign, Calendar, ArrowLeft, ArrowRight } from 'lucide-react'
import PostCard from '../../components/blog/PostCard'
import { generateCategorySchema, SchemaScript } from '../../utils/generateSchema.jsx'

export default function CategoryHub({ categorySlug, onNavigate }) {
  const [blogPosts, setBlogPosts] = useState([])
  const [categories, setCategories] = useState([])
  const [cityDataMap, setCityDataMap] = useState({})
  const [loading, setLoading] = useState(true)

  // Load data on mount
  useEffect(() => {
    Promise.all([
      fetch('/data/blogPosts.json').then(r => r.json()),
      fetch('/data/categories.json').then(r => r.json()),
      fetch('/data/cityData.json').then(r => r.json())
    ])
      .then(([posts, cats, cities]) => {
        setBlogPosts(posts)
        setCategories(cats)
        setCityDataMap(cities)
        setLoading(false)
      })
      .catch(err => {
        console.error('Error loading blog data:', err)
        setLoading(false)
      })
  }, [])

  // Obtener datos de categoría y ciudad
  const category = categories.find(c => c.slug === categorySlug)
  const cityData = cityDataMap[categorySlug]

  // Filtrar posts de esta categoría
  const categoryPosts = useMemo(() => {
    return blogPosts.filter(post => post.category?.slug === categorySlug)
  }, [categorySlug, blogPosts])

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-industrial-900 via-industrial-800 to-industrial-900 py-20 px-4 flex items-center justify-center">
        <div className="text-center">
          <motion.div
            className="w-16 h-16 border-4 border-teseo-500 border-t-transparent rounded-full mx-auto mb-4"
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          />
          <p className="text-white text-lg">Cargando categoría...</p>
        </div>
      </div>
    )
  }

  if (!category) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-industrial-900 via-industrial-800 to-industrial-900 py-20 px-4 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-white mb-4">Categoría no encontrada</h1>
          <button onClick={() => onNavigate('blog')} className="btn-secondary">
            Volver al Blog
          </button>
        </div>
      </div>
    )
  }

  // Schema JSON-LD
  const schema = generateCategorySchema(category, cityData)

  return (
    <div className="min-h-screen bg-gradient-to-br from-industrial-900 via-industrial-800 to-industrial-900 industrial-grid py-20 px-4">
      <SchemaScript schema={schema} />

      <div className="max-w-7xl mx-auto">
        {/* Back button */}
        <motion.button
          onClick={() => onNavigate('blog')}
          className="inline-flex items-center gap-2 text-industrial-300 hover:text-teseo-400 transition-colors mb-8"
          whileHover={{ x: -5 }}
        >
          <ArrowLeft size={20} />
          <span>Volver al Blog</span>
        </motion.button>

        {/* Header con datos de ciudad */}
        <motion.div
          className="card-glass-strong p-8 md:p-12 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-start gap-4 mb-6">
            <div className={`w-16 h-16 rounded-2xl bg-${cityData?.color || 'warning'}-500/20 flex items-center justify-center`}>
              <MapPin className={`text-${cityData?.color || 'warning'}-400`} size={32} />
            </div>
            <div className="flex-1">
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">
                {category.name}
              </h1>
              {cityData && (
                <p className="text-lg text-industrial-300">
                  {cityData.descripcion}
                </p>
              )}
              <div className="flex items-center gap-2 mt-3 text-sm text-industrial-400">
                <Calendar size={16} />
                <span>{category.postCount} artículos publicados</span>
              </div>
            </div>
          </div>

          {/* Estadísticas de ciudad */}
          {cityData?.mercado && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
              <div className="bg-industrial-800/50 p-4 rounded-lg">
                <div className="flex items-center gap-2 text-xs text-industrial-400 mb-2">
                  <DollarSign size={14} />
                  <span>Costo por m²</span>
                </div>
                <p className="text-2xl font-bold text-success-400">
                  ${(cityData.mercado.costoM2Promedio).toLocaleString()}
                </p>
              </div>

              <div className="bg-industrial-800/50 p-4 rounded-lg">
                <div className="flex items-center gap-2 text-xs text-industrial-400 mb-2">
                  <TrendingUp size={14} />
                  <span>Plusvalía Anual</span>
                </div>
                <p className="text-2xl font-bold text-warning-400">
                  +{cityData.mercado.plusvaliaAnual}%
                </p>
              </div>

              <div className="bg-industrial-800/50 p-4 rounded-lg">
                <div className="flex items-center gap-2 text-xs text-industrial-400 mb-2">
                  <Home size={14} />
                  <span>Proyectos Activos</span>
                </div>
                <p className="text-2xl font-bold text-tech-400">
                  {cityData.mercado.proyectosActivos}
                </p>
              </div>

              <div className="bg-industrial-800/50 p-4 rounded-lg">
                <div className="flex items-center gap-2 text-xs text-industrial-400 mb-2">
                  <TrendingUp size={14} />
                  <span>Absorción</span>
                </div>
                <p className="text-2xl font-bold text-teseo-400">
                  {cityData.mercado.absorcionResidencial}%
                </p>
              </div>
            </div>
          )}

          {/* Ventajas competitivas */}
          {cityData?.ventajasCompetitivas && (
            <div className="mt-8">
              <h3 className="text-lg font-bold text-white mb-4">Ventajas Competitivas</h3>
              <div className="grid md:grid-cols-2 gap-3">
                {cityData.ventajasCompetitivas.map((ventaja, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <div className={`w-1.5 h-1.5 rounded-full bg-${cityData.color}-400 mt-2 flex-shrink-0`} />
                    <span className="text-sm text-industrial-300">{ventaja}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>

        {/* Listado de posts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-2xl font-bold text-white mb-6">
            Artículos sobre {category.name}
          </h2>

          {categoryPosts.length === 0 ? (
            <div className="card-glass p-12 text-center">
              <p className="text-industrial-400 text-lg">
                No hay artículos publicados en esta categoría
              </p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {categoryPosts.map((post, index) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <PostCard post={post} onNavigate={onNavigate} />
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>

        {/* CTA al simulador */}
        {cityData && (
          <motion.div
            className="mt-16 card-glass-strong p-12 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <h3 className="text-2xl font-bold text-white mb-4">
              ¿Quieres analizar tu proyecto en <span className="glow-text">{cityData.nombre}</span>?
            </h3>
            <p className="text-industrial-300 mb-6 max-w-2xl mx-auto">
              Usa nuestro simulador para obtener proyecciones financieras específicas de {cityData.nombre}
            </p>
            <motion.button
              onClick={() => onNavigate('simulador')}
              className="btn-primary px-8 py-3 inline-flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span>Simular en {cityData.nombre}</span>
              <ArrowRight size={20} />
            </motion.button>
          </motion.div>
        )}
      </div>
    </div>
  )
}
