# 📐 Arquitectura de Blog - Datalpine React

## ❌ ERRORES A EVITAR (del blog WordPress actual)

### 1. **Bloqueos de Rastreo (406/403)**
**Error actual:** El WAF bloquea Googlebot
**Solución React:**
- Server-side rendering (SSR) con Next.js o Vite SSR
- Headers correctos en producción (Vercel/Netlify)
- Sitemap.xml estático generado en build
- robots.txt sin bloqueos

### 2. **Canibalización por Archivos/Fechas**
**Error actual:** `/blog/2025/10/10/`, `/blog/2025/07/`, `/blog/author/miriam/` indexados
**Solución React:**
- **NO crear rutas por fecha** (`/blog/:year/:month/:day/:slug`)
- **SÍ usar rutas semánticas** (`/blog/:category/:slug`)
- Ejemplo: `/blog/queretaro/mejores-zonas-inversion-2024`
- Páginas de autor con `<meta name="robots" content="noindex, follow" />`

### 3. **Keyword Stuffing + Contenido Duplicado**
**Error actual:** Bloques de texto repetido en 68 posts de Querétaro/Puebla/Veracruz
**Solución React:**
- **Componentes reutilizables** pero con props únicos por ciudad
- Ejemplo:
```jsx
<CityInsights
  ciudad="Querétaro"
  costoM2={8500}
  plusvaliaAnual={6.3}
  datosUnicos={{
    nearshoring: true,
    aeropuerto: "Internacional QRO",
    universidades: ["UNAM", "Tec Monterrey"]
  }}
/>
```
- **Nunca duplicar párrafos enteros** (hacer templates con variables)

### 4. **Dispersión por Subdominios**
**Error actual:** `blog.datalpine.mx` + `datalpine.mx/blog` dividiendo autoridad
**Solución React:**
- **Un solo blog:** `datalpine.mx/blog`
- Si hay versión inglés: `datalpine.mx/en/blog` (NO `en.datalpine.mx`)

### 5. **Señales E-E-A-T débiles**
**Error actual:** Tema genérico sin schema, bio de autor, fuentes
**Solución React:**
- Schema JSON-LD en cada post (Article + Organization + Place)
- Componente `<AuthorBio />` con foto, LinkedIn, especialidad
- Componente `<DataSources />` con badges de INEGI/SHF/Banxico

---

## ✅ ARQUITECTURA RECOMENDADA (React + SEO-first)

### **Estructura de URLs (flat + semántica)**

```
datalpine.mx/
├── /                              # HomePage (landing principal)
├── /simulador                     # Simulador Financiero (app principal)
├── /services                      # Servicios de Consultoría
│
├── /blog                          # Blog Hub (listado con filtros)
│   ├── /nacional                  # Categoría: Noticias México
│   ├── /queretaro                 # Hub Regional
│   │   ├── /mejores-zonas-inversion-2024
│   │   ├── /costo-construccion-queretaro
│   │   └── /plusvalia-el-marques
│   ├── /guadalajara               # Hub Regional
│   ├── /puebla                    # Hub Regional
│   └── /metodologia               # Cómo hacemos análisis
│
├── /inteligencia                  # PSEO Hub (fase 2)
│   ├── /comparador                # {ciudad} vs {ciudad}
│   │   └── /queretaro-vs-guadalajara
│   ├── /costos-construccion       # Por ciudad + tipo
│   │   └── /queretaro/residencial
│   └── /plusvalia                 # Por colonia
│       └── /queretaro/el-marques
│
└── /recursos                      # Guías, glosario, calculadoras
    ├── /glosario-inmobiliario
    └── /calculadora-hipoteca
```

### **Diferencias clave vs WordPress actual:**

