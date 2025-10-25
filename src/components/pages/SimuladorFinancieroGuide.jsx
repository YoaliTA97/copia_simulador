import React from 'react'
import ServicioGuideTemplate from './ServicioGuideTemplate'
import { Calculator } from 'lucide-react'

/**
 * SimuladorFinancieroGuide - Guía completa para Simulador Financiero
 */

const SimuladorFinancieroGuide = ({ onNavigate }) => {

  const steps = [
    {
      titulo: 'Recolección de Inputs del Proyecto',
      descripcion: 'Reunimos toda la información financiera: costo de terreno, construcción, ventas proyectadas, estructura de financiamiento, calendario de obra, y supuestos de absorción.',
      timing: '1-2 días',
      tips: [
        'Presupuesto detallado de construcción',
        'Estructura de financiamiento (equity, deuda, preventa)',
        'Calendario de obra (cronograma de desembolsos)'
      ],
      icon: 'FileText',
      color: 'teseo'
    },
    {
      titulo: 'Construcción del Modelo Financiero',
      descripcion: 'Construimos modelo en Excel con flujos de caja mensuales, estructura de capital, costos de financiamiento, y cálculo de métricas (TIR, VPN, ROI, payback). Incluye sensibilidad a variables clave.',
      timing: '4-5 días',
      tips: [
        'Flujos de caja mensuales (ingresos, egresos, saldo)',
        'Estructura de capital y costos de financiamiento',
        'Cálculo de TIR, VPN, ROI, payback, múltiplo'
      ],
      icon: 'Database',
      color: 'tech'
    },
    {
      titulo: 'Análisis de Sensibilidad',
      descripcion: 'Simulamos 1,000+ escenarios variando precio de venta, absorción, costos de construcción, y tasas de interés. Identificamos variables críticas y bandas de confianza para TIR y VPN.',
      timing: '3-4 días',
      tips: [
        'Monte Carlo: 1K+ iteraciones',
        'Variables: precio, absorción, costos, tasas',
        'Distribución de probabilidad de TIR y VPN'
      ],
      icon: 'TrendingUp',
      color: 'teseo'
    },
    {
      titulo: 'Análisis de Riesgos',
      descripcion: 'Identificamos riesgos financieros clave: absorción lenta, sobrecostos, incremento de tasas, retrasos de obra. Cuantificamos impacto en TIR/VPN y proponemos estrategias de mitigación.',
      timing: '2-3 días',
      tips: [
        'Matriz de riesgos (probabilidad x impacto)',
        'Cuantificación de impacto en TIR/VPN',
        'Estrategias de mitigación'
      ],
      icon: 'Shield',
      color: 'success'
    },
    {
      titulo: 'Optimización del Proyecto',
      descripcion: 'Proponemos ajustes para mejorar retorno: cambios en mix, precio, calendario de preventa, estructura de financiamiento. Comparamos escenario base vs optimizado.',
      timing: '2-3 días',
      tips: [
        'Optimización de mix y precios',
        'Ajuste de calendario de preventa',
        'Reestructuración de financiamiento'
      ],
      icon: 'Target',
      color: 'tech'
    },
    {
      titulo: 'Entrega y Capacitación',
      descripcion: 'Modelo en Excel editable, reporte PDF con análisis completo, y sesión de capacitación (2 horas) para que tu equipo pueda actualizar supuestos y usar el modelo de forma autónoma.',
      timing: '1 día',
      tips: [
        'Modelo Excel completamente editable',
        'Reporte PDF con análisis detallado',
        'Capacitación de 2 horas para tu equipo'
      ],
      icon: 'Award',
      color: 'teseo'
    }
  ]

  const methodology = {
    title: 'Metodología del Simulador',
    subtitle: 'Modelado financiero riguroso + Monte Carlo para evaluar viabilidad y riesgos',
    dataTitle: 'Componentes del Modelo',
    dataDescription: 'El simulador integra todos los flujos de caja del proyecto desde adquisición de terreno hasta entrega final.',
    dataSources: [
      'Flujos de Ingresos: Preventa, ventas durante obra, ventas post-entrega',
      'Flujos de Egresos: Terreno, construcción, permisos, marketing, admin, financieros',
      'Estructura de Capital: Equity, deuda bancaria, crédito puente, preventa',
      'Calendario de Obra: Cronograma de construcción y desembolsos',
      'Supuestos de Absorción: Velocidad de venta mensual por tipología',
      'Tasas de Descuento: WACC, costo de equity, costo de deuda',
      'Inflación y Variables Macroeconómicas'
    ],
    modelTitle: 'Métricas Calculadas',
    modelDescription: 'El simulador calcula todas las métricas financieras que necesitas para evaluar el proyecto.',
    techniques: [
      'TIR (Tasa Interna de Retorno): Rendimiento anualizado del proyecto',
      'VPN (Valor Presente Neto): Valor del proyecto descontado a hoy',
      'ROI (Return on Investment): Retorno sobre equity invertido',
      'Payback: Tiempo en recuperar la inversión inicial',
      'Múltiplo sobre Equity: Cuántas veces multiplicas tu inversión',
      'Flujo de Caja Libre: Efectivo disponible después de obligaciones',
      'Análisis de Sensibilidad: Cómo cambian métricas al variar supuestos'
    ],
    precision: {
      description: 'Validamos el modelo con backtesting de proyectos históricos y comparamos proyecciones vs resultados reales.',
      metrics: [
        { value: '<5% Error', label: 'TIR Proyectada vs Real', description: 'Error promedio <5% en proyección de TIR vs resultado real del proyecto' },
        { value: '95% Confianza', label: 'Intervalos Monte Carlo', description: 'Intervalos de confianza 95% para TIR y VPN con 10K iteraciones' },
        { value: '100% Aprobación', label: 'Financiamiento Bancario', description: 'Todos nuestros modelos han sido aprobados por comités de crédito bancarios' }
      ]
    }
  }

  const exampleReports = [
    {
      title: 'Flujo de Caja Mensual',
      description: 'Proyección de ingresos, egresos, y saldo de caja mes a mes durante toda la vida del proyecto. Identifica meses de máximo déficit (necesidad de financiamiento) y superávit.',
      chartComponent: (
        <div className="bg-industrial-900/50 rounded-xl p-8 border border-industrial-700/50 min-h-[400px] flex items-center justify-center">
          <div className="text-center text-industrial-500">
            <Calculator className="w-16 h-16 mx-auto mb-4 opacity-50" />
            <p>Gráfica de Flujo de Caja Mensual</p>
            <p className="text-sm mt-2">Ingresos (preventa + ventas) vs Egresos (construcción + financieros)</p>
          </div>
        </div>
      ),
      insights: [
        {
          title: 'Máximo Déficit en Mes 8',
          description: 'El proyecto requiere $45M de financiamiento en mes 8 (pico de construcción). Después, la preventa empieza a generar flujo positivo.'
        },
        {
          title: 'Break-even en Mes 14',
          description: 'El proyecto alcanza break-even (recupera inversión) en mes 14 con 60% de unidades vendidas. Resto es utilidad.'
        }
      ]
    },
    {
      title: 'Análisis de Sensibilidad (Tornado)',
      description: 'Identifica las variables que más impactan TIR/VPN. Útil para priorizar dónde enfocar esfuerzos (ej: si precio es lo más sensible, enfoca en estrategia de pricing).',
      chartComponent: (
        <div className="bg-industrial-900/50 rounded-xl p-8 border border-industrial-700/50 min-h-[400px]">
          <h4 className="text-lg font-bold text-white mb-6 text-center">Variables Más Sensibles (Impacto en TIR)</h4>
          <div className="space-y-4">
            {[
              { variable: 'Precio de Venta', impacto: '+/- 8.5 pp', sensibilidad: 95 },
              { variable: 'Absorción (velocidad)', impacto: '+/- 6.2 pp', sensibilidad: 72 },
              { variable: 'Costo de Construcción', impacto: '+/- 4.8 pp', sensibilidad: 55 },
              { variable: 'Tasa de Interés Crédito', impacto: '+/- 2.3 pp', sensibilidad: 28 },
              { variable: 'Costo de Terreno', impacto: '+/- 1.8 pp', sensibilidad: 21 }
            ].map((item, index) => (
              <div key={index}>
                <div className="flex justify-between text-sm text-industrial-300 mb-1">
                  <span>{item.variable}</span>
                  <span className="text-teseo-400 font-semibold">{item.impacto}</span>
                </div>
                <div className="w-full bg-industrial-800 rounded-full h-3">
                  <div
                    className="bg-gradient-to-r from-teseo-500 to-tech-500 h-3 rounded-full transition-all"
                    style={{ width: `${item.sensibilidad}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs text-industrial-500 mt-6 text-center">
            Interpretación: Una variación de 10% en Precio impacta TIR +/- 8.5 puntos porcentuales
          </p>
        </div>
      ),
      insights: [
        {
          title: 'Precio es la Palanca #1',
          description: 'Una variación de 10% en precio impacta TIR +/- 8.5 pp. Prioriza estrategia de pricing dinámico para maximizar ingresos.'
        },
        {
          title: 'Absorción = Variable Crítica',
          description: 'Si absorción es 20% más lenta, TIR cae 6.2 pp. Invierte en marketing y estrategias de venta agresivas.'
        }
      ]
    },
    {
      title: 'Distribución de Probabilidad (Monte Carlo)',
      description: 'Simulación de 10,000 escenarios con variables aleatorias. Muestra distribución de probabilidad de TIR y VPN. ¿Cuál es la probabilidad de que TIR sea > 20%?',
      chartComponent: (
        <div className="bg-industrial-900/50 rounded-xl p-8 border border-industrial-700/50 min-h-[400px]">
          <h4 className="text-lg font-bold text-white mb-6 text-center">Distribución de Probabilidad de TIR</h4>
          <div className="flex items-center justify-center mb-8">
            <svg viewBox="0 0 400 200" className="w-full max-w-md">
              {/* Bell curve approximation */}
              <path
                d="M 20 180 Q 50 150, 80 100 T 120 60 T 160 40 T 200 35 T 240 40 T 280 60 T 320 100 T 360 150 L 380 180 Z"
                fill="url(#gradient)"
                opacity="0.6"
              />
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" style={{ stopColor: '#00d4ff', stopOpacity: 0.8 }} />
                  <stop offset="100%" style={{ stopColor: '#00d4ff', stopOpacity: 0.2 }} />
                </linearGradient>
              </defs>
              {/* Vertical lines for percentiles */}
              <line x1="120" y1="60" x2="120" y2="180" stroke="#f59e0b" strokeWidth="2" strokeDasharray="4" />
              <line x1="200" y1="35" x2="200" y2="180" stroke="#22c55e" strokeWidth="3" />
              <line x1="280" y1="60" x2="280" y2="180" stroke="#f59e0b" strokeWidth="2" strokeDasharray="4" />
              {/* Labels */}
              <text x="120" y="195" fill="#f59e0b" fontSize="10" textAnchor="middle">P10: 16%</text>
              <text x="200" y="195" fill="#22c55e" fontSize="11" textAnchor="middle" fontWeight="bold">Esperado: 22%</text>
              <text x="280" y="195" fill="#f59e0b" fontSize="10" textAnchor="middle">P90: 28%</text>
            </svg>
          </div>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-warning-400">16%</div>
              <div className="text-xs text-industrial-400">Escenario Pesimista (P10)</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-success-400">22%</div>
              <div className="text-xs text-industrial-400">TIR Esperada (Mediana)</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-warning-400">28%</div>
              <div className="text-xs text-industrial-400">Escenario Optimista (P90)</div>
            </div>
          </div>
          <p className="text-xs text-industrial-500 mt-6 text-center">
            Probabilidad de TIR {">"} 20%: <span className="text-success-400 font-bold">78%</span>
          </p>
        </div>
      ),
      insights: [
        {
          title: '78% de Probabilidad de TIR > 20%',
          description: 'El proyecto tiene alta probabilidad de ser muy rentable. Incluso en escenario pesimista (P10), TIR es 16% - aceptable.'
        },
        {
          title: 'Banda de Confianza Estrecha',
          description: 'Rango P10-P90 es 16%-28% (12 pp). Banda relativamente estrecha indica proyecto con riesgo controlado.'
        }
      ]
    }
  ]

  const deliverables = [
    {
      title: 'Modelo en Excel Editable',
      description: 'Archivo Excel con modelo financiero completo. Edita supuestos y ve impacto en tiempo real. Incluye instrucciones y validaciones.',
      icon: 'Database',
      color: 'tech',
      details: [
        'Inputs editables con validaciones',
        'Flujos de caja mensuales automáticos',
        'Dashboard con KPIs (TIR, VPN, ROI, payback)',
        'Análisis de sensibilidad automatizado',
        'Simulación Monte Carlo con 10K iteraciones',
        'Gráficas dinámicas'
      ]
    },
    {
      title: 'Reporte PDF Analítico',
      description: '50-70 páginas con análisis completo, resultados, sensibilidad, riesgos, y recomendaciones.',
      icon: 'FileText',
      color: 'teseo',
      details: [
        'Executive Summary con KPIs clave',
        'Supuestos y metodología',
        'Resultados del modelo base',
        'Análisis de sensibilidad (tornado)',
        'Simulación Monte Carlo',
        'Análisis de riesgos y mitigaciones',
        'Recomendaciones de optimización'
      ]
    },
    {
      title: 'Presentación PPT para Inversionistas',
      description: '15-20 slides ejecutivos con resultados y argumentos de inversión. Listo para pitch a socios o bancos.',
      icon: 'Award',
      color: 'teseo',
      details: [
        'Resumen ejecutivo (2 slides)',
        'Supuestos clave (3 slides)',
        'Resultados financieros (5 slides)',
        'Análisis de sensibilidad y riesgos (4 slides)',
        'Conclusiones y recomendaciones (2 slides)'
      ]
    },
    {
      title: 'Sesión de Capacitación',
      description: 'Videollamada de 2 horas para explicar el modelo y capacitar a tu equipo en su uso y actualización.',
      icon: 'CheckCircle',
      color: 'success',
      details: [
        'Explicación de estructura del modelo (45 min)',
        'Tutorial de uso y edición (45 min)',
        'Q&A (30 min)'
      ]
    },
    {
      title: 'Soporte 60 Días',
      description: 'Acceso al equipo por 60 días para resolver dudas, actualizar supuestos, o hacer ajustes al modelo.',
      icon: 'Shield',
      color: 'success',
      details: [
        'Respuesta <24h por email o WhatsApp',
        '3 revisiones menores sin costo',
        'Actualizaciones de supuestos macro (tasas, inflación)'
      ]
    }
  ]

  const tips = [
    {
      title: 'Hazlo en fase de Pre-Desarrollo',
      description: 'El simulador es más útil ANTES de comprometer capital. Úsalo para evaluar si vale la pena proceder con el proyecto o cómo optimizarlo.'
    },
    {
      title: 'Sé conservador en supuestos',
      description: 'Es mejor proyectar TIR de 18% y lograr 22%, que proyectar 25% y lograr 20%. Usa supuestos conservadores (absorción lenta, costos altos) para evitar sorpresas.'
    },
    {
      title: 'Actualiza el modelo trimestralmente',
      description: 'El simulador no es "set it and forget it". Actualiza supuestos cada 3 meses con data real: ventas, costos, avance de obra. El modelo te alertará de desviaciones.'
    },
    {
      title: 'Usa el análisis de sensibilidad para priorizar',
      description: 'Si precio es la variable más sensible, enfoca en estrategia de pricing. Si es absorción, invierte en marketing. El análisis te dice dónde jugar.'
    },
    {
      title: 'Presenta el modelo al banco para financiamiento',
      description: 'Nuestros modelos son tan rigurosos que los comités de crédito bancarios los aprueban. Mejora tus posibilidades de obtener financiamiento.'
    },
    {
      title: 'Combínalo con Análisis de Mercado y Pricing',
      description: 'El simulador requiere inputs de precio y absorción. Si no tienes data confiable, contrata primero Análisis de Mercado + Pricing Dinámico para alimentar el simulador.'
    }
  ]

  const pricing = {
    range: '$50K - $75K MXN',
    description: 'Inversión única. El modelo te acompaña toda la vida del proyecto.',
    timeline: '10-14 días hábiles',
    includes: [
      'Modelo en Excel completamente editable',
      'Reporte PDF (50-70 páginas)',
      'Presentación PPT para inversionistas',
      'Capacitación de 2 horas',
      'Soporte 60 días (vs 30 en otros servicios)',
      '3 revisiones menores sin costo'
    ]
  }

  return (
    <ServicioGuideTemplate
      onNavigate={onNavigate}
      serviceName="Simulador Financiero de Proyecto"
      tagline="¿Tu proyecto es viable? TIR, VPN, ROI, flujos de caja, y análisis de riesgos."
      description="Modelo financiero completo en Excel para evaluar viabilidad de tu proyecto inmobiliario. Flujos de caja mensuales, cálculo de TIR/VPN/ROI, análisis de sensibilidad, simulación Monte Carlo, y optimización. Listo para presentar a inversionistas o bancos."
      heroGradient="from-tech-500/20 to-success-500/20"
      icon={Calculator}
      steps={steps}
      methodology={methodology}
      exampleReports={exampleReports}
      deliverables={deliverables}
      tips={tips}
      pricing={pricing}
      ctaText="Solicitar Simulador Financiero"
      ctaLink="https://wa.me/5218116689405?text=Hola,%20me%20interesa%20contratar%20"
    />
  )
}

export default SimuladorFinancieroGuide
