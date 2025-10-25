# 🔥 Guía de Migración a Firebase

## 📋 Resumen

Actualmente el sistema guarda las simulaciones en **localStorage** (navegador del usuario). Mañana migraremos a **Firebase Firestore** para tener una base de datos centralizada en la nube.

---

## ✅ Lo que YA está listo

### 1. **Estructura de Datos Completa** ✨
Ya implementamos el guardado del **dashboard completo** en `dashboardData`:

```javascript
{
  id: "abc123",
  folioSimulacion: "SIM-2025-000123",
  fecha: "2025-10-14T...",
  status: "borrador",

  cliente: {...},
  terreno: {...},
  credito: {...},
  resultado: {...},

  // NUEVO: Dashboard completo
  dashboardData: {
    analisisFinanciero: {
      resumenEjecutivo: {...},
      metricasClave: {...},
      equityBuildUp: {...},
      proyeccionValor: {...},
      tablaAmortizacion: [...],
      escenarios: {...}
    },
    analisisCompetitivo: {
      ranchoNuevo: {...},
      competidores: [...],
      roiComparativo: {...},
      ventajaCompetitiva: {...}
    },
    metadata: {
      version: "1.0",
      fechaGeneracion: "...",
      fuenteDatos: "Estudio de Mercado Teseo Data - Octubre 2025"
    }
  }
}
```

### 2. **Archivos Creados**

- ✅ `src/lib/dashboardDataStructure.js` - Estructura y función de captura
- ✅ `src/store/simulacionesStore.js` - Store actualizado con campo `dashboardData`
- ✅ `src/components/wizard/steps/Step3_Results.jsx` - Implementación del guardado

---

## 🚀 Pasos para Migrar a Firebase (MAÑANA)

### Paso 1: Instalar Firebase

```bash
npm install firebase
```

### Paso 2: Crear archivo de configuración

Crear `src/firebase/config.js`:

```javascript
import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'
import { getAuth } from 'firebase/auth'

const firebaseConfig = {
  apiKey: "TU_API_KEY",
  authDomain: "tu-proyecto.firebaseapp.com",
  projectId: "tu-proyecto-id",
  storageBucket: "tu-proyecto.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:..."
}

const app = initializeApp(firebaseConfig)
export const db = getFirestore(app)
export const auth = getAuth(app)
```

### Paso 3: Crear servicio de Firebase

Crear `src/firebase/simulacionesService.js`:

```javascript
import {
  collection,
  doc,
  addDoc,
  getDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit
} from 'firebase/firestore'
import { db } from './config'

const COLLECTION = 'simulaciones'

// Guardar simulación
export const guardarSimulacion = async (datos) => {
  try {
    const docRef = await addDoc(collection(db, COLLECTION), {
      ...datos,
      createdAt: new Date(),
      updatedAt: new Date()
    })

    return {
      id: docRef.id,
      ...datos
    }
  } catch (error) {
    console.error('Error guardando simulación:', error)
    throw error
  }
}

// Obtener simulación por ID
export const obtenerSimulacion = async (id) => {
  try {
    const docRef = doc(db, COLLECTION, id)
    const docSnap = await getDoc(docRef)

    if (docSnap.exists()) {
      return {
        id: docSnap.id,
        ...docSnap.data()
      }
    }
    return null
  } catch (error) {
    console.error('Error obteniendo simulación:', error)
    throw error
  }
}

// Obtener simulaciones por cliente
export const obtenerSimulacionesPorCliente = async (nombreCliente) => {
  try {
    const q = query(
      collection(db, COLLECTION),
      where('cliente.nombre', '==', nombreCliente),
      orderBy('fecha', 'desc')
    )

    const querySnapshot = await getDocs(q)
    const simulaciones = []

    querySnapshot.forEach((doc) => {
      simulaciones.push({
        id: doc.id,
        ...doc.data()
      })
    })

    return simulaciones
  } catch (error) {
    console.error('Error obteniendo simulaciones por cliente:', error)
    throw error
  }
}

// Obtener todas las simulaciones
export const obtenerTodasSimulaciones = async (limite = 50) => {
  try {
    const q = query(
      collection(db, COLLECTION),
      orderBy('fecha', 'desc'),
      limit(limite)
    )

    const querySnapshot = await getDocs(q)
    const simulaciones = []

    querySnapshot.forEach((doc) => {
      simulaciones.push({
        id: doc.id,
        ...doc.data()
      })
    })

    return simulaciones
  } catch (error) {
    console.error('Error obteniendo simulaciones:', error)
    throw error
  }
}

// Actualizar simulación
export const actualizarSimulacion = async (id, cambios) => {
  try {
    const docRef = doc(db, COLLECTION, id)
    await updateDoc(docRef, {
      ...cambios,
      updatedAt: new Date()
    })
  } catch (error) {
    console.error('Error actualizando simulación:', error)
    throw error
  }
}

// Eliminar simulación
export const eliminarSimulacion = async (id) => {
  try {
    await deleteDoc(doc(db, COLLECTION, id))
  } catch (error) {
    console.error('Error eliminando simulación:', error)
    throw error
  }
}

// Buscar por folio
export const buscarPorFolio = async (folio) => {
  try {
    const q = query(
      collection(db, COLLECTION),
      where('folioSimulacion', '==', folio),
      limit(1)
    )

    const querySnapshot = await getDocs(q)
    let simulacion = null

    querySnapshot.forEach((doc) => {
      simulacion = {
        id: doc.id,
        ...doc.data()
      }
    })

    return simulacion
  } catch (error) {
    console.error('Error buscando por folio:', error)
    throw error
  }
}
```

