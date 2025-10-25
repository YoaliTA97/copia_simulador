# Configuración de Builds Separados

## 🎯 Estrategia: 1 Código Base → 3 Builds Independientes

---

## 📦 Configuración de Vite

### 1. Crear `vite.config.modes.js`

```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig(({ mode }) => {
  // Configuración base compartida
  const baseConfig = {
    plugins: [react()],
    resolve: {
      alias: {
        '@shared': path.resolve(__dirname, './src/shared'),
        '@simulador': path.resolve(__dirname, './src/apps/simulador'),
        '@datalpine': path.resolve(__dirname, './src/apps/datalpine'),
        '@teseo': path.resolve(__dirname, './src/apps/teseo'),
      }
    }
  }

  // Configuración específica por modo
  if (mode === 'simulador') {
    return {
      ...baseConfig,
      build: {
        outDir: 'dist/simulador',
        rollupOptions: {
          input: {
            main: path.resolve(__dirname, 'index.simulador.html')
          }
        }
      }
    }
  }

  if (mode === 'datalpine') {
    return {
      ...baseConfig,
      build: {
        outDir: 'dist/datalpine',
        rollupOptions: {
          input: {
            main: path.resolve(__dirname, 'index.datalpine.html')
          }
        }
      }
    }
  }

  if (mode === 'teseo') {
    return {
      ...baseConfig,
      build: {
        outDir: 'dist/teseo',
        rollupOptions: {
          input: {
            main: path.resolve(__dirname, 'index.teseo.html')
          }
        }
      }
    }
  }

  // Default: desarrollo (todo junto)
  return baseConfig
})
```

---

## 📄 Crear 3 archivos index.html

### `index.simulador.html`
```html
<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />

    <!-- SEO Simulador -->
    <title>Simulador Crédito Inmobiliario | DatAlpine</title>
    <meta name="description" content="Simulador financiero inmobiliario profesional. Reduce tu análisis de 4 semanas a 15 minutos. IRR, NPV, DTI, análisis de riesgo." />
    <meta name="keywords" content="simulador crédito inmobiliario, análisis financiero, desarrollo inmobiliario, México" />

    <!-- Open Graph -->
    <meta property="og:title" content="Simulador Crédito Inmobiliario | DatAlpine" />
    <meta property="og:description" content="Plataforma SaaS de simulación financiera inmobiliaria" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="https://simulador.datalpine.mx" />

    <!-- Schema.org -->
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      "name": "DatAlpine Simulador",
      "applicationCategory": "FinanceApplication",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "MXN"
      }
    }
    </script>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

### `index.datalpine.html`
```html
<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />

    <!-- SEO DatAlpine -->
    <title>DatAlpine | Inteligencia Inmobiliaria con Datos</title>
    <meta name="description" content="Plataforma de análisis de mercado inmobiliario. Blog con 474 artículos sobre 12 ciudades de México. Servicios de consultoría especializados." />
    <meta name="keywords" content="análisis mercado inmobiliario, consultoría inmobiliaria, desarrollo inmobiliario México, inteligencia de datos" />

    <!-- Open Graph -->
    <meta property="og:title" content="DatAlpine | Inteligencia Inmobiliaria" />
    <meta property="og:description" content="Blog y servicios de análisis inmobiliario para México" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="https://datalpine.mx" />

    <!-- Schema.org -->
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "DatAlpine",
      "url": "https://datalpine.mx",
      "logo": "https://datalpine.mx/logo-datalpine.png",
      "sameAs": [
        "https://www.linkedin.com/company/datalpine/",
        "https://www.facebook.com/p/DatAlpine-61552173002247/"
      ]
    }
    </script>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

