/**
 * Parser de XML de WordPress a JSON
 * Extrae solo posts publicados y genera estructura optimizada para React
 */

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import xml2js from 'xml2js'
import TurndownService from 'turndown'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// Configuración
const XML_PATH = path.join(__dirname, '..', 'blogdatalpine.WordPress.2025-10-15.xml')
const OUTPUT_DIR = path.join(__dirname, '..', 'src', 'data')
const POSTS_OUTPUT = path.join(OUTPUT_DIR, 'blogPosts.json')
const CATEGORIES_OUTPUT = path.join(OUTPUT_DIR, 'categories.json')

// Inicializar Turndown para convertir HTML a Markdown
const turndownService = new TurndownService({
  headingStyle: 'atx',
  codeBlockStyle: 'fenced'
})

// Helper: Extraer texto limpio de CDATA
function cleanCDATA(text) {
  if (!text || !text[0]) return ''
  return text[0].trim()
}

// Helper: Parsear contenido WordPress (Gutenberg blocks) a Markdown
function parseWordPressContent(content) {
  if (!content) return ''

  // Remover comentarios de Gutenberg
  let cleaned = content.replace(/<!-- wp:.*?-->/g, '')

  // Remover bloques de keywords/spam (el problema del blog actual)
  cleaned = cleaned.replace(/<p>Post Views:.*?<\/p>/gi, '')
  cleaned = cleaned.replace(/<p>(bienes raíces|análisis de datos|DatAlpine).*?<\/p>/gi, '')

  // Convertir a Markdown
  const markdown = turndownService.turndown(cleaned)

  return markdown.trim()
}

// Helper: Generar slug SEO-friendly
function generateSlug(title) {
  return title
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // Remover acentos
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim()
}

// Helper: Extraer valor de postmeta
function getPostMeta(postmeta, key) {
  if (!postmeta) return null
  const meta = postmeta.find(m => m['wp:meta_key']?.[0] === key)
  return meta ? cleanCDATA(meta['wp:meta_value']) : null
}