### Paso 4: Actualizar el Store de Zustand

Modificar `src/store/simulacionesStore.js`:

```javascript
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import * as firebaseService from '../firebase/simulacionesService'

export const useSimulacionesStore = create(
  persist(
    (set, get) => ({
      simulaciones: [],
      loading: false,
      error: null,

      // Guardar en Firebase
      guardar: async (datos) => {
        set({ loading: true, error: null })
        try {
          const simulacion = await firebaseService.guardarSimulacion(datos)

          set((state) => ({
            simulaciones: [simulacion, ...state.simulaciones],
            loading: false
          }))

          return simulacion
        } catch (error) {
          set({ error: error.message, loading: false })
          throw error
        }
      },

      // Cargar todas las simulaciones
      cargarSimulaciones: async () => {
        set({ loading: true, error: null })
        try {
          const simulaciones = await firebaseService.obtenerTodasSimulaciones()
          set({ simulaciones, loading: false })
        } catch (error) {
          set({ error: error.message, loading: false })
        }
      },

      // Obtener por cliente
      obtenerPorCliente: async (nombreCliente) => {
        set({ loading: true, error: null })
        try {
          const simulaciones = await firebaseService.obtenerSimulacionesPorCliente(nombreCliente)
          return simulaciones
        } catch (error) {
          set({ error: error.message, loading: false })
          throw error
        }
      },

      // Actualizar
      actualizar: async (id, cambios) => {
        set({ loading: true, error: null })
        try {
          await firebaseService.actualizarSimulacion(id, cambios)

          set((state) => ({
            simulaciones: state.simulaciones.map((s) =>
              s.id === id ? { ...s, ...cambios } : s
            ),
            loading: false
          }))
        } catch (error) {
          set({ error: error.message, loading: false })
          throw error
        }
      },

      // Eliminar
      eliminar: async (id) => {
        set({ loading: true, error: null })
        try {
          await firebaseService.eliminarSimulacion(id)

          set((state) => ({
            simulaciones: state.simulaciones.filter((s) => s.id !== id),
            loading: false
          }))
        } catch (error) {
          set({ error: error.message, loading: false })
          throw error
        }
      }
    }),
    {
      name: 'simulaciones-storage',
      version: 2 // Incrementar versión
    }
  )
)
```

---

## 📊 Queries Útiles para Consultar el Dashboard

### 1. **Por Cliente** (ver todas las simulaciones de un cliente)

```javascript
const simulaciones = await obtenerSimulacionesPorCliente('Juan Pérez')

// Acceder al dashboard completo de la primera simulación
const dashboard = simulaciones[0].dashboardData
console.log(dashboard.analisisFinanciero.resumenEjecutivo)
console.log(dashboard.analisisCompetitivo.ventajaCompetitiva)
```