| Aspecto | WordPress (actual) | React (propuesto) |
|---------|-------------------|-------------------|
| **URLs** | `/blog/2025/10/10/post` | `/blog/categoria/post` |
| **Archivos** | Indexados (canibalización) | No existen (solo categorías) |
| **Contenido** | HTML duplicado | Components con props únicas |
| **Schema** | Plugin (inconsistente) | JSON-LD en cada página |
| **Imágenes** | WordPress uploads | Optimizadas en CDN (Cloudinary) |
| **Performance** | 3.2s Lighthouse | <1s con SSR + lazy loading |

---

## 📦 ESTRUCTURA DE DATOS (cómo organizar los 483 posts)

### **Modelo de Post:**

```javascript
{
  id: "post-293",
  slug: "mejores-zonas-inversion-queretaro-2024",
  title: "Las 3 Mejores Zonas para Invertir en Querétaro 2024",

  // Categorización
  category: {
    slug: "queretaro",
    name: "Querétaro",
    parent: "regional"
  },

  // SEO
  seo: {
    metaTitle: "Top 3 Zonas Inversión Querétaro 2024 | DatAlpine",
    metaDescription: "Análisis de mercado: El Marqués, Juriquilla y Corregidora...",
    focusKeyword: "invertir querétaro 2024",
    schema: {
      "@type": "Article",
      "about": { "@type": "Place", "name": "Querétaro, México" }
    }
  },

  // Contenido
  excerpt: "El mercado inmobiliario en Querétaro...",
  content: "...", // Markdown o Blocks

  // Metadata única por ciudad (evita duplicados)
  cityData: {
    ciudad: "Querétaro",
    estado: "Querétaro",
    costoM2Promedio: 8500,
    plusvaliaAnual: 6.3,
    poblacion: 2368467,
    pibPer: 45000,
    factoresClave: ["Nearshoring", "Aeropuerto", "Universidades"],
    desarrollosDestacados: ["Zibatá", "El Refugio", "Antea"],
    fuenteDatos: "INEGI 2024 + Base Propia"
  },

  // Media
  featuredImage: {
    url: "https://cdn.datalpine.mx/blog/queretaro-zonas-2024.webp",
    alt: "Mapa de zonas de inversión en Querétaro 2024",
    width: 1200,
    height: 630
  },

  // Autor
  author: {
    name: "Miriam Mendoza",
    slug: "miriam-mendoza",
    bio: "Analista de mercado inmobiliario con 8+ años...",
    avatar: "https://cdn.datalpine.mx/authors/miriam.jpg",
    linkedin: "https://linkedin.com/in/miriammendoza"
  },

  // Fechas
  publishedAt: "2024-04-11T02:09:00Z",
  updatedAt: "2024-11-08T02:24:08Z",

  // Engagement
  status: "published", // draft | published | archived
  featured: true,
  viewCount: 1247 // Solo interno, NO expuesto en HTML
}
```

### **Modelo de Categoría (Hub):**

```javascript
{
  slug: "queretaro",
  name: "Querétaro",
  description: "Análisis del mercado inmobiliario en Querétaro...",

  // Metadata única del hub
  hubData: {
    poblacion: 2368467,
    pibEstatal: 780000000000,
    precioPromedioVivienda: 2850000,
    crecimientoAnual: 22,
    proyectosActivos: 142,
    principalesDesarrollos: ["Zibatá", "El Refugio", "Antea"],
    ventajasCompetitivas: ["Nearshoring", "Hub logístico", "Calidad de vida"]
  },

  // SEO del hub
  seo: {
    metaTitle: "Mercado Inmobiliario Querétaro 2024 | DatAlpine",
    schema: {
      "@type": "CollectionPage",
      "about": { "@type": "Place", "name": "Querétaro, México" }
    }
  },

  // Posts relacionados (populated)
  posts: [/* array de post IDs */],
  postCount: 68,

  // Visualización
  color: "warning", // teseo | tech | success | warning
  icon: "MapPin"
}
```

---

## 🎨 COMPONENTES CLAVE (React)

### **1. BlogHub (Página principal del blog)**

