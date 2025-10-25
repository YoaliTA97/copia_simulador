import React from 'react'
import ServicioGuideTemplate from './ServicioGuideTemplate'
import { Award } from 'lucide-react'

/**
 * AlpineDashboardGuide - Guía completa para Alpine Dashboard
 */

const AlpineDashboardGuide = ({ onNavigate }) => {

  const steps = [
    {
      titulo: 'Workshop de Definición de KPIs',
      descripcion: 'Sesión de 2-3 horas con tu equipo para definir qué métricas son críticas para tu negocio: ventas, absorción, margen, flujo de caja, ROI, etc. Priorizamos los 15-20 KPIs más importantes.',
      timing: '1 día',
      tips: [
        'Identifica KPIs críticos por área (ventas, operaciones, finanzas)',
        'Define frecuencia de actualización (diaria, semanal, mensual)',
        'Clarifica quién necesita acceso al dashboard'
      ],
      icon: 'Target',
      color: 'teseo'
    },
    {
      titulo: 'Integración de Fuentes de Datos',
      descripcion: 'Conectamos tus sistemas existentes: CRM de ventas, ERP de construcción, contabilidad, presupuestos. Si no tienes sistemas, creamos plantillas en Excel para captura de data.',
      timing: '3-5 días',
      tips: [
        'APIs de sistemas existentes (si aplica)',
        'Templates Excel para captura manual',
        'Conexión con bases de datos propietarias'
      ],
      icon: 'Database',
      color: 'tech'
    },
    {
      titulo: 'Diseño de Dashboard',
      descripcion: 'Diseñamos interfaz con gráficas, KPIs, y alertas. Usamos Tableau, Power BI, o web app custom según tu preferencia y presupuesto. Incluye versión móvil.',
      timing: '5-7 días',
      tips: [
        'Vista ejecutiva (10-12 KPIs principales)',
        'Vistas por área (ventas, operaciones, finanzas)',
        'Alertas automáticas (absorción baja, sobrecostos)',
        'Versión móvil responsive'
      ],
      icon: 'CheckCircle',
      color: 'success'
    },
    {
      titulo: 'Desarrollo y Testing',
      descripcion: 'Desarrollamos el dashboard, integramos fuentes de datos, y testeamos con data histórica. Validamos que los cálculos sean correctos y las alertas funcionen.',
      timing: '7-10 días',
      tips: [
        'Desarrollo de dashboard (Tableau/Power BI/Web)',
        'Testing con data histórica',
        'Validación de cálculos y alertas',
        'Pruebas de performance'
      ],
      icon: 'TrendingUp',
      color: 'teseo'
    },
    {
      titulo: 'Capacitación de Equipo',
      descripcion: 'Sesión de 3 horas con tu equipo para capacitar en uso del dashboard, interpretación de KPIs, y protocolo de actualizaciones. Incluye manual de usuario.',
      timing: '1 día',
      tips: [
        'Tutorial de uso (navegación, filtros, exportación)',
        'Interpretación de KPIs y alertas',
        'Protocolo de actualización de data',
        'Manual de usuario en PDF'
      ],
      icon: 'Award',
      color: 'teseo'
    },
    {
      titulo: 'Lanzamiento y Soporte',
      descripcion: 'Lanzamos el dashboard en producción. Incluye 90 días de soporte para ajustes, nuevos KPIs, o correcciones. Después de 90 días, ofrecemos mantenimiento mensual opcional.',
      timing: '1 día',
      tips: [
        'Deploy en producción',
        'Soporte 90 días incluido',
        'Ajustes y nuevos KPIs sin costo (primeros 90 días)',
        'Plan de mantenimiento mensual opcional'
      ],
      icon: 'Shield',
      color: 'success'
    }
  ]

  const methodology = {
    title: 'Arquitectura del Dashboard',
    subtitle: 'ETL + Visualización + Alertas para monitorear tu proyecto en tiempo real',
    dataTitle: 'Fuentes de Datos',
    dataDescription: 'Integramos todas tus fuentes de datos en un solo lugar para visibilidad completa del proyecto.',
    dataSources: [
      'CRM de Ventas: Leads, conversiones, ventas cerradas, pipeline',
      'ERP de Construcción: Avance de obra, costos reales vs presupuesto',
      'Contabilidad: Flujos de caja, egresos, ingresos, cuentas por cobrar',
      'Presupuestos: Plan vs real (ventas, costos, calendario)',
      'Modelo Financiero: TIR, VPN, ROI proyectados vs reales',
      'Bases de Datos Propietarias: Data histórica, benchmarks',
      'Data Externa: Tasas de interés, inflación, mercado inmobiliario'
    ],
    modelTitle: 'KPIs Típicos',
    modelDescription: 'Estos son los KPIs más comunes que nuestros clientes monitorean. Personalizamos según tus necesidades.',
    techniques: [
      'Ventas: Unidades vendidas, ingreso acumulado, precio promedio, descuento promedio',
      'Absorción: Velocidad de venta (unidades/mes), inventario disponible, meses de inventario',
      'Margen: Margen bruto, margen neto, margen por tipología',
      'Construcción: Avance físico vs calendario, costo real vs presupuesto, % completado',
      'Financiero: Flujo de caja acumulado, TIR real vs proyectada, ROI parcial',
      'Marketing: Tráfico a sala de ventas, conversión, costo por lead, CAC',
      'Alertas: Absorción <50% del plan, sobrecostos >10%, flujo de caja negativo'
    ],
    precision: {
      description: 'Los dashboards se actualizan en tiempo real (si hay conexión API) o semanalmente (si es carga manual).',
      metrics: [
        { value: 'Tiempo Real', label: 'Actualización (API)', description: 'Con APIs, el dashboard se actualiza automáticamente cada hora' },
        { value: 'Semanal', label: 'Actualización (Manual)', description: 'Sin APIs, el equipo actualiza data semanalmente vía Excel upload' },
        { value: '100% Custom', label: 'Personalización', description: 'Dashboard completamente personalizado a tus KPIs y marca' }
      ]
    }
  }

  const exampleReports = [
    {
      title: 'Vista Ejecutiva (C-Level)',
      description: 'Dashboard principal con 10-12 KPIs más importantes. Diseñado para CEO/CFO que necesitan visibilidad rápida del estado del proyecto.',
      chartComponent: (
        <div className="bg-industrial-900/50 rounded-xl p-8 border border-industrial-700/50 min-h-[400px]">
          <h4 className="text-2xl font-bold text-white mb-8 text-center">Vista Ejecutiva - Dashboard Principal</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { label: 'Unidades Vendidas', value: '142/260', color: 'success', percent: '55%' },
              { label: 'Ingresos Acumulados', value: '$387M', color: 'teseo', percent: '62%' },
              { label: 'TIR Real', value: '23.5%', color: 'tech', percent: '+1.5 vs Plan' },
              { label: 'Avance Físico', value: '68%', color: 'warning', percent: '-2% vs Plan' }
            ].map((kpi, index) => (
              <div key={index} className="bg-industrial-800/50 rounded-lg p-4 border border-industrial-700/50">
                <div className="text-xs text-industrial-400 mb-1">{kpi.label}</div>
                <div className={`text-2xl font-bold text-${kpi.color}-400 mb-1`}>{kpi.value}</div>
                <div className="text-xs text-industrial-500">{kpi.percent}</div>
              </div>
            ))}
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-industrial-800/30 rounded-lg p-4">
              <h5 className="text-sm font-bold text-white mb-3">Absorción Mensual</h5>
              <div className="h-32 flex items-end justify-between gap-2">
                {[12, 18, 15, 14, 11, 9].map((value, i) => (
                  <div key={i} className="flex-1 bg-gradient-to-t from-teseo-500 to-tech-500 rounded-t" style={{ height: `${value * 5}%` }}></div>
                ))}
              </div>
              <div className="flex justify-between text-xs text-industrial-500 mt-2">
                <span>Ene</span>
                <span>Feb</span>
                <span>Mar</span>
                <span>Abr</span>
                <span>May</span>
                <span>Jun</span>
              </div>
            </div>
            <div className="bg-industrial-800/30 rounded-lg p-4">
              <h5 className="text-sm font-bold text-white mb-3">Flujo de Caja</h5>
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-industrial-400">Ingresos</span>
                  <span className="text-success-400 font-semibold">+$42.5M</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-industrial-400">Egresos</span>
                  <span className="text-error-400 font-semibold">-$38.2M</span>
                </div>
                <div className="h-px bg-industrial-700 my-2"></div>
                <div className="flex justify-between text-sm">
                  <span className="text-white font-bold">Saldo</span>
                  <span className="text-teseo-400 font-bold">+$4.3M</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      ),
      insights: [
        {
          title: 'Proyecto en Verde',
          description: 'Todas las métricas clave están en rango: 55% vendido, TIR 1.5pp arriba del plan, flujo de caja positivo. Solo avance físico -2% requiere atención.'
        },
        {
          title: 'Alerta: Absorción Desacelerando',
          description: 'Absorción mensual cayó de 18 unidades en febrero a 9 en junio. Dashboard alerta para revisar estrategia de ventas o pricing.'
        }
      ]
    },
    {
      title: 'Vista de Ventas',
      description: 'Dashboard detallado para Director de Ventas. Incluye pipeline, conversión, descuentos, y performance por tipología y vendedor.',
      chartComponent: (
        <div className="bg-industrial-900/50 rounded-xl p-8 border border-industrial-700/50 min-h-[400px]">
          <h4 className="text-xl font-bold text-white mb-6 text-center">Dashboard de Ventas</h4>
          <div className="grid md:grid-cols-3 gap-6 mb-6">
            <div>
              <div className="text-xs text-industrial-400 mb-2">Pipeline (Prospectos)</div>
              <div className="text-3xl font-bold text-tech-400">187</div>
              <div className="text-xs text-success-400">+12% vs mes anterior</div>
            </div>
            <div>
              <div className="text-xs text-industrial-400 mb-2">Tasa de Conversión</div>
              <div className="text-3xl font-bold text-teseo-400">18.5%</div>
              <div className="text-xs text-warning-400">-2.3pp vs objetivo</div>
            </div>
            <div>
              <div className="text-xs text-industrial-400 mb-2">Descuento Promedio</div>
              <div className="text-3xl font-bold text-warning-400">4.2%</div>
              <div className="text-xs text-error-400">+0.8pp vs mes anterior</div>
            </div>
          </div>
          <div className="bg-industrial-800/30 rounded-lg p-4">
            <h5 className="text-sm font-bold text-white mb-3">Ventas por Tipología (Último Mes)</h5>
            <div className="space-y-3">
              {[
                { tipo: '2 Rec', vendidas: 5, meta: 8, precio: '$2.85M' },
                { tipo: '3 Rec', vendidas: 3, meta: 4, precio: '$3.45M' },
                { tipo: 'PH', vendidas: 1, meta: 1, precio: '$4.80M' }
              ].map((item, i) => (
                <div key={i}>
                  <div className="flex justify-between text-xs text-industrial-300 mb-1">
                    <span>{item.tipo}</span>
                    <span>{item.vendidas}/{item.meta} (Meta) | {item.precio} promedio</span>
                  </div>
                  <div className="w-full bg-industrial-800 rounded-full h-2">
                    <div
                      className={`${item.vendidas >= item.meta ? 'bg-success-500' : 'bg-warning-500'} h-2 rounded-full`}
                      style={{ width: `${(item.vendidas / item.meta) * 100}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ),
      insights: [
        {
          title: 'Conversión Bajo Objetivo',
          description: 'Conversión de 18.5% está 2.3pp bajo el objetivo de 20.8%. Revisar calidad de leads, pricing, o scripts de venta.'
        },
        {
          title: 'Descuentos Creciendo',
          description: 'Descuento promedio subió de 3.4% a 4.2%. ¿Presión por cerrar ventas o clientes con menor poder adquisitivo? Investigar.'
        }
      ]
    },
    {
      title: 'Vista de Construcción',
      description: 'Dashboard para Director de Obra. Avance físico vs calendario, costos reales vs presupuesto, y alertas de sobrecostos o retrasos.',
      chartComponent: (
        <div className="bg-industrial-900/50 rounded-xl p-8 border border-industrial-700/50 min-h-[400px]">
          <h4 className="text-xl font-bold text-white mb-6 text-center">Dashboard de Construcción</h4>
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="bg-industrial-800/30 rounded-lg p-4">
              <h5 className="text-sm font-bold text-white mb-3">Avance Físico vs Calendario</h5>
              <div className="mb-4">
                <div className="flex justify-between text-xs text-industrial-400 mb-1">
                  <span>Real</span>
                  <span>68%</span>
                </div>
                <div className="w-full bg-industrial-800 rounded-full h-3">
                  <div className="bg-gradient-to-r from-teseo-500 to-tech-500 h-3 rounded-full" style={{ width: '68%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs text-industrial-400 mb-1">
                  <span>Planeado</span>
                  <span>70%</span>
                </div>
                <div className="w-full bg-industrial-800 rounded-full h-3">
                  <div className="bg-industrial-600 h-3 rounded-full" style={{ width: '70%' }}></div>
                </div>
              </div>
              <div className="mt-3 text-xs text-warning-400 font-semibold">
                ⚠️ Atraso de 2% - Revisar cronograma
              </div>
            </div>
            <div className="bg-industrial-800/30 rounded-lg p-4">
              <h5 className="text-sm font-bold text-white mb-3">Costo Real vs Presupuesto</h5>
              <div className="space-y-3">
                {[
                  { partida: 'Estructura', real: 28.5, presupuesto: 27.2, status: 'over' },
                  { partida: 'Acabados', real: 18.3, presupuesto: 19.0, status: 'ok' },
                  { partida: 'Instalaciones', real: 12.1, presupuesto: 12.5, status: 'ok' }
                ].map((item, i) => (
                  <div key={i} className="text-xs">
                    <div className="flex justify-between text-industrial-300 mb-1">
                      <span>{item.partida}</span>
                      <span className={item.status === 'over' ? 'text-error-400' : 'text-success-400'}>
                        ${item.real}M / ${item.presupuesto}M
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 text-xs text-error-400 font-semibold">
                ⚠️ Estructura +4.8% sobre presupuesto
              </div>
            </div>
          </div>
        </div>
      ),
      insights: [
        {
          title: 'Atraso Menor en Cronograma',
          description: 'Avance físico 68% vs 70% planeado. Atraso de 2% es manejable pero requiere atención para no escalar.'
        },
        {
          title: 'Sobrecosto en Estructura',
          description: 'Estructura tiene sobrecosto de 4.8% ($1.3M). Investigar causas: ¿ajuste de diseño, alza de materiales, ineficiencia?'
        }
      ]
    }
  ]

  const deliverables = [
    {
      title: 'Dashboard Interactivo',
      descripcion: 'Dashboard web o en Tableau/Power BI con 15-20 KPIs personalizados, gráficas, y alertas. Acceso desde cualquier dispositivo.',
      icon: 'Target',
      color: 'teseo',
      details: [
        'Vista ejecutiva (C-Level)',
        'Vistas por área (ventas, construcción, finanzas)',
        'Filtros interactivos (fecha, tipología, vendedor)',
        'Exportación a PDF y Excel',
        'Acceso por roles (admin, ejecutivo, analista)',
        'Versión móvil responsive'
      ]
    },
    {
      title: 'Sistema de Alertas',
      descripcion: 'Alertas automáticas por email o WhatsApp cuando un KPI sale de rango (ej: absorción <50% del plan).',
      icon: 'Shield',
      color: 'success',
      details: [
        'Alertas configurables por KPI',
        'Envío por email o WhatsApp',
        'Frecuencia ajustable (diaria, semanal)',
        'Destinatarios por rol'
      ]
    },
    {
      title: 'Manual de Usuario',
      descripcion: 'Documento PDF de 15-20 páginas con instrucciones de uso, interpretación de KPIs, y protocolo de actualización.',
      icon: 'FileText',
      color: 'tech'
    },
    {
      title: 'Templates de Carga',
      descripcion: 'Si no hay APIs, proporcionamos templates Excel para que tu equipo cargue data semanalmente.',
      icon: 'Database',
      color: 'tech'
    },
    {
      title: 'Capacitación de 3 Horas',
      descripcion: 'Sesión presencial o remota para capacitar a tu equipo en uso del dashboard.',
      icon: 'Award',
      color: 'teseo'
    },
    {
      title: 'Soporte 90 Días',
      descripcion: 'Acceso al equipo técnico por 90 días (vs 30-60 en otros servicios) para ajustes, nuevos KPIs, o correcciones.',
      icon: 'CheckCircle',
      color: 'success',
      details: [
        'Respuesta <48h por email',
        'Ajustes de KPIs y gráficas',
        'Nuevas vistas o reportes',
        'Corrección de bugs',
        'Plan de mantenimiento mensual post-90 días (opcional)'
      ]
    }
  ]

  const tips = [
    {
      title: 'Define KPIs ANTES de empezar',
      description: 'El dashboard es tan bueno como los KPIs que mide. Dedica tiempo al workshop inicial para definir qué es realmente crítico para tu negocio.'
    },
    {
      title: 'Menos es más',
      description: 'No pongas 50 KPIs en el dashboard. Enfócate en los 15-20 más importantes. Un dashboard sobrecargado no se usa.'
    },
    {
      title: 'Actualiza religiosamente',
      description: 'Si no actualizas la data, el dashboard pierde valor rápido. Asigna responsables y frecuencia de actualización ANTES del lanzamiento.'
    },
    {
      title: 'Usa alertas para gestionar por excepción',
      description: 'Configura alertas para KPIs críticos. Si todo está en rango, no necesitas revisar el dashboard diario. Las alertas te avisan cuando algo sale mal.'
    },
    {
      title: 'Integra con sistemas existentes',
      description: 'Si tienes CRM o ERP, integra vía API para actualización automática. Reduce carga operativa y errores humanos.'
    },
    {
      title: 'Itera el dashboard',
      description: 'El dashboard v1.0 nunca es perfecto. Úsalo 2-3 meses, identifica qué falta o sobra, y ajusta. Soporte 90 días te permite iterar sin costo.'
    }
  ]

  const pricing = {
    range: '$120K - $180K MXN',
    description: 'Inversión única + mantenimiento mensual opcional (desde $8K/mes).',
    timeline: '20-30 días hábiles',
    includes: [
      'Dashboard interactivo (Tableau/Power BI/Web)',
      'Sistema de alertas automáticas',
      'Manual de usuario',
      'Templates de carga (si aplica)',
      'Capacitación de 3 horas',
      'Soporte 90 días (vs 30-60 en otros servicios)',
      'Hosting por 12 meses incluido (si es web app)'
    ]
  }

  return (
    <ServicioGuideTemplate
      onNavigate={onNavigate}
      serviceName="Alpine Dashboard"
      tagline="Monitorea tu proyecto en tiempo real. KPIs, alertas, y visibilidad 360°."
      description="Dashboard personalizado para monitorear tu proyecto inmobiliario: ventas, construcción, finanzas, y operaciones. 15-20 KPIs clave, alertas automáticas, y acceso desde cualquier dispositivo. Gestiona tu proyecto con data, no con intuición."
      heroGradient="from-teseo-500/20 to-tech-500/20"
      icon={Award}
      steps={steps}
      methodology={methodology}
      exampleReports={exampleReports}
      deliverables={deliverables}
      tips={tips}
      pricing={pricing}
      ctaText="Solicitar Alpine Dashboard"
      ctaLink="https://wa.me/5218116689405?text=Hola,%20me%20interesa%20contratar%20"
    />
  )
}

export default AlpineDashboardGuide