// Helper: Generar excerpt de contenido
function generateExcerpt(content, maxLength = 200) {
  const text = content
    .replace(/[#*_`]/g, '') // Remover markdown
    .replace(/\n+/g, ' ')
    .trim()

  if (text.length <= maxLength) return text
  return text.substring(0, maxLength).trim() + '...'
}

// Helper: Extraer datos de ciudad del post
function extractCityData(content, categories) {
  // Detectar ciudad por categoría
  const cityCategories = ['queretaro', 'guadalajara', 'puebla', 'veracruz',
                          'pachuca', 'los-cabos', 'puerto-vallarta', 'cdmx',
                          'monterrey', 'merida', 'cancun', 'playa-del-carmen']

  const citySlug = categories.find(cat => cityCategories.includes(cat.slug))?.slug

  if (!citySlug) return null

  // Mapping básico de datos (se expandirá en cityData.json)
  const cityMap = {
    'queretaro': { ciudad: 'Querétaro', estado: 'Querétaro' },
    'guadalajara': { ciudad: 'Guadalajara', estado: 'Jalisco' },
    'puebla': { ciudad: 'Puebla', estado: 'Puebla' },
    'veracruz': { ciudad: 'Veracruz', estado: 'Veracruz' },
    'pachuca': { ciudad: 'Pachuca', estado: 'Hidalgo' },
    'los-cabos': { ciudad: 'Los Cabos', estado: 'Baja California Sur' },
    'puerto-vallarta': { ciudad: 'Puerto Vallarta', estado: 'Jalisco' },
    'cdmx': { ciudad: 'Ciudad de México', estado: 'CDMX' },
    'monterrey': { ciudad: 'Monterrey', estado: 'Nuevo León' },
    'merida': { ciudad: 'Mérida', estado: 'Yucatán' },
    'cancun': { ciudad: 'Cancún', estado: 'Quintana Roo' },
    'playa-del-carmen': { ciudad: 'Playa del Carmen', estado: 'Quintana Roo' }
  }

  return cityMap[citySlug] || null
}

// Main: Parsear XML
async function parseWordPressXML() {
  console.log('🔍 Leyendo archivo XML...')

  const xmlContent = fs.readFileSync(XML_PATH, 'utf-8')

  console.log('🔧 Parseando XML...')
  const parser = new xml2js.Parser()
  const result = await parser.parseStringPromise(xmlContent)

  const channel = result.rss.channel[0]
  const items = channel.item || []

  console.log(`📦 Total items en XML: ${items.length}`)

  // Arrays para resultados
  const posts = []
  const categoriesMap = new Map()

  // Procesar cada item
  let publishedCount = 0
  let skippedCount = 0

  for (const item of items) {
    const postType = cleanCDATA(item['wp:post_type'])
    const status = cleanCDATA(item['wp:status'])

    // Filtrar: solo posts publicados (no attachments, no drafts)
    if (postType !== 'post' || status !== 'publish') {
      skippedCount++
      continue
    }

    publishedCount++

    // Extraer datos básicos
    const postId = cleanCDATA(item['wp:post_id'])
    const title = cleanCDATA(item.title)
    const slug = cleanCDATA(item['wp:post_name']) || generateSlug(title)
    const content = cleanCDATA(item['content:encoded'])
    const publishedAt = cleanCDATA(item.pubDate)
    const author = cleanCDATA(item['dc:creator'])

    // Extraer categorías
    const categories = []
    if (item.category) {
      for (const cat of item.category) {
        if (cat.$ && cat.$.domain === 'category') {
          const catSlug = cat.$.nicename
          const catName = cat._
          categories.push({ slug: catSlug, name: catName })

          // Agregar a mapa de categorías
          if (!categoriesMap.has(catSlug)) {
            categoriesMap.set(catSlug, {
              slug: catSlug,
              name: catName,
              postCount: 0
            })
          }
          categoriesMap.get(catSlug).postCount++
        }
      }
    }

    // Determinar categoría principal (la primera no-"uncategorized")
    const primaryCategory = categories.find(c => c.slug !== 'uncategorized') || categories[0]

    // Parsear contenido
    const parsedContent = parseWordPressContent(content)
    const excerpt = generateExcerpt(parsedContent)

    // Extraer metadata
    const postmeta = item['wp:postmeta'] || []
    const thumbnailId = getPostMeta(postmeta, '_thumbnail_id')

    // Extraer URL de imagen destacada (si existe)
    let featuredImage = null
    if (thumbnailId) {
      // Buscar el attachment correspondiente
      const attachment = items.find(i =>
        cleanCDATA(i['wp:post_id']) === thumbnailId &&
        cleanCDATA(i['wp:post_type']) === 'attachment'
      )
      if (attachment) {
        const imageUrl = cleanCDATA(attachment['wp:attachment_url'])
        if (imageUrl) {
          featuredImage = {
            url: imageUrl,
            alt: title,
            width: 1200,
            height: 630
          }
        }
      }
    }

    // Extraer datos de ciudad
    const cityData = extractCityData(parsedContent, categories)

    // Construir objeto de post
    const post = {
      id: `post-${postId}`,
      slug,
      title,

      // Categorización
      category: primaryCategory ? {
        slug: primaryCategory.slug,
        name: primaryCategory.name
      } : null,

      allCategories: categories,

      // SEO básico (se generará dinámicamente en componentes)
      seo: {
        metaTitle: `${title} | DatAlpine`,
        metaDescription: excerpt,
        focusKeyword: slug.split('-').slice(0, 3).join(' ')
      },

      // Contenido
      excerpt,
      content: parsedContent,

      // Metadata única por ciudad
      cityData,

      // Media
      featuredImage,

      // Autor
      author: {
        name: author,
        slug: generateSlug(author)
      },

      // Fechas
      publishedAt,

      // Flags
      status: 'published',
      featured: false // Se puede marcar manualmente después
    }

    posts.push(post)
  }

  console.log(`✅ Posts publicados procesados: ${publishedCount}`)
  console.log(`⏭️  Items omitidos (drafts/attachments): ${skippedCount}`)

  // Convertir mapa de categorías a array
  const categories = Array.from(categoriesMap.values())
    .filter(cat => cat.slug !== 'uncategorized') // Remover "uncategorized"
    .sort((a, b) => b.postCount - a.postCount) // Ordenar por cantidad de posts

  console.log(`📂 Categorías encontradas: ${categories.length}`)

  // Guardar archivos JSON
  console.log('💾 Guardando archivos JSON...')

  fs.writeFileSync(
    POSTS_OUTPUT,
    JSON.stringify(posts, null, 2),
    'utf-8'
  )
  console.log(`✅ Posts guardados en: ${POSTS_OUTPUT}`)

  fs.writeFileSync(
    CATEGORIES_OUTPUT,
    JSON.stringify(categories, null, 2),
    'utf-8'
  )
  console.log(`✅ Categorías guardadas en: ${CATEGORIES_OUTPUT}`)

  // Generar reporte
  console.log('\n📊 REPORTE FINAL:')
  console.log(`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`)
  console.log(`Total posts publicados: ${posts.length}`)
  console.log(`Total categorías: ${categories.length}`)
  console.log(`Posts con imagen: ${posts.filter(p => p.featuredImage).length}`)
  console.log(`Posts con cityData: ${posts.filter(p => p.cityData).length}`)
  console.log(`\nTop 5 Categorías:`)
  categories.slice(0, 5).forEach((cat, i) => {
    console.log(`  ${i + 1}. ${cat.name} (${cat.postCount} posts)`)
  })
  console.log(`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`)

  return { posts, categories }
}

// Ejecutar
parseWordPressXML()
  .then(() => {
    console.log('\n✅ Parsing completado exitosamente!')
    console.log('📁 Archivos generados en: src/data/')
  })
  .catch(error => {
    console.error('\n❌ Error al parsear XML:', error)
    process.exit(1)
  })