```jsx
// /blog
<BlogHub>
  <SearchBar onFilter={handleFilter} />

  <CategoryTabs>
    <Tab active>Nacional (53)</Tab>
    <Tab>Querétaro (68)</Tab>
    <Tab>Guadalajara (45)</Tab>
    ...
  </CategoryTabs>

  <FeaturedPosts>
    {posts.filter(p => p.featured).map(post => (
      <FeaturedCard
        key={post.id}
        {...post}
        cityData={post.cityData} // ← Datos únicos evitan duplicados
      />
    ))}
  </FeaturedPosts>

  <RecentPosts>
    {posts.map(post => (
      <PostCard key={post.id} {...post} />
    ))}
  </RecentPosts>

  <Pagination />
</BlogHub>
```

### **2. CategoryHub (Hub por ciudad)**

```jsx
// /blog/queretaro
<CategoryHub category="queretaro">
  <HeroSection>
    <h1>Mercado Inmobiliario en Querétaro</h1>
    <CityStatsCards data={categoryData.hubData} />
  </HeroSection>

  <CityInsightsDashboard>
    <PrecioPromedio value={2850000} trend="+6.3%" />
    <ProyectosActivos count={142} />
    <CrecimientoAnual percentage={22} />
  </CityInsightsDashboard>

  <TopicsGrid>
    <TopicCard
      title="Zonas de Inversión"
      posts={posts.filter(p => p.tags.includes('zonas'))}
    />
    <TopicCard
      title="Costo de Construcción"
      posts={posts.filter(p => p.tags.includes('costos'))}
    />
    <TopicCard
      title="Financiamiento"
      posts={posts.filter(p => p.tags.includes('credito'))}
    />
  </TopicsGrid>

  <AllPostsList posts={categoryPosts} />

  {/* CTA al simulador */}
  <CTASection>
    <Button href="/simulador?ciudad=queretaro">
      Simular Crédito en Querétaro
    </Button>
  </CTASection>
</CategoryHub>
```

### **3. BlogPost (Single post con anti-duplicación)**

```jsx
// /blog/queretaro/mejores-zonas-inversion-2024
<BlogPost post={post}>
  <article>
    {/* Schema JSON-LD */}
    <Head>
      <script type="application/ld+json">
        {JSON.stringify(post.seo.schema)}
      </script>
    </Head>

    <header>
      <Breadcrumbs>
        <Link to="/blog">Blog</Link>
        <Link to="/blog/queretaro">Querétaro</Link>
        <span>{post.title}</span>
      </Breadcrumbs>

      <h1>{post.title}</h1>

      <PostMeta>
        <AuthorBio author={post.author} />
        <PublishedDate date={post.publishedAt} />
        <ReadTime minutes={8} />
      </PostMeta>
    </header>

    <FeaturedImage {...post.featuredImage} />

    {/* Contenido con componentes dinámicos */}
    <div className="prose">
      {/* Intro única (NO duplicar entre ciudades) */}
      <p>{post.excerpt}</p>

      {/* Componente reutilizable pero con datos únicos */}
      <CityDataTable cityData={post.cityData} />

      {/* Contenido del post (Markdown parseado) */}
      <MDXContent source={post.content} />

      {/* FAQ (ayuda con featured snippets) */}
      <FAQSection faqs={post.faqs} />

      {/* Fuentes de datos (E-E-A-T) */}
      <DataSources sources={post.cityData.fuenteDatos} />
    </div>

    {/* CTA contextual */}
    <CTAInline>
      <p>¿Quieres analizar tu proyecto en {post.cityData.ciudad}?</p>
      <Button href={`/simulador?ciudad=${post.cityData.ciudad}`}>
        Ir al Simulador
      </Button>
    </CTAInline>

    {/* Posts relacionados (mismo hub) */}
    <RelatedPosts
      posts={relatedPosts}
      category={post.category.slug}
    />
  </article>

  {/* Sidebar */}
  <aside>
    <TableOfContents headings={post.headings} />
    <NewsletterSignup />
    <TopPostsWidget category={post.category.slug} />
  </aside>
</BlogPost>
```

