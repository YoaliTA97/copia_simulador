/**
 * Google Analytics 4 - Eventos Personalizados
 * Funciones helper para tracking de conversiones y engagement
 */

/**
 * Track cuando un usuario inicia una simulación
 * @param {string} terrainId - ID del terreno seleccionado
 */
export const trackSimulacionIniciada = (terrainId = null) => {
  if (window.gtag) {
    window.gtag('event', 'simulacion_iniciada', {
      event_category: 'engagement',
      event_label: 'Wizard Started',
      terrain_id: terrainId,
      value: 1,
    })
  }
}

/**
 * Track progreso en el wizard de simulación
 * @param {number} step - Número de paso (1, 2, 3)
 * @param {object} data - Datos del paso
 */
export const trackWizardStepCompleted = (step, data = {}) => {
  if (window.gtag) {
    window.gtag('event', 'wizard_step_completed', {
      event_category: 'engagement',
      event_label: `Step ${step} Completed`,
      step_number: step,
      ...data,
    })
  }
}

/**
 * Track cuando se completa una simulación
 * @param {object} simulation - Datos de la simulación
 */
export const trackSimulacionCompletada = (simulation) => {
  if (window.gtag) {
    window.gtag('event', 'simulacion_completada', {
      event_category: 'conversion',
      event_label: 'Simulation Completed',
      folio: simulation.folio,
      monto_credito: simulation.montoCredito,
      plazo_meses: simulation.plazoMeses,
      score_riesgo: simulation.scoreRiesgo,
      value: 5, // Valor de conversión
    })
  }
}

/**
 * Track cuando se descarga un PDF
 * @param {string} folio - Folio de la simulación
 * @param {string} type - Tipo de documento (pdf, excel)
 */
export const trackDocumentoDescargado = (folio, type = 'pdf') => {
  if (window.gtag) {
    window.gtag('event', 'documento_descargado', {
      event_category: 'conversion',
      event_label: `${type.toUpperCase()} Downloaded`,
      folio: folio,
      document_type: type,
      value: 3,
    })
  }
}

/**
 * Track cuando se agenda una demo
 * @param {string} source - Fuente del clic (hero, pricing, final_cta)
 */
export const trackDemoAgendada = (source = 'unknown') => {
  if (window.gtag) {
    window.gtag('event', 'demo_agendada', {
      event_category: 'conversion',
      event_label: 'Demo Scheduled',
      source: source,
      value: 10, // Alta conversión
    })
  }
}

/**
 * Track login exitoso
 * @param {string} method - Método de login (email, google)
 */
export const trackLoginExitoso = (method = 'email') => {
  if (window.gtag) {
    window.gtag('event', 'login', {
      method: method,
    })
  }
}

/**
 * Track cuando se crea una cuenta
 * @param {string} method - Método de registro (email, google)
 */
export const trackRegistroExitoso = (method = 'email') => {
  if (window.gtag) {
    window.gtag('event', 'sign_up', {
      method: method,
    })
  }
}

/**
 * Track cuando se visualiza el manual de usuario
 */
export const trackManualViewed = () => {
  if (window.gtag) {
    window.gtag('event', 'manual_viewed', {
      event_category: 'engagement',
      event_label: 'User Manual Viewed',
    })
  }
}

/**
 * Track cuando se comparte una simulación
 * @param {string} platform - Plataforma de compartir (whatsapp, email, link)
 */
export const trackSimulacionCompartida = (platform) => {
  if (window.gtag) {
    window.gtag('event', 'share', {
      method: platform,
      content_type: 'simulation',
      item_id: 'datalpine_simulation',
    })
  }
}

/**
 * Track error crítico en la aplicación
 * @param {string} errorMessage - Mensaje de error
 * @param {boolean} fatal - Si el error es fatal
 */
export const trackError = (errorMessage, fatal = false) => {
  if (window.gtag) {
    window.gtag('event', 'exception', {
      description: errorMessage,
      fatal: fatal,
    })
  }
}

/**
 * Track tiempo en página (engagement)
 * @param {number} seconds - Segundos en la página
 */
export const trackTimeOnPage = (seconds) => {
  if (window.gtag && seconds >= 30) {
    window.gtag('event', 'time_on_page', {
      event_category: 'engagement',
      event_label: 'User Engaged',
      value: Math.floor(seconds),
    })
  }
}
