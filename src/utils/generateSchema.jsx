/**
 * Generador de Schema JSON-LD para SEO
 * Genera automáticamente schema para posts, categorías y páginas
 */

/**
 * Schema para un post de blog
 */
export function generateArticleSchema(post) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": post.title,
    "datePublished": post.publishedAt,
    "dateModified": post.publishedAt,
    "author": {
      "@type": "Person",
      "name": post.author.name,
      "url": `https://datalpine.mx/blog/author/${post.author.slug}`
    },
    "publisher": {
      "@type": "Organization",
      "name": "DatAlpine",
      "url": "https://datalpine.mx",
      "logo": {
        "@type": "ImageObject",
        "url": "https://datalpine.mx/logo.webp"
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://datalpine.mx/blog/${post.category?.slug}/${post.slug}`
    }
  }

  // Agregar imagen si existe
  if (post.featuredImage) {
    schema.image = {
      "@type": "ImageObject",
      "url": post.featuredImage.url,
      "width": post.featuredImage.width,
      "height": post.featuredImage.height
    }
  }

  // Agregar about (Place) si es un post de ciudad
  if (post.cityData) {
    schema.about = {
      "@type": "Place",
      "name": `${post.cityData.ciudad}, ${post.cityData.estado}`,
      "address": {
        "@type": "PostalAddress",
        "addressRegion": post.cityData.estado,
        "addressCountry": "MX"
      }
    }
  }

  return schema
}

/**
 * Schema para una categoría/hub de ciudad
 */
export function generateCategorySchema(category, cityData) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": `Mercado Inmobiliario en ${category.name}`,
    "description": cityData?.descripcion || `Análisis del mercado inmobiliario en ${category.name}`,
    "url": `https://datalpine.mx/blog/${category.slug}`,
    "publisher": {
      "@type": "Organization",
      "name": "DatAlpine",
      "url": "https://datalpine.mx"
    }
  }

  // Agregar about (Place) si hay cityData
  if (cityData) {
    schema.about = {
      "@type": "Place",
      "name": `${cityData.nombre}, ${cityData.estado}`,
      "address": {
        "@type": "PostalAddress",
        "addressRegion": cityData.estado,
        "addressCountry": "MX"
      }
    }

    // Agregar datos estadísticos
    if (cityData.poblacion) {
      schema.about.population = cityData.poblacion
    }
  }

  return schema
}

/**
 * Schema para BreadcrumbList
 */
export function generateBreadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": item.url
    }))
  }
}

/**
 * Schema para FAQPage
 */
export function generateFAQSchema(faqs) {
  if (!faqs || faqs.length === 0) return null

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  }
}

/**
 * Componente para insertar Schema en el head
 */
export function SchemaScript({ schema }) {
  if (!schema) return null

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}