---

## 🚀 PSEO (Programmatic SEO) - Fase Futura

### **¿Qué es PSEO en nuestro contexto?**

Generar **cientos de páginas únicas programáticamente** combinando:
- 12 ciudades
- 5-10 tipologías (residencial, comercial, industrial, etc.)
- 3-5 métricas (costos, plusvalía, absorción, etc.)

**Fórmula:** `12 ciudades × 10 tipologías × 5 métricas = 600 páginas únicas`

### **Estructura PSEO propuesta:**

```
/inteligencia/
├── /comparador/
│   ├── /queretaro-vs-guadalajara          # 12×11 = 132 combinaciones
│   ├── /cdmx-vs-monterrey
│   └── ...
│
├── /costos-construccion/
│   ├── /queretaro/
│   │   ├── /residencial                   # $8,500/m² | +6.3% anual
│   │   ├── /comercial                     # $12,000/m² | +4.2% anual
│   │   └── /industrial                    # $6,800/m² | +8.1% anual
│   └── ...                                # 12 ciudades × 3 tipos = 36 páginas
│
├── /plusvalia/
│   ├── /queretaro/
│   │   ├── /el-marques                    # +22% (3 años)
│   │   ├── /juriquilla                    # +18% (3 años)
│   │   └── /corregidora                   # +15% (3 años)
│   └── ...                                # 12 ciudades × 5 zonas = 60 páginas
│
└── /absorcion/
    ├── /queretaro/residencial             # 87% en 6 meses
    └── ...                                # 12 × 3 = 36 páginas
```

### **Template PSEO (ejemplo: Comparador de ciudades)**

```jsx
// /inteligencia/comparador/queretaro-vs-guadalajara

export async function generateStaticParams() {
  const ciudades = ['queretaro', 'guadalajara', 'puebla', 'cdmx', ...]
  const combinaciones = []

  for (let i = 0; i < ciudades.length; i++) {
    for (let j = i + 1; j < ciudades.length; j++) {
      combinaciones.push({
        ciudad1: ciudades[i],
        ciudad2: ciudades[j]
      })
    }
  }

  return combinaciones // 132 páginas generadas
}

function ComparadorCiudades({ ciudad1, ciudad2 }) {
  const data1 = getCityData(ciudad1) // De tu base de datos
  const data2 = getCityData(ciudad2)

  return (
    <article>
      <h1>
        {capitalize(ciudad1)} vs {capitalize(ciudad2)}:
        ¿Dónde invertir en 2024?
      </h1>

      <ComparisonTable>
        <thead>
          <tr>
            <th>Métrica</th>
            <th>{capitalize(ciudad1)}</th>
            <th>{capitalize(ciudad2)}</th>
            <th>Ganador</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Costo por m²</td>
            <td>${data1.costoM2.toLocaleString()}</td>
            <td>${data2.costoM2.toLocaleString()}</td>
            <td>{data1.costoM2 < data2.costoM2 ? ciudad1 : ciudad2} ✅</td>
          </tr>
          <tr>
            <td>Plusvalía anual</td>
            <td>{data1.plusvaliaAnual}%</td>
            <td>{data2.plusvaliaAnual}%</td>
            <td>{data1.plusvaliaAnual > data2.plusvaliaAnual ? ciudad1 : ciudad2} ✅</td>
          </tr>
          {/* ... más filas */}
        </tbody>
      </ComparisonTable>

      <ComparisonChart data1={data1} data2={data2} />

      <FAQSection>
        <FAQ question={`¿Es mejor invertir en ${ciudad1} o ${ciudad2}?`}>
          Depende de tu objetivo: {ciudad1} tiene {data1.ventajaCompetitiva},
          mientras que {ciudad2} destaca en {data2.ventajaCompetitiva}.
        </FAQ>
      </FAQSection>

      <CTASection>
        <Button href={`/simulador?ciudad=${ciudad1}`}>
          Simular en {capitalize(ciudad1)}
        </Button>
        <Button href={`/simulador?ciudad=${ciudad2}`} variant="secondary">
          Simular en {capitalize(ciudad2)}
        </Button>
      </CTASection>
    </article>
  )
}
```

