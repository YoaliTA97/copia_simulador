/**
 * Store de Simulaciones con Zustand
 * Gestión completa de simulaciones de crédito con persistencia en localStorage
 */

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { generarFolioSimulacion, calcularFechaVigencia, estaExpirada } from '../lib/generarFolio'

/**
 * Hook de Zustand para gestionar simulaciones
 */
export const useSimulacionesStore = create(
  persist(
    (set, get) => ({
      // Estado - Con datos de ejemplo para testing
      simulaciones: [
        {
          id: 'demo-1',
          folioSimulacion: 'SIM-2025-000001',
          fecha: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // Hace 2 días
          fechaVigencia: calcularFechaVigencia(new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)),
          status: 'enviada',
          cliente: {
            nombre: 'Juan Pérez García',
            rangoEdad: '33-37',
            rangoIngresos: '25-30K',
            tipoIngreso: 'Comprobable 100%'
          },
          terreno: {
            loteSeleccionado: 'Lote A-05',
            precio: 650000,
            area: 200,
            zona: 'Premium'
          },
          credito: {
            plazoAnios: 3,
            frecuenciaPago: 'Mensual',
            tipoCredito: 'De la empresa',
            enganchePorcentaje: 20
          },
          resultado: {
            totalAPagar: 750000,
            pagoMensual: 18500,
            nivelRiesgo: 'Riesgo Bajo',
            tasaInteres: 0.08
          },
          metadata: {
            creadoPor: 'demo-user'
          }
        },
        {
          id: 'demo-2',
          folioSimulacion: 'SIM-2025-000002',
          fecha: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), // Hace 5 días
          fechaVigencia: calcularFechaVigencia(new Date(Date.now() - 5 * 24 * 60 * 60 * 1000)),
          status: 'aprobada',
          cliente: {
            nombre: 'María López Hernández',
            rangoEdad: '28-32',
            rangoIngresos: '30-40K',
            tipoIngreso: 'Comprobable 100%'
          },
          terreno: {
            loteSeleccionado: 'Lote B-12',
            precio: 650000,
            area: 180,
            zona: 'Intermedia'
          },
          credito: {
            plazoAnios: 4,
            frecuenciaPago: 'Mensual',
            tipoCredito: 'INFONAVIT',
            enganchePorcentaje: 30
          },
          resultado: {
            totalAPagar: 680000,
            pagoMensual: 14500,
            nivelRiesgo: 'Riesgo Mínimo',
            tasaInteres: 0.06
          },
          metadata: {
            creadoPor: 'demo-user'
          }
        },
        {
          id: 'demo-3',
          folioSimulacion: 'SIM-2025-000003',
          fecha: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000), // Hace 10 días
          fechaVigencia: calcularFechaVigencia(new Date(Date.now() - 10 * 24 * 60 * 60 * 1000)),
          status: 'borrador',
          cliente: {
            nombre: 'Carlos Ramírez Torres',
            rangoEdad: '38-42',
            rangoIngresos: '20-25K',
            tipoIngreso: 'Comprobable 80%'
          },
          terreno: {
            loteSeleccionado: 'Lote C-08',
            precio: 650000,
            area: 220,
            zona: 'Estándar'
          },
          credito: {
            plazoAnios: 5,
            frecuenciaPago: 'Mensual',
            tipoCredito: 'Hipotecario',
            enganchePorcentaje: 15
          },
          resultado: {
            totalAPagar: 850000,
            pagoMensual: 15200,
            nivelRiesgo: 'Riesgo Medio',
            tasaInteres: 0.11
          },
          metadata: {
            creadoPor: 'demo-user'
          }
        }
      ],

      /**
       * Guarda una nueva simulación CON DASHBOARD COMPLETO
       * @param {Object} datos - Datos de la simulación sin id, folio ni fecha
       * @returns {Object} Simulación guardada con todos los campos
       */
      guardar: (datos) => {
        const id = crypto.randomUUID()
        const folioSimulacion = generarFolioSimulacion()
        const fecha = new Date()
        const fechaVigencia = calcularFechaVigencia(fecha)
        const ahora = new Date()

        // Inicializar statusTracking según el status inicial
        const statusTracking = {}
        const status = datos.status || 'borrador'

        if (status === 'borrador') statusTracking.fechaBorrador = ahora
        else if (status === 'enviada') statusTracking.fechaEnviada = ahora
        else if (status === 'aprobada') statusTracking.fechaAprobada = ahora
        else if (status === 'rechazada') statusTracking.fechaRechazada = ahora
        else if (status === 'expirada') statusTracking.fechaExpirada = ahora

        const nuevaSimulacion = {
          id,
          folioSimulacion,
          fecha,
          fechaVigencia,
          fechaModificacion: ahora,
          statusTracking,
          ...datos,
          // NUEVO: Guardar dashboard completo si viene incluido
          dashboardData: datos.dashboardData || null,
        }

        set((state) => ({
          simulaciones: [nuevaSimulacion, ...state.simulaciones],
        }))

        return nuevaSimulacion
      },

      /**
       * Duplica una simulación existente
       * @param {string} id - ID de la simulación a duplicar
       * @returns {Object|null} Nueva simulación duplicada o null si no se encuentra
       */
      duplicar: (id) => {
        const simulacionOriginal = get().simulaciones.find((s) => s.id === id)
        if (!simulacionOriginal) return null

        const { id: _, folioSimulacion: __, fecha: ___, fechaVigencia: ____, ...datos } = simulacionOriginal

        // Crear nueva simulación con status 'borrador'
        const simulacionDuplicada = get().guardar({
          ...datos,
          status: 'borrador',
          metadata: {
            ...datos.metadata,
            creadoPor: datos.metadata.creadoPor,
            modificadoPor: datos.metadata.creadoPor,
            ultimaModificacion: new Date(),
          },
        })

        return simulacionDuplicada
      },

      /**
       * Elimina una simulación
       * @param {string} id - ID de la simulación a eliminar
       */
      eliminar: (id) => {
        set((state) => ({
          simulaciones: state.simulaciones.filter((s) => s.id !== id),
        }))
      },

      /**
       * Cambia el status de una simulación
       * @param {string} id - ID de la simulación
       * @param {string} nuevoStatus - Nuevo status
       * @param {string} notas - Notas opcionales del cambio
       */
      cambiarStatus: (id, nuevoStatus, notas) => {
        const ahora = new Date()

        set((state) => ({
          simulaciones: state.simulaciones.map((s) => {
            if (s.id !== id) return s

            // Actualizar statusTracking con la fecha del cambio
            const statusTracking = { ...(s.statusTracking || {}) }

            switch (nuevoStatus) {
              case 'borrador':
                statusTracking.fechaBorrador = ahora
                break
              case 'enviada':
                statusTracking.fechaEnviada = ahora
                break
              case 'aprobada':
                statusTracking.fechaAprobada = ahora
                break
              case 'rechazada':
                statusTracking.fechaRechazada = ahora
                break
              case 'expirada':
                statusTracking.fechaExpirada = ahora
                break
            }

            return {
              ...s,
              status: nuevoStatus,
              statusTracking,
              fechaModificacion: ahora,
              notas: notas || s.notas,
              metadata: {
                ...s.metadata,
                ultimaModificacion: ahora,
              },
            }
          }),
        }))
      },

      /**
       * Marca simulaciones como expiradas si pasaron 30 días
       */
      marcarExpiradas: () => {
        set((state) => ({
          simulaciones: state.simulaciones.map((s) =>
            estaExpirada(s.fechaVigencia) && s.status !== 'aprobada' && s.status !== 'rechazada'
              ? { ...s, status: 'expirada' }
              : s
          ),
        }))
      },

      /**
       * Obtiene estadísticas generales
       * @returns {Object} Estadísticas de todas las simulaciones
       */
      obtenerEstadisticas: () => {
        const simulaciones = get().simulaciones

        const stats = {
          total: simulaciones.length,
          borradores: simulaciones.filter((s) => s.status === 'borrador').length,
          enviadas: simulaciones.filter((s) => s.status === 'enviada').length,
          aprobadas: simulaciones.filter((s) => s.status === 'aprobada').length,
          rechazadas: simulaciones.filter((s) => s.status === 'rechazada').length,
          expiradas: simulaciones.filter((s) => s.status === 'expirada').length,
          totalMonto: simulaciones.reduce((sum, s) => sum + s.resultado.totalAPagar, 0),
        }

        return stats
      },

      /**
       * Obtiene estadísticas por periodo
       * @param {number} dias - Número de días hacia atrás
       * @returns {Object} Estadísticas del periodo
       */
      obtenerEstadisticasPorPeriodo: (dias) => {
        const fechaLimite = new Date()
        fechaLimite.setDate(fechaLimite.getDate() - dias)

        const simulacionesPeriodo = get().simulaciones.filter(
          (s) => new Date(s.fecha) >= fechaLimite
        )

        const stats = {
          total: simulacionesPeriodo.length,
          borradores: simulacionesPeriodo.filter((s) => s.status === 'borrador').length,
          enviadas: simulacionesPeriodo.filter((s) => s.status === 'enviada').length,
          aprobadas: simulacionesPeriodo.filter((s) => s.status === 'aprobada').length,
          rechazadas: simulacionesPeriodo.filter((s) => s.status === 'rechazada').length,
          expiradas: simulacionesPeriodo.filter((s) => s.status === 'expirada').length,
          totalMonto: simulacionesPeriodo.reduce((sum, s) => sum + s.resultado.totalAPagar, 0),
        }

        return stats
      },

      /**
       * Obtiene todas las simulaciones ordenadas
       * @param {string} orden - Tipo de ordenamiento
       * @returns {Array} Array de simulaciones ordenadas
       */
      obtenerTodasOrdenadas: (orden = 'fecha-desc') => {
        const simulaciones = [...get().simulaciones]

        switch (orden) {
          case 'fecha-asc':
            return simulaciones.sort((a, b) => new Date(a.fecha) - new Date(b.fecha))
          case 'fecha-desc':
            return simulaciones.sort((a, b) => new Date(b.fecha) - new Date(a.fecha))
          case 'monto-asc':
            return simulaciones.sort((a, b) => a.resultado.totalAPagar - b.resultado.totalAPagar)
          case 'monto-desc':
            return simulaciones.sort((a, b) => b.resultado.totalAPagar - a.resultado.totalAPagar)
          default:
            return simulaciones
        }
      },

      /**
       * Obtiene una simulación por ID
       * @param {string} id - ID de la simulación
       * @returns {Object|null} Simulación encontrada o null
       */
      obtenerPorId: (id) => {
        return get().simulaciones.find((s) => s.id === id) || null
      },

      /**
       * Obtiene una simulación por folio
       * @param {string} folio - Folio de la simulación
       * @returns {Object|null} Simulación encontrada o null
       */
      obtenerPorFolio: (folio) => {
        return get().simulaciones.find((s) => s.folioSimulacion === folio) || null
      },

      /**
       * Actualiza campos específicos de una simulación
       * @param {string} id - ID de la simulación
       * @param {Object} cambios - Objeto con los campos a actualizar
       */
      actualizar: (id, cambios) => {
        const ahora = new Date()

        set((state) => ({
          simulaciones: state.simulaciones.map((s) =>
            s.id === id
              ? {
                  ...s,
                  ...cambios,
                  fechaModificacion: ahora,
                  metadata: {
                    ...s.metadata,
                    ultimaModificacion: ahora,
                  },
                }
              : s
          ),
        }))
      },

      /**
       * Limpia todas las simulaciones (usar con precaución)
       */
      limpiarTodo: () => {
        if (confirm('¿Estás seguro de eliminar TODAS las simulaciones? Esta acción no se puede deshacer.')) {
          set({ simulaciones: [] })
        }
      },

      /**
       * Resetea el store a los datos de ejemplo (solo para desarrollo)
       */
      resetearADatosDemo: () => {
        set({
          simulaciones: [
            {
              id: 'demo-1',
              folioSimulacion: 'SIM-2025-000001',
              fecha: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
              fechaVigencia: calcularFechaVigencia(new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)),
              status: 'enviada',
              cliente: {
                nombre: 'Juan Pérez García',
                rangoEdad: '33-37',
                rangoIngresos: '25-30K',
                tipoIngreso: 'Comprobable 100%'
              },
              terreno: {
                loteSeleccionado: 'Lote A-05',
                precio: 650000,
                area: 200,
                zona: 'Premium'
              },
              credito: {
                plazoAnios: 3,
                frecuenciaPago: 'Mensual',
                tipoCredito: 'De la empresa',
                enganchePorcentaje: 20
              },
              resultado: {
                totalAPagar: 750000,
                pagoMensual: 18500,
                nivelRiesgo: 'Riesgo Bajo',
                tasaInteres: 0.08
              },
              metadata: {
                creadoPor: 'demo-user'
              }
            },
            {
              id: 'demo-2',
              folioSimulacion: 'SIM-2025-000002',
              fecha: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
              fechaVigencia: calcularFechaVigencia(new Date(Date.now() - 5 * 24 * 60 * 60 * 1000)),
              status: 'aprobada',
              cliente: {
                nombre: 'María López Hernández',
                rangoEdad: '28-32',
                rangoIngresos: '30-40K',
                tipoIngreso: 'Comprobable 100%'
              },
              terreno: {
                loteSeleccionado: 'Lote B-12',
                precio: 650000,
                area: 180,
                zona: 'Intermedia'
              },
              credito: {
                plazoAnios: 4,
                frecuenciaPago: 'Mensual',
                tipoCredito: 'INFONAVIT',
                enganchePorcentaje: 30
              },
              resultado: {
                totalAPagar: 680000,
                pagoMensual: 14500,
                nivelRiesgo: 'Riesgo Mínimo',
                tasaInteres: 0.06
              },
              metadata: {
                creadoPor: 'demo-user'
              }
            },
            {
              id: 'demo-3',
              folioSimulacion: 'SIM-2025-000003',
              fecha: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
              fechaVigencia: calcularFechaVigencia(new Date(Date.now() - 10 * 24 * 60 * 60 * 1000)),
              status: 'borrador',
              cliente: {
                nombre: 'Carlos Ramírez Torres',
                rangoEdad: '38-42',
                rangoIngresos: '20-25K',
                tipoIngreso: 'Comprobable 80%'
              },
              terreno: {
                loteSeleccionado: 'Lote C-08',
                precio: 650000,
                area: 220,
                zona: 'Estándar'
              },
              credito: {
                plazoAnios: 5,
                frecuenciaPago: 'Mensual',
                tipoCredito: 'Hipotecario',
                enganchePorcentaje: 15
              },
              resultado: {
                totalAPagar: 850000,
                pagoMensual: 15200,
                nivelRiesgo: 'Riesgo Medio',
                tasaInteres: 0.11
              },
              metadata: {
                creadoPor: 'demo-user'
              }
            }
          ]
        })
        alert('✅ Store reseteado a datos de ejemplo')
      },
    }),
    {
      name: 'simulaciones-storage', // nombre en localStorage
      version: 1,
    }
  )
)
