# Nueva Estructura de Carpetas

## 🎯 Objetivo
Organizar mejor el código para facilitar la separación futura en 3 builds independientes, manteniendo TODO funcionando.

---

## 📁 Estructura Propuesta

```
src/
├── apps/                          # 👈 NUEVO: Código específico por app
│   ├── simulador/                 # App 1: Simulador
│   │   ├── pages/
│   │   │   ├── MainDashboard.jsx
│   │   │   └── DatapineLanding.jsx
│   │   ├── components/
│   │   │   ├── simulaciones/
│   │   │   │   ├── SimulacionesDashboard.jsx
│   │   │   │   ├── CreditWizard.jsx
│   │   │   │   ├── MapaLotes.jsx
│   │   │   │   └── ...
│   │   │   ├── solicitudes/
│   │   │   │   ├── SolicitudesCredito.jsx
│   │   │   │   └── ...
│   │   │   └── auth/
│   │   │       └── LoginScreen.jsx
│   │   └── store/
│   │       ├── useSimulacionStore.js
│   │       └── useSolicitudStore.js
│   │
│   ├── datalpine/                 # App 2: DatAlpine Web
│   │   ├── pages/
│   │   │   ├── HomePage.jsx
│   │   │   ├── DatapineServices.jsx
│   │   │   ├── ContractCheckout.jsx
│   │   │   ├── ManualUsuario.jsx
│   │   │   ├── blog/
│   │   │   │   ├── BlogHub.jsx
│   │   │   │   ├── CategoryHub.jsx
│   │   │   │   └── BlogPost.jsx
│   │   │   └── guides/
│   │   │       ├── AnalisisMercadoGuide.jsx
│   │   │       ├── OptimizacionMixGuide.jsx
│   │   │       └── ... (7 guías)
│   │   ├── components/
│   │   │   └── blog/
│   │   │       └── PostCard.jsx
│   │   └── utils/
│   │       └── generateSchema.jsx
│   │
│   └── teseo/                     # App 3: Teseo Web
│       └── pages/
│           └── TeseoLanding.jsx
│
├── shared/                        # 👈 NUEVO: Código compartido entre apps
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.jsx
│   │   │   └── Footer.jsx
│   │   └── pages/
│   │       ├── TerminosCondiciones.jsx
│   │       ├── AvisoPrivacidad.jsx
│   │       └── PoliticasUso.jsx
│   ├── utils/
│   │   └── (utilidades compartidas)
│   └── styles/
│       └── (estilos compartidos)
│
├── App.jsx                        # Router principal
├── main.jsx                       # Entry point
└── App.css                        # Estilos globales
```

---

## 🔄 Plan de Migración (SIN ROMPER NADA)

### Opción 1: Migración Gradual (Recomendada)
Mover archivos de uno en uno, probando que todo sigue funcionando.

**Ventaja:** Seguro, podemos revertir en cualquier momento
**Desventaja:** Más lento

### Opción 2: Migración por App
Mover toda una app de golpe (empezar con Teseo que es más simple).

**Ventaja:** Más rápido
**Desventaja:** Si algo falla, más difícil de debuggear

### Opción 3: No Mover Físicamente (Solo Organizacional)
Mantener archivos donde están, pero documentar claramente qué va a cada app.

**Ventaja:** Cero riesgo de romper algo
**Desventaja:** No mejora la organización del código

---

## 📝 Actualización de Imports

### Antes:
```javascript
import Navbar from './components/layout/Navbar'
import HomePage from './components/pages/HomePage'
import SimulacionesDashboard from './components/simulaciones/SimulacionesDashboard'
```

### Después:
```javascript
// Compartidos
import Navbar from './shared/components/layout/Navbar'

// Específicos de app
import HomePage from './apps/datalpine/pages/HomePage'
import SimulacionesDashboard from './apps/simulador/components/simulaciones/SimulacionesDashboard'
```

### Con Alias de Vite (Más limpio):
```javascript
// vite.config.js
resolve: {
  alias: {
    '@shared': path.resolve(__dirname, './src/shared'),
    '@simulador': path.resolve(__dirname, './src/apps/simulador'),
    '@datalpine': path.resolve(__dirname, './src/apps/datalpine'),
    '@teseo': path.resolve(__dirname, './src/apps/teseo'),
  }
}

// Entonces en imports:
import Navbar from '@shared/components/layout/Navbar'
import HomePage from '@datalpine/pages/HomePage'
import SimulacionesDashboard from '@simulador/components/simulaciones/SimulacionesDashboard'
```

---

## 🎬 Próximos Pasos

1. ✅ Crear carpetas vacías (HECHO)
2. ⏳ Decidir: ¿Migramos o solo documentamos?
3. ⏳ Si migramos: Empezar con Teseo (1 archivo, más fácil)
4. ⏳ Actualizar imports en App.jsx
5. ⏳ Probar que todo sigue funcionando

---

**Pregunta para ti:** ¿Quieres que movamos los archivos físicamente o dejamos todo como está y solo nos basamos en el APP_SEPARATION_MAP.md para cuando hagamos los 3 builds?