### **Datos para PSEO (fuentes):**

```javascript
// cityDatabase.js
export const cityData = {
  queretaro: {
    nombre: "Querétaro",
    poblacion: 2368467,
    costoM2: 8500,
    plusvaliaAnual: 6.3,
    absorcionResidencial: 87, // % en 6 meses
    proyectosActivos: 142,
    ventajaCompetitiva: "Nearshoring y conectividad",
    desarrollosTop: ["Zibatá", "El Refugio", "Antea"],
    fuenteDatos: "INEGI 2024, SHF, Base Propia Datalpine"
  },
  guadalajara: {
    nombre: "Guadalajara",
    poblacion: 5268642,
    costoM2: 9200,
    plusvaliaAnual: 5.8,
    absorcionResidencial: 82,
    proyectosActivos: 118,
    ventajaCompetitiva: "Hub tecnológico y cultural",
    desarrollosTop: ["Puerta de Hierro", "Andares", "Punto Sur"],
    fuenteDatos: "INEGI 2024, SHF, Base Propia Datalpine"
  },
  // ... 10 ciudades más
}
```

### **SEO PSEO:**

Cada página generada tiene:
- **Title único:** "Querétaro vs Guadalajara 2024: Comparación de Mercado Inmobiliario"
- **Meta description única:** "Análisis comparativo: Querétaro ($8,500/m², +6.3% anual) vs Guadalajara ($9,200/m², +5.8% anual). Datos actualizados 2024."
- **Schema Place + ComparativeTable**
- **Canonical único** (NO duplicados)
- **Internal links:** Hacia hubs de cada ciudad y posts relacionados

---

## 📈 ROADMAP DE IMPLEMENTACIÓN

### **Fase 1: Migración Blog WordPress → React (Mes 1-2)**

✅ Parser XML → JSON
✅ Modelo de datos + estructura de archivos
✅ Componentes base (BlogHub, CategoryHub, BlogPost)
✅ Rutas semánticas (`/blog/:category/:slug`)
✅ Schema JSON-LD automático
⚠️ **NO hacer:** archivos por fecha, subdominios, contenido duplicado

### **Fase 2: Hubs por Ciudad + Anti-canibalización (Mes 3-4)**

✅ 12 CategoryHubs con datos únicos (cityData)
✅ Componentes con props (evitan duplicación)
✅ CTAs contextuales al simulador
✅ Internal linking estratégico
✅ Sitemap.xml optimizado (solo posts + categorías)

### **Fase 3: PSEO Básico (Mes 5-6)**

✅ Template comparador (132 páginas)
✅ Template costos por ciudad/tipo (36 páginas)
✅ Template plusvalía por zona (60 páginas)
✅ FAQs programáticas (featured snippets)
✅ Canonical + noindex para páginas de bajo valor

### **Fase 4: PSEO Avanzado (Mes 7+)**

✅ Expansión a 600+ páginas
✅ Integración con Alpine Dashboard (embeds)
✅ User-generated content (reviews de desarrollos)
✅ Actualización automática de datos (API INEGI/SHF)

---

## 🎯 QUÉ NOS VA A FALTAR (para hacer PSEO bien)

### **1. Base de Datos Estructurada**

Necesitas **datos propios por ciudad** para diferenciar del XML de WordPress:

