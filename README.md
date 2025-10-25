# 💰 Simulador Financiero Inmobiliario

**Versión 6.0 - Proyecto Simplificado y Optimizado**

Plataforma de simulación financiera inmobiliaria para desarrolladores en México. Sistema completo de análisis de créditos, gestión de simulaciones estilo CAYCO, y dashboard financiero avanzado.

**Desarrollado por Teseo Data Lab**

---

## 🎯 Descripción del Proyecto

**Simulador Financiero Inmobiliario** es una aplicación web SPA (Single Page Application) enfocada **exclusivamente en la simulación de créditos inmobiliarios** con:

- ✅ Simulador de créditos con modelo de riesgo de 8 factores
- ✅ Dashboard financiero con 20+ componentes de análisis
- ✅ Sistema de gestión de simulaciones tipo CAYCO
- ✅ Análisis competitivo de mercado inmobiliario
- ✅ Manual de usuario completo
- ✅ Sistema de contratación integrado

---

## 🚀 Estado Actual del Proyecto

### **✅ Lo que ESTÁ incluido:**

1. **Landing del Simulador Financiero** (`DatapineLanding.jsx`)
   - Hero con CTAs principales
   - Social Proof con métricas
   - Product Showcase (8 features)
   - How It Works (wizard de 3 pasos)
   - Casos de Éxito
   - Tutorial paso a paso con screenshots
   - Calculadora ROI interactiva
   - Pricing transparente
   - FAQ Section
   - Final CTA

2. **Sistema de Simulación de Créditos**
   - Mapa interactivo de 20 lotes (5 disponibles, 8 vendidos)
   - Wizard de 3 pasos: Terreno/Crédito → Perfil → Resultados
   - Modelo de riesgo con 8 factores de evaluación
   - 5 niveles de riesgo (Mínimo a Crítico)

3. **Dashboard Financiero Avanzado** (20+ componentes)
   - Investment Scorecard (score 0-100)
   - Affordability Index (DTI analysis)
   - Risk Heat Map
   - IRR & NPV Calculator (Newton-Raphson)
   - Cash Flow Waterfall
   - Equity Build-Up Chart
   - Risk Breakdown Pie Chart
   - Risk Evaluation Radar Chart
   - Financial Breakdown Bar Chart
   - ROI & Plusvalía Line Chart
   - Principal vs Interest Chart
   - Amortization Table
   - Scenario Comparator
   - **Análisis Competitivo** (Rancho Nuevo vs 6 competidores)
   - AI Recommendations

4. **Sistema de Gestión CAYCO-Style**
   - Folios automáticos: `SIM-YYYY-NNNNNN`
   - Workflow 5 estados: Borrador → Enviada → Aprobada/Rechazada → Expirada
   - Filtros avanzados por status, fecha, búsqueda
   - KPIs en tiempo real
   - Persistencia completa del dashboard en cada simulación

5. **Sistema de Autenticación**
   - Login básico (usuario/contraseña)
   - Preparado para OAuth Google

6. **Páginas de Soporte**
   - Manual de Usuario (8 secciones completas)
   - Contract Checkout (sistema de contratación)
   - Términos y Condiciones
   - Aviso de Privacidad
   - Políticas de Uso

### **❌ Lo que fue ELIMINADO (código comentado, no borrado):**

- ❌ HomePage genérica ("#1 en Data Science Inmobiliario")
- ❌ Blog completo (474 posts + categorías)
- ❌ Landing de Teseo Data Lab
- ❌ Servicios de Consultoría (DatapineServices)
- ❌ Todas las Guías de Servicios (12 guías: 7 Datalpine + 5 Teseo)

**Nota:** Los archivos físicos NO fueron eliminados, solo están comentados en `App.jsx` y `Footer.jsx`. Pueden reactivarse descomentando las líneas correspondientes.

---

## 📊 Tecnologías Utilizadas

### **Frontend**
- **React 19.1** - Framework principal con Hooks
- **Vite 6.3** - Build tool ultrarrápido
- **Tailwind CSS v4** - Framework CSS con OKLCH colors
- **Framer Motion 12.15** - Animaciones fluidas 60fps
- **Lucide React** - Iconos modernos (500+ íconos)