### `index.teseo.html`
```html
<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />

    <!-- SEO Teseo -->
    <title>Teseo Data Lab | Inteligencia de Datos para Decisiones Estratégicas</title>
    <meta name="description" content="18+ años de experiencia en inteligencia de datos. 3M+ puntos de datos, 50+ bases. Análisis econométricos, proyecciones de mercado, estudios de viabilidad." />
    <meta name="keywords" content="inteligencia de datos, análisis econométrico, consultoría datos, Teseo Data Lab, México" />

    <!-- Open Graph -->
    <meta property="og:title" content="Teseo Data Lab | Deja que otros tengan opiniones, tú ten data" />
    <meta property="og:description" content="Inteligencia de datos para decisiones estratégicas" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="https://teseodata.com" />

    <!-- Schema.org -->
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "Corporation",
      "name": "Teseo Data Lab S.A.S. de C.V.",
      "url": "https://teseodata.com",
      "description": "Inteligencia de datos y análisis econométrico",
      "foundingDate": "2007",
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+52-771-364-9201",
        "contactType": "customer service",
        "email": "contacto@teseodata.com"
      }
    }
    </script>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

---

## 📝 Actualizar package.json

```json
{
  "scripts": {
    "dev": "vite",
    "dev:simulador": "vite --mode simulador",
    "dev:datalpine": "vite --mode datalpine",
    "dev:teseo": "vite --mode teseo",

    "build": "vite build",
    "build:simulador": "vite build --mode simulador",
    "build:datalpine": "vite build --mode datalpine",
    "build:teseo": "vite build --mode teseo",
    "build:all": "npm run build:simulador && npm run build:datalpine && npm run build:teseo",

    "preview": "vite preview",
    "preview:simulador": "vite preview --mode simulador --outDir dist/simulador",
    "preview:datalpine": "vite preview --mode datalpine --outDir dist/datalpine",
    "preview:teseo": "vite preview --mode teseo --outDir dist/teseo"
  }
}
```

---

## 🔥 Firebase Hosting Configuration

### `firebase.json`
```json
{
  "hosting": [
    {
      "site": "simulador-datalpine",
      "public": "dist/simulador",
      "ignore": [
        "firebase.json",
        "**/.*",
        "**/node_modules/**"
      ],
      "rewrites": [
        {
          "source": "**",
          "destination": "/index.html"
        }
      ],
      "headers": [
        {
          "source": "**/*.@(js|css|png|jpg|webp|svg|woff2)",
          "headers": [
            {
              "key": "Cache-Control",
              "value": "max-age=31536000, immutable"
            }
          ]
        }
      ]
    },
    {
      "site": "datalpine-web",
      "public": "dist/datalpine",
      "ignore": [
        "firebase.json",
        "**/.*",
        "**/node_modules/**"
      ],
      "rewrites": [
        {
          "source": "**",
          "destination": "/index.html"
        }
      ],
      "headers": [
        {
          "source": "**/*.@(js|css|png|jpg|webp|svg|woff2)",
          "headers": [
            {
              "key": "Cache-Control",
              "value": "max-age=31536000, immutable"
            }
          ]
        }
      ]
    },
    {
      "site": "teseo-data-lab",
      "public": "dist/teseo",
      "ignore": [
        "firebase.json",
        "**/.*",
        "**/node_modules/**"
      ],
      "rewrites": [
        {
          "source": "**",
          "destination": "/index.html"
        }
      ],
      "headers": [
        {
          "source": "**/*.@(js|css|png|jpg|webp|svg|woff2)",
          "headers": [
            {
              "key": "Cache-Control",
              "value": "max-age=31536000, immutable"
            }
          ]
        }
      ]
    }
  ]
}
```

---

## 🌐 Configurar Dominios en Firebase

### 1. Crear los 3 sites en Firebase Console
```bash
firebase hosting:sites:create simulador-datalpine
firebase hosting:sites:create datalpine-web
firebase hosting:sites:create teseo-data-lab
```

### 2. Configurar dominios personalizados
- `simulador.datalpine.mx` → simulador-datalpine
- `datalpine.mx` → datalpine-web
- `teseodata.com` → teseo-data-lab

### 3. Deploy separado
```bash
# Deploy uno por uno
firebase deploy --only hosting:simulador-datalpine
firebase deploy --only hosting:datalpine-web
firebase deploy --only hosting:teseo-data-lab

# O todos a la vez
firebase deploy --only hosting
```

---

## 🎨 Optimizaciones SEO Adicionales

### Generar Sitemaps por App

#### `public/sitemap.simulador.xml`
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://simulador.datalpine.mx/</loc>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://simulador.datalpine.mx/login</loc>
    <priority>0.8</priority>
  </url>
</urlset>
```

#### `public/sitemap.datalpine.xml`
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://datalpine.mx/</loc>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://datalpine.mx/blog</loc>
    <priority>0.9</priority>
  </url>
  <!-- 474 posts del blog -->
  <!-- Auto-generar con script -->
</urlset>
```

#### `public/sitemap.teseo.xml`
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://teseodata.com/</loc>
    <priority>1.0</priority>
  </url>
</urlset>
```

---

## 📊 Testing de Builds

### 1. Build local de cada app
```bash
npm run build:simulador
npm run build:datalpine
npm run build:teseo
```

### 2. Preview local
```bash
# Abrir cada build en diferentes puertos
npm run preview:simulador  # Port 4173
npm run preview:datalpine  # Port 4174
npm run preview:teseo      # Port 4175
```

### 3. Verificar tamaños
```bash
ls -lh dist/simulador
ls -lh dist/datalpine
ls -lh dist/teseo
```

---

## ✅ Checklist Pre-Deploy

- [ ] Crear `vite.config.modes.js` con 3 modos
- [ ] Crear 3 archivos `index.{app}.html` con SEO optimizado
- [ ] Actualizar `package.json` con scripts de build
- [ ] Crear `firebase.json` con 3 hosting sites
- [ ] Generar sitemaps por app
- [ ] Probar build local de cada app
- [ ] Probar preview de cada app
- [ ] Verificar que NO se rompe el dev actual
- [ ] Configurar dominios en Firebase Console
- [ ] Deploy de prueba a Firebase
- [ ] Verificar que cada dominio funciona correctamente

---

**Próximo Paso:** Implementar esta configuración cuando estés listo para deploy multi-sitio.
