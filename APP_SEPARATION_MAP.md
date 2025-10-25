# Mapa de Separación de Apps

Este documento mapea todos los archivos del proyecto actual a las 3 apps independientes.

---

## 🏠 App 1: SIMULADOR (simulador.datalpine.mx)

### Descripción
SaaS de simulación financiera inmobiliaria con dashboard CAYCO-style.

### Archivos Específicos

#### Páginas
- `src/components/pages/DatapineLanding.jsx` - Landing del simulador
- `src/components/pages/MainDashboard.jsx` - Dashboard principal
- `src/components/auth/LoginScreen.jsx` - Autenticación

#### Componentes Core
- `src/components/simulaciones/SimulacionesDashboard.jsx`
- `src/components/simulaciones/CreditWizard.jsx`
- `src/components/simulaciones/MapaLotes.jsx`
- `src/components/simulaciones/FormularioLote.jsx`
- `src/components/simulaciones/AnalisisFinanciero.jsx`
- `src/components/simulaciones/ResultadosSimulacion.jsx`

#### Solicitudes de Crédito
- `src/components/solicitudes/SolicitudesCredito.jsx`
- `src/components/solicitudes/FormularioSolicitud.jsx`
- `src/components/solicitudes/TarjetaSolicitud.jsx`

#### Stores (Zustand)
- `src/store/useSimulacionStore.js`
- `src/store/useSolicitudStore.js`
- `src/store/useAuthStore.js` (si existe)

#### Assets Específicos
- `public/screenshots/` - Capturas del simulador
- `public/logo-datalpine.png` (compartido con App 2)

#### Rutas en App.jsx
```javascript
- 'simulador' (landing)
- 'login'
- 'dashboard'
- 'simulator' (wizard)
- 'history'
- 'solicitudes'
```

---

## 📰 App 2: DATALPINE WEB (datalpine.mx)

### Descripción
Landing corporativa de DatAlpine + Blog de 474 posts con SEO Hub-Cluster + Servicios de consultoría.

### Archivos Específicos

#### Páginas Principales
- `src/components/pages/HomePage.jsx` - Landing principal DatAlpine
- `src/components/pages/DatapineServices.jsx` - Servicios de consultoría
- `src/components/pages/ContractCheckout.jsx` - Checkout de contratos
- `src/components/pages/ManualUsuario.jsx` - Manual

#### Blog (474 posts)
- `src/pages/blog/BlogHub.jsx` - Hub principal del blog
- `src/pages/blog/CategoryHub.jsx` - Hub por ciudad (12)
- `src/pages/blog/BlogPost.jsx` - Post individual
- `src/components/blog/PostCard.jsx` - Tarjeta de post

#### Datos del Blog
- `public/data/blogPosts.json` - 474 posts (2.4MB)
- `public/data/categories.json` - 16 categorías
- `public/data/cityData.json` - Datos de 12 ciudades
- `scripts/parseWordPressBlog.js` - Parser de WordPress

#### Guías de Servicios (7)
- `src/components/pages/ServicioGuideTemplate.jsx` - Template
- `src/components/pages/AnalisisMercadoGuide.jsx`
- `src/components/pages/OptimizacionMixGuide.jsx`
- `src/components/pages/DesarrolloProductoGuide.jsx`
- `src/components/pages/PreciosDinamicosGuide.jsx`
- `src/components/pages/VocacionSueloGuide.jsx`
- `src/components/pages/SimuladorFinancieroGuide.jsx`
- `src/components/pages/AlpineDashboardGuide.jsx`

#### Utilidades
- `src/utils/generateSchema.jsx` - Schema JSON-LD para SEO

#### Assets Específicos
- `public/logo-datalpine.png` (compartido con App 1)
- Imágenes del blog (hotlinked desde WordPress)

#### Rutas en App.jsx
```javascript
- 'home' (landing DatAlpine)
- 'services'
- 'contract-checkout'
- 'manual-usuario'
- 'blog' (hub principal)
- 'blog-{ciudad}' (12 hubs de ciudad)
- 'blog-{ciudad}-{post-slug}' (474 posts)
- 'analisis-mercado-guide'
- 'optimizacion-mix-guide'
- 'desarrollo-producto-guide'
- 'precios-dinamicos-guide'
- 'vocacion-suelo-guide'
- 'simulador-financiero-guide'
- 'alpine-dashboard-guide'
```

---

## 🔬 App 3: TESEO WEB (teseodata.com)

### Descripción
Landing corporativa de Teseo Data Lab con servicios de inteligencia de datos.

### Archivos Específicos