### **Librerías Especializadas**
- **Recharts 2.15** - Gráficas interactivas (pie, radar, bar, line, waterfall)
- **Zustand 5.0** - State management con localStorage
- **React Router DOM 7.6** - Navegación SPA
- **date-fns 4.1** - Manejo de fechas

### **UI Components**
- **shadcn/ui** - 50+ componentes base (Radix UI)
- **Componentes propios** - 20+ dashboards financieros personalizados

---

## 📁 Estructura del Proyecto (Simplificada)

```
simulador-credito/
├── public/
│   ├── logo-datalpine.png
│   ├── favicon.ico
│   └── screenshots/                  # 5 screenshots del tutorial
├── src/
│   ├── components/
│   │   ├── auth/
│   │   │   └── LoginScreen.jsx      # Sistema de login
│   │   ├── dashboard/               # ⭐ 20+ componentes de análisis
│   │   │   ├── InvestmentScorecard.jsx
│   │   │   ├── AffordabilityIndex.jsx
│   │   │   ├── IRRNPVCalculator.jsx
│   │   │   ├── EquityBuildUpChart.jsx
│   │   │   ├── CompetitiveAnalysis.jsx  # Análisis competitivo
│   │   │   └── ... (15 más)
│   │   ├── simulaciones/            # Sistema CAYCO
│   │   │   ├── SimulacionesDashboard.jsx
│   │   │   ├── SimulacionesList.jsx
│   │   │   ├── SimulacionCard.jsx
│   │   │   └── StatusBadge.jsx
│   │   ├── wizard/                  # Wizard de 3 pasos
│   │   │   ├── steps/
│   │   │   │   ├── Step1_TerrainCredit.jsx
│   │   │   │   ├── Step2_Profile.jsx
│   │   │   │   └── Step3_Results.jsx
│   │   │   ├── StepIndicator.jsx
│   │   │   ├── ProgressBar.jsx
│   │   │   └── EstimatedPreview.jsx
│   │   ├── layout/
│   │   │   ├── Navbar.jsx
│   │   │   └── Footer.jsx
│   │   ├── pages/
│   │   │   ├── DatapineLanding.jsx  # ⭐ Landing principal
│   │   │   ├── MainDashboard.jsx
│   │   │   ├── ManualUsuario.jsx
│   │   │   ├── ContractCheckout.jsx
│   │   │   └── ... (páginas legales)
│   │   ├── ui/                      # shadcn/ui components
│   │   ├── CreditWizard.jsx         # Wizard principal
│   │   └── MapaTerrenos.jsx         # Mapa de 20 lotes
│   ├── lib/
│   │   ├── modeloRiesgo.js          # Motor de riesgo 8 factores
│   │   ├── generarFolio.js          # Folios automáticos
│   │   ├── dashboardDataStructure.js # Estructura completa de datos
│   │   └── utils.js
│   ├── store/
│   │   └── simulacionesStore.js     # Zustand store + persistencia
│   ├── App.jsx                      # Router principal
│   ├── App.css                      # Estilos TCO + glassmorphism
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

---

## 🔧 Instalación y Uso

### **Prerrequisitos**
- Node.js 18+
- npm o pnpm

### **Instalación**

```bash
# Clonar repositorio
cd simulador-credito

# Instalar dependencias
npm install --legacy-peer-deps

# Iniciar servidor de desarrollo
npm run dev
# Abre: http://localhost:5173
```

### **Build para Producción**

```bash
# Construir
npm run build

# Los archivos se generan en dist/
```

---

## 🎨 Sistema de Diseño

### **Colores OKLCH**
```css
/* Teseo (Purple/Magenta) */
--teseo-500: oklch(0.61 0.24 290)

/* Tech (Blue) */
--tech-500: oklch(0.55 0.18 250)

/* Success (Green) */
--success-500: oklch(0.62 0.20 145)

/* Warning (Orange) */
--warning-500: oklch(0.67 0.18 80)

