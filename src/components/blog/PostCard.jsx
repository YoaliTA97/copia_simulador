/**
 * PostCard - Tarjeta de preview de post de blog
 * Usada en listados, categorías y blog hub
 */

import { motion } from 'framer-motion'
import { Calendar, User, ArrowRight, MapPin } from 'lucide-react'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'

export default function PostCard({ post, onNavigate }) {
  const handleClick = () => {
    onNavigate(`blog-${post.category?.slug}-${post.slug}`)
  }

  // Formatear fecha
  const formattedDate = format(new Date(post.publishedAt), "dd 'de' MMMM, yyyy", { locale: es })

  return (
    <motion.article
      className="card-glass group cursor-pointer overflow-hidden h-full flex flex-col"
      whileHover={{ y: -5 }}
      onClick={handleClick}
    >
      {/* Imagen destacada */}
      {post.featuredImage && (
        <div className="relative h-48 overflow-hidden">
          <img
            src={post.featuredImage.url}
            alt={post.featuredImage.alt}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
          {/* Badge de categoría */}
          {post.category && (
            <div className={`absolute top-4 left-4 px-3 py-1 bg-${post.cityData ? 'warning' : 'tech'}-500/90 backdrop-blur-sm rounded-full`}>
              <span className="text-xs font-semibold text-white">
                {post.category.name}
              </span>
            </div>
          )}
        </div>
      )}

      {/* Contenido */}
      <div className="p-6 flex-1 flex flex-col">
        {/* Metadata */}
        <div className="flex items-center gap-4 text-xs text-industrial-400 mb-3">
          <div className="flex items-center gap-1">
            <Calendar size={14} />
            <span>{formattedDate}</span>
          </div>
          <div className="flex items-center gap-1">
            <User size={14} />
            <span>{post.author.name}</span>
          </div>
          {post.cityData && (
            <div className="flex items-center gap-1">
              <MapPin size={14} />
              <span>{post.cityData.ciudad}</span>
            </div>
          )}
        </div>

        {/* Título */}
        <h3 className="text-xl font-bold text-white mb-3 group-hover:text-teseo-400 transition-colors line-clamp-2">
          {post.title}
        </h3>

        {/* Excerpt */}
        <p className="text-sm text-industrial-300 mb-4 line-clamp-3 flex-1">
          {post.excerpt.replace(/!\[.*?\]\(.*?\)/g, '').trim()}
        </p>

        {/* CTA */}
        <div className="flex items-center gap-2 text-teseo-400 font-semibold text-sm group-hover:gap-3 transition-all">
          <span>Leer más</span>
          <ArrowRight size={16} />
        </div>
      </div>
    </motion.article>
  )
}
