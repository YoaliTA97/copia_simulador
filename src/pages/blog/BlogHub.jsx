/**
 * BlogHub - Página principal del blog
 * Muestra posts destacados, filtros por categoría y listado completo
 */

import { useState, useMemo, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Search, BookOpen, TrendingUp, ArrowRight } from 'lucide-react'
import PostCard from '../../components/blog/PostCard'

export default function BlogHub({ onNavigate }) {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [blogPosts, setBlogPosts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)

  // Load data on mount
  useEffect(() => {
    Promise.all([
      fetch('/data/blogPosts.json').then(r => r.json()),
      fetch('/data/categories.json').then(r => r.json())
    ])
      .then(([posts, cats]) => {
        setBlogPosts(posts)
        setCategories(cats)
        setLoading(false)
      })
      .catch(err => {
        console.error('Error loading blog data:', err)
        setLoading(false)
      })
  }, [])

  // Filtrar posts
  const filteredPosts = useMemo(() => {
    let filtered = blogPosts

    // Filtrar por categoría
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(post => post.category?.slug === selectedCategory)
    }

    // Filtrar por búsqueda
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(post =>
        post.title.toLowerCase().includes(query) ||
        post.excerpt.toLowerCase().includes(query) ||
        post.category?.name.toLowerCase().includes(query)
      )
    }

    return filtered
  }, [selectedCategory, searchQuery])

  // Posts destacados (primeros 3)
  const featuredPosts = blogPosts.slice(0, 3)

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
          <p className="text-white text-lg">Cargando blog...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-industrial-900 via-industrial-800 to-industrial-900 industrial-grid py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-teseo-500/10 border border-teseo-500/30 rounded-full mb-4">
            <BookOpen size={20} className="text-teseo-400" />
            <span className="text-teseo-400 text-sm font-semibold">
              {blogPosts.length} Artículos Publicados
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Blog <span className="glow-text">DatAlpine</span>
          </h1>
          <p className="text-xl text-industrial-300 max-w-3xl mx-auto">
            Insights del mercado inmobiliario mexicano con análisis de datos y tendencias
          </p>
        </motion.div>

        {/* Barra de búsqueda y filtros */}
        <motion.div
          className="card-glass-strong p-6 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          {/* Búsqueda */}
          <div className="relative mb-6">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-industrial-400" size={20} />
            <input
              type="text"
              placeholder="Buscar artículos..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-industrial-800/50 border border-industrial-700 rounded-lg text-white placeholder-industrial-400 focus:outline-none focus:border-teseo-500 transition-colors"
            />
          </div>

          {/* Filtros de categoría */}
          <div className="flex flex-wrap gap-2">
            <motion.button
              onClick={() => setSelectedCategory('all')}
              className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                selectedCategory === 'all'
                  ? 'bg-teseo-500 text-white'
                  : 'bg-industrial-800 text-industrial-300 hover:bg-industrial-700'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Todos ({blogPosts.length})
            </motion.button>

            {categories.slice(0, 10).map(category => (
              <motion.button
                key={category.slug}
                onClick={() => setSelectedCategory(category.slug)}
                className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                  selectedCategory === category.slug
                    ? 'bg-warning-500 text-white'
                    : 'bg-industrial-800 text-industrial-300 hover:bg-industrial-700'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {category.name} ({category.postCount})
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Posts destacados */}
        {selectedCategory === 'all' && !searchQuery && (
          <motion.div
            className="mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-center gap-2 mb-6">
              <TrendingUp className="text-teseo-400" size={24} />
              <h2 className="text-2xl font-bold text-white">
                Artículos Destacados
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {featuredPosts.map((post, index) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                >
                  <PostCard post={post} onNavigate={onNavigate} />
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Todos los posts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white">
              {searchQuery ? 'Resultados de búsqueda' : selectedCategory === 'all' ? 'Todos los Artículos' : categories.find(c => c.slug === selectedCategory)?.name}
            </h2>
            <span className="text-industrial-400 text-sm">
              {filteredPosts.length} artículo{filteredPosts.length !== 1 ? 's' : ''}
            </span>
          </div>

          {filteredPosts.length === 0 ? (
            <div className="card-glass p-12 text-center">
              <p className="text-industrial-400 text-lg">
                No se encontraron artículos
              </p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPosts.map((post, index) => (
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

        {/* CTA */}
        <motion.div
          className="mt-16 card-glass-strong p-12 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <h3 className="text-2xl font-bold text-white mb-4">
            ¿Listo para <span className="glow-text">analizar tu proyecto</span>?
          </h3>
          <p className="text-industrial-300 mb-6 max-w-2xl mx-auto">
            Usa nuestro simulador financiero para obtener proyecciones precisas y análisis de viabilidad
          </p>
          <motion.button
            onClick={() => onNavigate('simulador')}
            className="btn-primary px-8 py-3 inline-flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span>Ir al Simulador</span>
            <ArrowRight size={20} />
          </motion.button>
        </motion.div>
      </div>
    </div>
  )
}