/* Industrial (Grays) */
--industrial-900: oklch(0.20 0.01 250)
--industrial-800: oklch(0.25 0.01 250)
```

### **Efectos Glass**
```jsx
className="card-glass"          // Transparente suave
className="card-glass-strong"   // Más opaco
className="card-industrial"     // Sólido oscuro
```

---

## 💰 Modelo de Pricing

### **Pricing Flat por Tier (Terrenos/Casas)**
| Tier | Rango Unidades | Precio Mensual |
|------|----------------|----------------|
| Tier 1 | 1-30 | $20,000 MXN |
| Tier 2 | 31-60 | $25,000 MXN |
| Tier 3 | 61-100 | $30,000 MXN |
| Tier 3+ | 100+ | $30,000 + ($300 × extras) |

### **Pricing Flat por Tier (Torres/Deptos)**
| Tier | Rango Unidades | Precio Mensual |
|------|----------------|----------------|
| Tier 1 | 1-30 | $30,000 MXN |
| Tier 2 | 31-60 | $40,000 MXN |
| Tier 3 | 61-100 | $50,000 MXN |
| Tier 3+ | 100+ | $50,000 + ($400 × extras) |

---

## 🧮 Modelo de Riesgo

### **8 Factores de Evaluación**
1. **Edad** (0-16 puntos) - 13 rangos
2. **Ingresos Mensuales** (0-20 puntos) - 15 rangos
3. **Comprobabilidad de Ingresos** (0-12 puntos) - 5 niveles
4. **Plazo del Crédito** (0-10 puntos) - 3 a 10 años
5. **Porcentaje de Enganche** (0-12 puntos) - 10% a 90%
6. **Zona del Lote** (0-2 puntos) - Premium/Intermedia/Estándar
7. **Tipo de Crédito** (0-4 puntos) - 5 tipos
8. **Código Postal** (3 puntos fijos)

### **5 Niveles de Riesgo**
| Nivel | Puntaje | Tasa Base | Enganche Mín | Color |
|-------|---------|-----------|--------------|-------|
| Mínimo | ≤8 | 8% | 10% | Verde |
| Bajo | ≤16 | 10% | 12% | Azul |
| Medio | ≤25 | 12% | 15% | Amarillo |
| Alto | ≤40 | 15% | 20% | Naranja |
| Crítico | >40 | 18% | 25% | Rojo |

---

## 📊 Cálculos Financieros Avanzados

### **IRR (Internal Rate of Return)**
Método **Newton-Raphson** para cálculo iterativo:
```javascript
const calculateIRR = (cashFlows) => {
  let guess = 0.10 // Estimación inicial 10%
  for (let i = 0; i < 1000; i++) {
    let npv = 0, dnpv = 0
    for (let t = 0; t < cashFlows.length; t++) {
      npv += cashFlows[t] / Math.pow(1 + guess, t)
      dnpv += -t * cashFlows[t] / Math.pow(1 + guess, t + 1)
    }
    const newGuess = guess - npv / dnpv
    if (Math.abs(newGuess - guess) < 0.0001) return newGuess * 100
    guess = newGuess
  }
  return guess * 100
}
```

### **NPV (Net Present Value)**
Calcula valor presente neto con 3 tasas de descuento: 6%, 8%, 10%

### **DTI (Debt-to-Income Ratio)**
```
DTI = (Pago Mensual / Ingreso Mensual) × 100
```
- ≤30%: Asequible ✅
- ≤40%: Manejable ⚠️
- ≤50%: Ajustado ⚠️⚠️
- >50%: Riesgo Alto ❌

### **Equity Build-Up**
Cálculo año por año del patrimonio con plusvalía del 12.8% anual

---

## 🏆 Análisis Competitivo

Comparativa de **Rancho Nuevo** vs 6 desarrollos premium en Tulancingo:

| Desarrollo | Plusvalía Anual | Precio | Área |
|-----------|----------------|---------|------|
| **Rancho Nuevo** | **10.8%** | $695,000 | 140 m² |
| Residencial Platino | 9.1% | $900,000 | 153 m² |
| Residencial Terracota | 8.8% | $838,600 | 140 m² |
| La Toscana | 8.5% | $900,000 | 120 m² |
| Residencial La Quinta | 8.4% | $793,800 | 126 m² |
| La Reserva | 8.2% | $700,000 | 172 m² |
| Ciudad Vista del Valle | 7.8% | $509,250 | 105 m² |

**Ventaja Competitiva de Rancho Nuevo:**
- +2.33% más plusvalía que el promedio
- +$15,145 más por año
- +$119,650 más en 5 años

---

## 💾 Persistencia de Datos

### **Sistema Zustand + localStorage**
Cada simulación guarda:
- ✅ Datos del cliente
- ✅ Datos del terreno
- ✅ Configuración del crédito
- ✅ Resultado del modelo de riesgo
- ✅ **Dashboard completo** (IRR, NPV, DTI, Equity, Análisis Competitivo)
- ✅ Metadata (versión, fecha, fuente)

### **Preparado para Firebase**
El proyecto incluye archivo `FIREBASE_MIGRATION.md` con:
- Código completo para migración a Firestore
- Estructura de colecciones
- Queries útiles
- Setup paso a paso

---

## 🚀 Próximos Pasos / Roadmap

### **Corto Plazo**
- [ ] Migración a Firebase/Firestore
- [ ] OAuth Google real
- [ ] PDF Generator funcional
- [ ] Video demo integrado
- [ ] Email notifications

### **Mediano Plazo**
- [ ] Payment Gateway (Stripe/Mercado Pago)
- [ ] Dashboard Analytics
- [ ] Multi-tenant support
- [ ] Mobile App (React Native)

### **Largo Plazo**
- [ ] AI Recommendations mejorado
- [ ] API Pública
- [ ] Whitelabel para partners
- [ ] Expansión internacional

---

## 📝 Changelog

### **v6.0 - Proyecto Simplificado (Enero 2025)**
- 🧹 **Limpieza masiva**: Eliminado HomePage, Blog, Teseo Landing, DatapineServices, 12 Guías
- 🎯 **Enfoque único**: Solo Simulador Financiero
- ✅ Footer simplificado: Solo Simulador, FAQ, Manual, Legales
- ✅ Código comentado (no eliminado) para reversibilidad
- ✅ README completamente reescrito
- ✅ Sin pérdida de estilos CSS/Tailwind

### **v5.4 - Teseo Data Lab Landing (Octubre 2025)**
- ✅ Landing corporativa Teseo completa
- ✅ 3 landings en un proyecto

### **v5.2 - Dashboard Completo + Firebase Ready**
- ✅ Guardado completo del dashboard
- ✅ Análisis competitivo integrado
- ✅ Firebase migration guide

### **v5.1 - Pricing Model Fixed**
- ✅ Modelo flat por tier corregido

### **v5.0 - Full Marketing Platform**
- ✅ Landing page completa
- ✅ Manual de usuario
- ✅ Contract checkout

### **v4.0 - Simulation Management**
- ✅ Sistema CAYCO
- ✅ Folios automáticos
- ✅ Workflow 5 estados

---

## 📫 Contacto

**Datalpine** - División Inmobiliaria
- 📧 Email: contacto@datalpine.mx
- 🌐 Web: https://datalpine.mx
- 💼 LinkedIn: [Datalpine](https://www.linkedin.com/company/datalpine/)
- 📘 Facebook: [DatAlpine](https://www.facebook.com/p/DatAlpine-61552173002247/)

**Teseo Data Lab** - Empresa Madre
- 📧 Legal: legal@teseodata.com
- 🏢 RFC: TDL2206227UA
- 📍 Tulancingo de Bravo, Hidalgo, México

---

## 📄 Licencia

© 2025 **Teseo Data Lab S.A.S. de C.V.** - Todos los derechos reservados.

---

**Versión del Proyecto**: 6.0 - Simplificado y Optimizado
**Última Actualización**: Enero 2025
**Estado**: ✅ Funcional - Solo Simulador Financiero

**Desarrollado con ❤️ en México por Teseo Data Lab**