### 2. **Por Folio** (consultar una simulación específica)

```javascript
const simulacion = await buscarPorFolio('SIM-2025-000123')

// Acceder a análisis competitivo
const competitivo = simulacion.dashboardData.analisisCompetitivo
console.log(competitivo.ranchoNuevo)
console.log(competitivo.competidores)
```

### 3. **Dashboard en Pantalla**

Cuando el usuario quiera ver una simulación guardada:

```javascript
// En tu componente
const { dashboardData } = simulacionGuardada

// Mostrar análisis financiero
<div>
  <h3>IRR: {dashboardData.analisisFinanciero.metricasClave.irr}%</h3>
  <h3>NPV: {formatCurrency(dashboardData.analisisFinanciero.metricasClave.npv)}</h3>
  <h3>DTI: {dashboardData.analisisFinanciero.metricasClave.dti}%</h3>
</div>

// Mostrar análisis competitivo
<div>
  <h3>Ventaja vs Competencia</h3>
  <p>Ganancia RN: {formatCurrency(dashboardData.analisisCompetitivo.ventajaCompetitiva.gananciaAnualRanchoNuevo)}</p>
  <p>Ganancia Comp: {formatCurrency(dashboardData.analisisCompetitivo.ventajaCompetitiva.gananciaAnualCompetencia)}</p>
  <p>Diferencia: {formatCurrency(dashboardData.analisisCompetitivo.ventajaCompetitiva.diferenciaAnual)}</p>
</div>
```

---

## 🔍 Estructura de Firestore Recomendada

```
firestore/
├── simulaciones/
│   ├── {simulacionId}/
│   │   ├── id
│   │   ├── folioSimulacion
│   │   ├── fecha
│   │   ├── status
│   │   ├── cliente
│   │   ├── terreno
│   │   ├── credito
│   │   ├── resultado
│   │   ├── dashboardData ← AQUÍ ESTÁ TODO EL DASHBOARD
│   │   └── metadata
│
└── clientes/ (opcional, para organizar mejor)
    ├── {clienteId}/
    │   ├── nombre
    │   ├── email
    │   ├── telefono
    │   └── simulaciones/ (subcolección)
    │       ├── {simulacionId} → referencia a /simulaciones/{id}
```

---

## 🎯 Ventajas de Firebase

1. ✅ **Sincronización en tiempo real** - Múltiples usuarios ven cambios al instante
2. ✅ **Acceso desde cualquier dispositivo** - No depende del navegador
3. ✅ **Backup automático** - Google se encarga de respaldos
4. ✅ **Queries potentes** - Filtros, ordenamiento, paginación
5. ✅ **Escalable** - Soporta millones de registros
6. ✅ **Autenticación integrada** - Control de usuarios fácil
7. ✅ **Hosting incluido** - Puedes hostear el frontend también

---

## 📝 Notas Importantes

- **Fechas**: Firebase guarda fechas como `Timestamp`, convertir con `.toDate()`
- **Límites**: Firestore tiene límite de 1MB por documento (suficiente para dashboards)
- **Índices**: Crear índices compuestos para queries complejas
- **Seguridad**: Configurar reglas de seguridad en Firebase Console
- **Costos**: Plan gratuito: 50K lecturas/día, 20K escrituras/día, 1GB almacenamiento

---

## ✨ Próximos Pasos Mañana

1. [ ] Crear proyecto en Firebase Console
2. [ ] Instalar dependencias: `npm install firebase`
3. [ ] Crear `src/firebase/config.js` con credenciales
4. [ ] Crear `src/firebase/simulacionesService.js`
5. [ ] Actualizar `src/store/simulacionesStore.js`
6. [ ] Probar guardado y consulta
7. [ ] Migrar datos de localStorage a Firebase (opcional)
8. [ ] Configurar reglas de seguridad

---

**¡El sistema ya está preparado para Firebase! 🚀**

Toda la estructura de datos del dashboard ya se guarda correctamente.
Mañana solo necesitamos conectar a Firebase en lugar de localStorage.