```javascript
{
  ciudad: "Querétaro",

  // Datos base (ya los tienes en el XML)
  posts: 68,

  // Datos que FALTAN (para PSEO)
  costos: {
    residencial: { porM2: 8500, fuente: "INEGI 2024" },
    comercial: { porM2: 12000, fuente: "Base Propia" },
    industrial: { porM2: 6800, fuente: "Cámara Construcción" }
  },

  plusvalia: {
    anual: 6.3,
    porZona: {
      "el-marques": 22,
      "juriquilla": 18,
      "corregidora": 15
    }
  },

  absorcion: {
    residencial: 87, // % vendido en 6 meses
    comercial: 72,
    tiempoPromedio: 4.2 // meses
  },

  desarrollos: [
    {
      nombre: "Zibatá",
      tipo: "Mixto",
      precioM2: 15000,
      absorcion: 92,
      plusvaliaHistorica: 28 // % en 3 años
    }
  ]
}
```

**Dónde obtener estos datos:**
- **INEGI:** Población, PIB, demografía
- **SHF:** Precios vivienda, créditos
- **Banxico:** Tasas, inflación
- **Tu base propia:** Desarrollos, absorción (lo que hace único a Datalpine)

### **2. Scraper/API para Actualización Automática**

Para que PSEO no se vuelva manual:

```javascript
// updateCityData.js (cron job mensual)
import { scrapeSHF, scrapeINEGI } from './scrapers'

async function updateAllCities() {
  const ciudades = ['queretaro', 'guadalajara', ...]

  for (const ciudad of ciudades) {
    const newData = {
      precioVivienda: await scrapeSHF(ciudad),
      poblacion: await scrapeINEGI(ciudad),
      // ...
    }

    await updateCityDatabase(ciudad, newData)
    await regeneratePSEOPages(ciudad) // Re-build páginas afectadas
  }
}
```

### **3. CDN para Imágenes**

Las 825 imágenes del XML están en `datalpine.mx/blog/wp-content/uploads/`:

**Estrategia:**
1. **Migración inicial:** Descargar todas las imágenes referenciadas en el XML
2. **Optimización:** Convertir a WebP + múltiples tamaños
3. **CDN:** Subir a Cloudinary/ImageKit con transformaciones on-the-fly
4. **React:** Componente `<OptimizedImage />` con lazy loading

```jsx
<OptimizedImage
  src="queretaro-zonas-2024"
  sizes="(max-width: 768px) 100vw, 1200px"
  alt="Mapa de zonas de inversión en Querétaro 2024"
/>
```

### **4. Sistema de Búsqueda (opcional pero poderoso)**

Con 483+ posts, necesitas búsqueda interna:

**Opción A:** Algolia (fácil, $$$)
**Opción B:** Fuse.js (client-side, gratis)
**Opción C:** Lunr.js (index pre-generado, rápido)

```jsx
<SearchBar
  onSearch={(query) => {
    const results = searchIndex.search(query)
    setFilteredPosts(results)
  }}
/>
```

---

## 🏁 DECISIÓN FINAL: Qué Estructura Recomiendo

### **AHORA (Fase 1-2):**

```
src/
├── pages/
│   ├── HomePage.jsx              # Ya existe
│   ├── blog/
│   │   ├── index.jsx             # /blog (hub principal)
│   │   ├── [category]/
│   │   │   ├── index.jsx         # /blog/queretaro (hub ciudad)
│   │   │   └── [slug].jsx        # /blog/queretaro/mejores-zonas...
│   │   └── metodologia.jsx       # /blog/metodologia
│
├── data/
│   ├── blogPosts.json            # 483 posts parseados del XML
│   ├── cityData.json             # Datos únicos por ciudad (NEW)
│   └── categories.json           # 15 categorías
│
├── components/
│   ├── blog/
│   │   ├── BlogHub.jsx
│   │   ├── CategoryHub.jsx
│   │   ├── BlogPost.jsx
│   │   ├── PostCard.jsx
│   │   ├── FeaturedCard.jsx
│   │   ├── AuthorBio.jsx
│   │   ├── CityDataTable.jsx    # Anti-duplicación
│   │   ├── CityInsightsDashboard.jsx
│   │   └── RelatedPosts.jsx
│
└── utils/
    ├── parseWordPressXML.js      # XML → JSON
    ├── generateSchema.js         # JSON-LD automático
    └── seoHelpers.js             # Meta tags, canonical
```