#### Páginas
- `src/pages/TeseoLanding.jsx` - Landing completa de Teseo
  - Hero con 4 métricas (18+ años, 3M+ datos, 50+ bases, 100+ proyectos)
  - 6 servicios de inteligencia de datos
  - 3 casos de éxito
  - Metodología de 4 pasos
  - Fuentes de datos (8)
  - División DatAlpine destacada
  - CTAs de contacto

#### Archivos de Referencia (No se copian al build)
- `teseodataarchivos/Analisis mercado acero.txt`
- `teseodataarchivos/Analsisi INustrial del Mercado de concreto.txt`
- `teseodataarchivos/analisis de expansion para concreto.txt`
- `teseodataarchivos/analisis inversion paddle.txt`
- `teseodataarchivos/servicios.txt`

#### Assets Específicos
- Logo Teseo (si existe, sino compartir con DatAlpine)

#### Rutas en App.jsx
```javascript
- 'teseo' (landing principal)
```

#### Blog Futuro (Opcional)
- Podría tener su propio blog corporativo
- Casos de estudio
- Whitepapers de metodología

---

## 🔄 COMPONENTES COMPARTIDOS (Las 3 Apps)

### Layout
- `src/components/layout/Navbar.jsx`
- `src/components/layout/Footer.jsx`

### Páginas Legales
- `src/components/pages/TerminosCondiciones.jsx`
- `src/components/pages/AvisoPrivacidad.jsx`
- `src/components/pages/PoliticasUso.jsx`

### Estilos
- `src/App.css` - Estilos globales + glassmorphism
- `tailwind.config.js` - Configuración Tailwind (colores OKLCH)

### Config
- `vite.config.js` (se adaptará por app)
- `package.json` (dependencias compartidas)

---

## 📊 Tamaño Estimado por App (Build)

| App | Tamaño Estimado | Componentes | Rutas |
|-----|-----------------|-------------|-------|
| **Simulador** | ~2.5 MB | 15-20 | 6 |
| **DatAlpine Web** | ~8 MB* | 20-25 | 490+ |
| **Teseo Web** | ~500 KB | 5 | 1 |

*Incluye 474 posts en JSON (2.4MB)

---

## 🎯 Estrategia de Navegación Entre Apps

### Links Externos (entre dominios)
```javascript
// En Simulador
<a href="https://datalpine.mx">Ver Blog</a>
<a href="https://teseodata.com">Sobre Teseo Data Lab</a>

// En DatAlpine Web
<a href="https://simulador.datalpine.mx">Ir al Simulador</a>
<a href="https://teseodata.com">Sobre Teseo Data Lab</a>

// En Teseo Web
<a href="https://datalpine.mx">Ver DatAlpine</a>
<a href="https://simulador.datalpine.mx">Ver Simulador</a>
```

### Navbar Adaptativo
```javascript
// Detectar en qué app estamos
const isSimulador = window.location.hostname.includes('simulador')
const isDatalpine = window.location.hostname.includes('datalpine') && !isSimulador
const isTeseo = window.location.hostname.includes('teseo')

// Mostrar links relevantes
if (isSimulador) {
  // Links a Dashboard, Simulaciones, etc.
} else if (isDatalpine) {
  // Links a Blog, Servicios, etc.
} else if (isTeseo) {
  // Links corporativos
}
```

---

## 🚀 Plan de Deploy

### Fase 1: Build Único (Actual)
```bash
npm run build
# Output: dist/ (todo junto)
```

### Fase 2: Builds Separados (Próximo)
```bash
npm run build:simulador  # → dist/simulador/
npm run build:datalpine  # → dist/datalpine/
npm run build:teseo      # → dist/teseo/
```

### Fase 3: Deploy Multi-Site
```bash
firebase deploy --only hosting:simulador
firebase deploy --only hosting:datalpine
firebase deploy --only hosting:teseo
```

---

## 📝 Notas de Migración

### ¿Qué NO se mueve?
- `.git/` - Un solo repo para todo
- `node_modules/` - Compartidos
- Documentación MD - Se mantiene en root

### ¿Qué se duplica?
- `package.json` - Cada app tendrá el suyo (con sus dependencias específicas)
- `vite.config.js` - Configuración específica por app
- `index.html` - Meta tags únicos por app

### ¿Qué se comparte?
- Componentes de layout (Navbar, Footer)
- Páginas legales (Términos, Aviso, Políticas)
- Estilos base (Tailwind, glassmorphism)
- Assets comunes (logos)

---

**Última Actualización:** 15 de Octubre, 2025
**Próximo Paso:** Reorganizar carpetas dentro de simulador-credito
