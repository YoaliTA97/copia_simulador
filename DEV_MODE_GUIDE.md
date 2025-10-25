# 🚀 Guía de Desarrollo Multi-Site

**Fecha:** 15 de Octubre, 2025
**Configuración Completada:** ✅ Puertos únicos configurados

---

## 📌 **Acceder a las 3 Apps en Desarrollo Simultáneamente**

Ahora puedes correr las 3 aplicaciones al mismo tiempo en diferentes puertos:

### **Opción 1: Correr las 3 Apps Juntas** (Recomendado)

Abre **3 terminales separadas** y ejecuta en cada una:

#### Terminal 1 - Simulador Financiero
```bash
npm run dev:simulador
```
- **Puerto:** http://localhost:5173
- **Entry Point:** index.simulador.html
- **App:** Simulador de créditos con dashboard CAYCO-style

#### Terminal 2 - DatAlpine Web
```bash
npm run dev:datalpine
```
- **Puerto:** http://localhost:5174
- **Entry Point:** index.datalpine.html
- **App:** Landing corporativa + Blog (474 posts) + Servicios

#### Terminal 3 - Teseo Data Lab
```bash
npm run dev:teseo
```
- **Puerto:** http://localhost:5175
- **Entry Point:** index.teseo.html
- **App:** Landing corporativa de inteligencia de negocios

---

### **Opción 2: Correr Solo Una App**

Si solo quieres trabajar en una app a la vez, ejecuta:

```bash
# Solo Simulador (puerto 5173)
npm run dev:simulador

# Solo DatAlpine (puerto 5174)
npm run dev:datalpine

# Solo Teseo (puerto 5175)
npm run dev:teseo
```

Cada comando abrirá automáticamente el navegador en su puerto correspondiente.

---

## 🔧 **Configuración de Puertos**

Archivo: `vite.config.modes.js`

| App | Modo | Puerto | HTML Entry | URL de Desarrollo |
|-----|------|--------|------------|-------------------|
| **Simulador** | `--mode simulador` | 5173 | `index.simulador.html` | http://localhost:5173 |
| **DatAlpine** | `--mode datalpine` | 5174 | `index.datalpine.html` | http://localhost:5174 |
| **Teseo** | `--mode teseo` | 5175 | `index.teseo.html` | http://localhost:5175 |

---

## 🎯 **Workflow Típico de Desarrollo**

### **Escenario A: Trabajando en Simulador**
```bash
# Terminal 1
npm run dev:simulador

# Edita archivos en:
# - src/apps/simulador/*
# - src/shared/* (componentes compartidos)
# - index.simulador.html

# Hot reload automático en http://localhost:5173
```

### **Escenario B: Trabajando en DatAlpine Blog**
```bash
# Terminal 1
npm run dev:datalpine

# Edita archivos en:
# - src/apps/datalpine/*
# - src/data/blogPosts.json (474 posts)
# - index.datalpine.html

# Hot reload automático en http://localhost:5174
```

### **Escenario C: Trabajando en Teseo Landing** (Tu Próximo Focus)
```bash
# Terminal 1
npm run dev:teseo

# Edita archivos en:
# - src/apps/teseo/*
# - src/shared/* (componentes compartidos)
# - index.teseo.html

# Hot reload automático en http://localhost:5175
```

### **Escenario D: Testing Cross-App Changes**
Si estás editando componentes compartidos en `src/shared/` que afectan a las 3 apps:

```bash
# Terminal 1
npm run dev:simulador

# Terminal 2
npm run dev:datalpine

# Terminal 3
npm run dev:teseo
```

Ahora puedes ver los cambios en las 3 apps simultáneamente:
- http://localhost:5173 (Simulador)
- http://localhost:5174 (DatAlpine)
- http://localhost:5175 (Teseo)

---

## 🏗️ **Build para Producción**

Cuando termines de desarrollar, construye las apps para deploy:

```bash
# Build de las 3 apps
npm run build:all

# O build individual:
npm run build:simulador  # → dist/simulador/
npm run build:datalpine  # → dist/datalpine/
npm run build:teseo      # → dist/teseo/
```

---

## 🐛 **Troubleshooting**

### **Error: "Port 5173 already in use"**
Otro proceso está usando ese puerto. Soluciones:

1. **Opción A:** Cierra la aplicación que usa ese puerto
2. **Opción B:** Cambia el puerto en `vite.config.modes.js`

```bash
# Ver qué proceso usa el puerto 5173 (Windows)
netstat -ano | findstr :5173

# Matar el proceso (reemplaza PID con el número que aparece)
taskkill /PID <PID> /F
```

### **Error: "Cannot find module '@shared/...'"**
Los alias de paths están configurados. Verifica que:
- Estás corriendo desde la raíz del proyecto
- El archivo existe en `src/shared/`

### **El navegador no abre automáticamente**
Abre manualmente:
- http://localhost:5173 (Simulador)
- http://localhost:5174 (DatAlpine)
- http://localhost:5175 (Teseo)

---

## 📊 **Resumen de Scripts npm**

```json
"scripts": {
  // DESARROLLO (Hot Reload)
  "dev:simulador": "vite --mode simulador",    // → localhost:5173
  "dev:datalpine": "vite --mode datalpine",    // → localhost:5174
  "dev:teseo": "vite --mode teseo",            // → localhost:5175

  // BUILD (Producción)
  "build:simulador": "vite build --mode simulador",  // → dist/simulador/
  "build:datalpine": "vite build --mode datalpine",  // → dist/datalpine/
  "build:teseo": "vite build --mode teseo",          // → dist/teseo/
  "build:all": "npm run build:simulador && npm run build:datalpine && npm run build:teseo",

  // PREVIEW (Build Local)
  "preview:simulador": "vite preview --outDir dist/simulador --port 4173",
  "preview:datalpine": "vite preview --outDir dist/datalpine --port 4174",
  "preview:teseo": "vite preview --outDir dist/teseo --port 4175"
}
```

---

## ✅ **Siguiente Paso: Mejoras a Teseo Data Lab**

Según tu última instrucción, el siguiente focus es mejorar la página de Teseo Data Lab.

Para trabajar en ella:

```bash
# Terminal 1
npm run dev:teseo

# Abre en navegador:
# http://localhost:5175
```

Archivos a editar:
- `src/pages/TeseoLanding.jsx` - Componente principal de Teseo
- `index.teseo.html` - HTML entry point con SEO
- `src/App.jsx` - Lógica de routing (ya configurado para detectar modo 'teseo')

---

## 🔧 **Cambios Técnicos Recientes**

### **1. Scripts de package.json actualizados**
```json
"dev:simulador": "vite index.simulador.html --mode simulador --config vite.config.modes.js"
"dev:datalpine": "vite index.datalpine.html --mode datalpine --config vite.config.modes.js"
"dev:teseo": "vite index.teseo.html --mode teseo --config vite.config.modes.js"
```
Ahora cada modo usa su propio HTML de entrada.

### **2. App.jsx detecta el modo automáticamente**
```javascript
const appMode = import.meta.env.VITE_APP_MODE || 'development'

const getInitialView = () => {
  if (appMode === 'simulador') return 'simulador'
  if (appMode === 'datalpine') return 'home'
  if (appMode === 'teseo') return 'teseo'
  return 'home'
}
```

Cada app ahora inicia en su vista correspondiente:
- **Simulador** (5173) → Inicia en landing del simulador
- **DatAlpine** (5174) → Inicia en home/landing corporativa
- **Teseo** (5175) → Inicia en landing de Teseo Data Lab

---

**Estado Actual:**
- ✅ Configuración multi-site completa
- ✅ 3 puertos únicos configurados (5173, 5174, 5175)
- ✅ Cada app inicia en su vista correcta automáticamente
- ✅ Build system funcionando
- ✅ Firebase Hosting configurado
- 🎯 **Siguiente:** Mejoras a Teseo Data Lab landing page