### **DESPUÉS (Fase 3-4 - PSEO):**

```
src/
├── pages/
│   ├── inteligencia/             # PSEO hub
│   │   ├── index.jsx             # Landing de /inteligencia
│   │   ├── comparador/
│   │   │   └── [ciudad1]-vs-[ciudad2].jsx  # 132 páginas
│   │   ├── costos-construccion/
│   │   │   └── [ciudad]/[tipo].jsx         # 36 páginas
│   │   └── plusvalia/
│   │       └── [ciudad]/[zona].jsx         # 60 páginas
│
├── data/
│   ├── cityData.json             # Expandido con todos los datos para PSEO
│   └── zonaData.json             # Datos granulares por colonia/zona
│
└── scripts/
    ├── generatePSEOPages.js      # Build-time generation
    └── updateCityData.js         # Cron job mensual
```

---

## ✅ RESPUESTA DIRECTA A TUS PREGUNTAS

### **1. ¿Cómo vamos a evitar los errores del blog actual?**

| Error WordPress | Cómo lo evitamos en React |
|----------------|---------------------------|
| **406/403** | SSR con headers correctos + sitemap estático |
| **Canibalización** | NO crear rutas `/blog/2025/10/10/`, solo semánticas |
| **Duplicados** | Components con props únicas (`cityData`) |
| **Subdominios** | Un solo blog: `datalpine.mx/blog` |
| **E-E-A-T débil** | Schema JSON-LD + AuthorBio + DataSources components |

### **2. ¿Qué nos va a faltar?**

✅ **Base de datos estructurada** (cityData por ciudad)
✅ **Scraper/API** para actualizar datos automáticamente
✅ **CDN** para las 825 imágenes del XML
✅ **Sistema de búsqueda** (Fuse.js o Algolia)

### **3. ¿Cómo vamos a usar el blog?**

**Arquitectura Hub-Cluster:**
- **12 Hubs por ciudad** (`/blog/queretaro`) con datos únicos
- **483 posts** como "clusters" que enlazan hacia arriba (hub) y lateralmente (posts hermanos)
- **CTAs contextuales** de cada post al simulador (`/simulador?ciudad=queretaro`)

**Flujo usuario:**
```
Google: "invertir querétaro 2024"
  ↓
Post: "/blog/queretaro/mejores-zonas-inversion-2024"
  ↓
CTA: "Simular Crédito en Querétaro"
  ↓
Simulador: "/simulador?ciudad=queretaro" (pre-filled)
  ↓
Lead/conversión
```

### **4. ¿Cómo usar esto para PSEO después?**

**Template-based generation:**
- **Comparadores:** `{ciudad1} vs {ciudad2}` → 132 páginas únicas
- **Costos:** `{ciudad}/{tipo}` → 36 páginas
- **Plusvalía:** `{ciudad}/{zona}` → 60 páginas

**Datos únicos por página** (no duplicados):
- Extraídos de `cityData.json` + cálculos dinámicos
- Schema JSON-LD con `Place` + métricas específicas
- FAQs programáticas para featured snippets

---

## 🎯 TL;DR - Plan de Acción

**Fase 1 (2 semanas):** Parsear XML → JSON + componentes blog básicos
**Fase 2 (2 semanas):** 12 hubs ciudad + anti-duplicación con `cityData`
**Fase 3 (1 mes):** PSEO básico (comparadores + costos)
**Fase 4 (ongoing):** Expansión PSEO + automatización datos

**Lo que necesitas decidir YA:**
1. ¿Mantenemos los 483 posts o filtramos solo los publicados (~400)?
2. ¿Descargar las 825 imágenes del XML a CDN propio o hotlink temporalmente?
3. ¿Migrar AHORA o después del lanzamiento de la app principal?

¿Empezamos con el parser XML → JSON y la estructura base de componentes?
