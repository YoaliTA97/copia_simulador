/**
 * BlogPost - Página individual de post
 * Muestra el contenido completo del post con Schema SEO
 */

import { useMemo, useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Calendar, User, MapPin, ArrowLeft, ArrowRight, Clock } from 'lucide-react'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'
import ReactMarkdown from 'react-markdown'
import PostCard from '../../components/blog/PostCard'
import { generateArticleSchema, generateBreadcrumbSchema, SchemaScript } from '../../utils/generateSchema.jsx'

export default function BlogPost({ categorySlug, postSlug, onNavigate }) {
  const [blogPosts, setBlogPosts] = useState([])
  const [loading, setLoading] = useState(true)

  // Load data on mount
  useEffect(() => {
    fetch('/data/blogPosts.json')
      .then(r => r.json())
      .then(posts => {
        setBlogPosts(posts)
        setLoading(false)
      })
      .catch(err => {
        console.error('Error loading blog data:', err)
        setLoading(false)
      })
  }, [])

  // Buscar el post
  const post = useMemo(() => {
    return blogPosts.find(p => p.slug === postSlug && p.category?.slug === categorySlug)
  }, [categorySlug, postSlug, blogPosts])

  // Posts relacionados (misma categoría, diferentes posts)
  const relatedPosts = useMemo(() => {
    if (!post) return []
    return blogPosts
      .filter(p => p.category?.slug === categorySlug && p.id !== post.id)
      .slice(0, 3)
  }, [post, categorySlug, blogPosts])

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
          <p className="text-white text-lg">Cargando artículo...</p>
        </div>
      </div>
    )
  }

  if (!post) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-industrial-900 via-industrial-800 to-industrial-900 py-20 px-4 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-white mb-4">Artículo no encontrado</h1>
          <button onClick={() => onNavigate('blog')} className="btn-secondary">
            Volver al Blog
          </button>
        </div>
      </div>
    )
  }

  // Formatear fecha
  const formattedDate = format(new Date(post.publishedAt), "dd 'de' MMMM, yyyy", { locale: es })

  // Calcular tiempo de lectura (aproximado)
  const readingTime = Math.ceil(post.content.split(' ').length / 200) // 200 palabras por minuto

  // Schema JSON-LD
  const articleSchema = generateArticleSchema(post)
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Inicio', url: 'https://datalpine.mx' },
    { name: 'Blog', url: 'https://datalpine.mx/blog' },
    { name: post.category?.name || 'Artículo', url: `https://datalpine.mx/blog/${post.category?.slug}` },
    { name: post.title, url: `https://datalpine.mx/blog/${categorySlug}/${postSlug}` }
  ])

  return (
    <div className="min-h-screen bg-gradient-to-br from-industrial-900 via-industrial-800 to-industrial-900 industrial-grid py-20 px-4">
      <SchemaScript schema={articleSchema} />
      <SchemaScript schema={breadcrumbSchema} />

      <div className="max-w-4xl mx-auto">
        {/* Breadcrumbs */}
        <motion.div
          className="flex items-center gap-2 text-sm text-industrial-400 mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <button onClick={() => onNavigate('home')} className="hover:text-teseo-400 transition-colors">
            Inicio
          </button>
          <span>/</span>
          <button onClick={() => onNavigate('blog')} className="hover:text-teseo-400 transition-colors">
            Blog
          </button>
          <span>/</span>
          <button onClick={() => onNavigate(`blog-${categorySlug}`)} className="hover:text-teseo-400 transition-colors">
            {post.category?.name}
          </button>
          <span>/</span>
          <span className="text-white">{post.title}</span>
        </motion.div>

        {/* Back button */}
        <motion.button
          onClick={() => onNavigate(`blog-${categorySlug}`)}
          className="inline-flex items-center gap-2 text-industrial-300 hover:text-teseo-400 transition-colors mb-8"
          whileHover={{ x: -5 }}
        >
          <ArrowLeft size={20} />
          <span>Volver a {post.category?.name}</span>
        </motion.button>

        <article className="card-glass-strong">
          {/* Header */}
          <header className="p-8 md:p-12 border-b border-industrial-700">
            {/* Categoría */}
            {post.category && (
              <motion.button
                onClick={() => onNavigate(`blog-${post.category.slug}`)}
                className={`inline-block px-3 py-1 bg-warning-500/20 border border-warning-500/50 rounded-full text-warning-400 text-xs font-semibold mb-4 hover:bg-warning-500/30 transition-colors`}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                {post.category.name}
              </motion.button>
            )}

            {/* Título */}
            <motion.h1
              className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              {post.title}
            </motion.h1>

            {/* Metadata */}
            <motion.div
              className="flex flex-wrap items-center gap-4 text-sm text-industrial-300"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="flex items-center gap-2">
                <User size={16} />
                <span>{post.author.name}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar size={16} />
                <span>{formattedDate}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={16} />
                <span>{readingTime} min de lectura</span>
              </div>
              {post.cityData && (
                <div className="flex items-center gap-2">
                  <MapPin size={16} />
                  <span>{post.cityData.ciudad}, {post.cityData.estado}</span>
                </div>
              )}
            </motion.div>
          </header>

          {/* Imagen destacada */}
          {post.featuredImage && (
            <motion.div
              className="relative h-96 overflow-hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <img
                src={post.featuredImage.url}
                alt={post.featuredImage.alt}
                className="w-full h-full object-cover"
              />
            </motion.div>
          )}

          {/* Contenido */}
          <motion.div
            className="p-8 md:p-12 prose prose-invert prose-lg max-w-none"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <ReactMarkdown
              components={{
                h1: ({node, ...props}) => <h2 className="text-3xl md:text-4xl font-bold text-white mt-10 mb-6 leading-tight" {...props} />,
                h2: ({node, ...props}) => <h3 className="text-2xl md:text-3xl font-bold text-white mt-8 mb-4 leading-tight" {...props} />,
                h3: ({node, ...props}) => <h4 className="text-xl md:text-2xl font-bold text-white mt-6 mb-3" {...props} />,
                h4: ({node, ...props}) => <h5 className="text-lg md:text-xl font-semibold text-warning-400 mt-4 mb-2" {...props} />,
                p: ({node, ...props}) => <p className="text-industrial-200 text-base md:text-lg leading-relaxed mb-6" {...props} />,
                a: ({node, ...props}) => <a className="text-teseo-400 hover:text-teseo-300 underline underline-offset-2 transition-colors" target="_blank" rel="noopener noreferrer" {...props} />,
                ul: ({node, ...props}) => <ul className="list-disc list-outside ml-6 space-y-3 text-industrial-200 mb-6" {...props} />,
                ol: ({node, ...props}) => <ol className="list-decimal list-outside ml-6 space-y-3 text-industrial-200 mb-6" {...props} />,
                li: ({node, ...props}) => <li className="text-industrial-200 leading-relaxed" {...props} />,
                blockquote: ({node, ...props}) => (
                  <blockquote className="border-l-4 border-teseo-500 bg-industrial-800/30 pl-6 py-4 italic text-industrial-200 my-6 rounded-r-lg" {...props} />
                ),
                img: ({node, ...props}) => (
                  <div className="my-8">
                    <img className="rounded-xl w-full h-auto shadow-2xl shadow-industrial-950/50" loading="lazy" {...props} />
                  </div>
                ),
                strong: ({node, ...props}) => <strong className="text-white font-bold" {...props} />,
                em: ({node, ...props}) => <em className="text-industrial-100 italic" {...props} />,
                code: ({node, ...props}) => <code className="bg-industrial-800 text-warning-400 px-2 py-1 rounded text-sm font-mono" {...props} />,
                pre: ({node, ...props}) => (
                  <pre className="bg-industrial-950 border border-industrial-700 p-4 rounded-lg overflow-x-auto my-6" {...props} />
                ),
              }}
            >
              {post.content}
            </ReactMarkdown>
          </motion.div>

          {/* CTA Contextual */}
          {post.cityData && (
            <motion.div
              className="m-8 md:m-12 p-8 bg-gradient-to-r from-teseo-500/20 to-tech-500/20 border border-teseo-500/30 rounded-xl text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <p className="text-lg text-white mb-4">
                ¿Quieres analizar tu proyecto en <strong>{post.cityData.ciudad}</strong>?
              </p>
              <motion.button
                onClick={() => onNavigate('simulador')}
                className="btn-primary px-6 py-3 inline-flex items-center gap-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span>Ir al Simulador</span>
                <ArrowRight size={18} />
              </motion.button>
            </motion.div>
          )}
        </article>

        {/* Posts relacionados */}
        {relatedPosts.length > 0 && (
          <motion.div
            className="mt-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <h2 className="text-2xl font-bold text-white mb-6">
              Artículos Relacionados
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {relatedPosts.map((relatedPost, index) => (
                <motion.div
                  key={relatedPost.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 + index * 0.1 }}
                >
                  <PostCard post={relatedPost} onNavigate={onNavigate} />
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}
