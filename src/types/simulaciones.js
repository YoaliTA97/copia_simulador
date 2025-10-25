/**
 * Tipos para el Sistema de Gestión de Simulaciones de Crédito
 * Similar al sistema de Cotizaciones CAYCO/Miracle
 */

/**
 * Estados posibles de una simulación
 * @typedef {'borrador' | 'enviada' | 'aprobada' | 'rechazada' | 'expirada'} SimulacionStatus
 */

/**
 * @typedef {Object} ClienteSimulacion
 * @property {string} nombre - Nombre completo del cliente
 * @property {string} telefono - Teléfono de contacto
 * @property {string} email - Email del cliente
 * @property {string} ciudad - Ciudad de origen
 * @property {string} [agenteInmobiliario] - Nombre del agente (opcional)
 */

/**
 * @typedef {Object} TerrenoSimulacion
 * @property {string} [loteSeleccionado] - Código del lote (ej: "L21 MZA15")
 * @property {number} precio - Precio del terreno
 * @property {string} zona - Zona del lote (Premium, Intermedia, Estándar)
 * @property {number} area - Área en m²
 */

/**
 * @typedef {Object} CreditoSimulacion
 * @property {number} enganche - Monto del enganche
 * @property {number} enganchePorcentaje - Porcentaje del enganche
 * @property {number} plazo - Plazo en años
 * @property {string} frecuenciaPago - Frecuencia de pago (Mensual, Bimestral, Anual)
 * @property {string} tipoCredito - Tipo de crédito
 */

/**
 * @typedef {Object} ResultadoSimulacion
 * @property {number} pagoMensual - Pago periódico
 * @property {number} totalAPagar - Total a pagar
 * @property {number} totalIntereses - Total de intereses
 * @property {number} tasaInteres - Tasa de interés anual
 * @property {string} nivelRiesgo - Nivel de riesgo (Riesgo Mínimo, Bajo, Medio, Alto, Crítico)
 * @property {number} puntajeRiesgo - Puntaje de riesgo calculado
 */

/**
 * @typedef {Object} MetadataSimulacion
 * @property {string} creadoPor - ID del usuario que creó la simulación
 * @property {string} [modificadoPor] - ID del último usuario que modificó
 * @property {Date} [ultimaModificacion] - Fecha de última modificación
 */

/**
 * @typedef {Object} SimulacionGuardada
 * @property {string} id - ID único de la simulación
 * @property {string} folioSimulacion - Folio único (ej: "SIM-2025-001234")
 * @property {Date} fecha - Fecha de creación
 * @property {Date} fechaVigencia - Fecha de vigencia (30 días desde creación)
 * @property {SimulacionStatus} status - Estado actual de la simulación
 * @property {ClienteSimulacion} cliente - Datos del cliente
 * @property {TerrenoSimulacion} terreno - Datos del terreno
 * @property {CreditoSimulacion} credito - Condiciones del crédito
 * @property {ResultadoSimulacion} resultado - Resultados calculados
 * @property {MetadataSimulacion} metadata - Metadata de la simulación
 */

/**
 * @typedef {Object} EstadisticasSimulaciones
 * @property {number} total - Total de simulaciones
 * @property {number} borradores - Simulaciones en borrador
 * @property {number} enviadas - Simulaciones enviadas
 * @property {number} aprobadas - Simulaciones aprobadas
 * @property {number} rechazadas - Simulaciones rechazadas
 * @property {number} expiradas - Simulaciones expiradas
 * @property {number} totalMonto - Monto total de todas las simulaciones
 */

export {}
