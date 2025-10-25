import React from 'react'
import ServicioGuideTemplate from './ServicioGuideTemplate'
import { Building2 } from 'lucide-react'
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts'

/**
 * DesarrolloProductoGuide - Guía completa para Desarrollo de Producto Inmobiliario desde cero
 */

const DesarrolloProductoGuide = ({ onNavigate }) => {

  // ============================================
  // DATA PARA GRÁFICAS DE EJEMPLO
  // ============================================

  const analisisContexto = [
    { factor: 'Ubicación', score: 85, benchmark: 70 },
    { factor: 'Competencia', score: 72, benchmark: 65 },
    { factor: 'Conectividad', score: 88, benchmark: 75 },
    { factor: 'Plusvalía', score: 78, benchmark: 68 },
    { factor: 'Normativa', score: 90, benchmark: 80 }
  ]

  const conceptoProducto = [
    { dimension: 'Ubicación', puntuacion: 90 },
    { dimension: 'Precio-Valor', puntuacion: 85 },
    { dimension: 'Amenidades', puntuacion: 75 },
    { dimension: 'Sustentabilidad', puntuacion: 70 },
    { dimension: 'Diseño', puntuacion: 80 },
    { dimension: 'Tecnología', puntuacion: 65 }
  ]

  const proyeccionAbsorcion = [
    { trimestre: 'T1', unidadesVendidas: 42, ingresoAcumulado: 63000 },
    { trimestre: 'T2', unidadesVendidas: 65, ingresoAcumulado: 160500 },
    { trimestre: 'T3', unidadesVendidas: 52, ingresoAcumulado: 238500 },
    { trimestre: 'T4', unidadesVendidas: 38, ingresoAcumulado: 295500 },
    { trimestre: 'T5', unidadesVendidas: 28, ingresoAcumulado: 337500 },
    { trimestre: 'T6', unidadesVendidas: 15, ingresoAcumulado: 360000 }
  ]

  // ============================================
  // COMPONENTES DE GRÁFICAS
  // ============================================

  const GraficaAnalisisContexto = () => (
    <ResponsiveContainer width="100%" height={400}>
      <BarChart data={analisisContexto}>
        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
        <XAxis dataKey="factor" stroke="#9ca3af" />
        <YAxis stroke="#9ca3af" />
        <Tooltip
          contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '8px' }}
          labelStyle={{ color: '#f9fafb' }}
        />
        <Legend />
        <Bar dataKey="score" fill="#8b5cf6" name="Tu Terreno" radius={[8, 8, 0, 0]} />
        <Bar dataKey="benchmark" fill="#6b7280" name="Benchmark Mercado" radius={[8, 8, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )

  const GraficaConceptoProducto = () => (
    <ResponsiveContainer width="100%" height={400}>
      <RadarChart data={conceptoProducto}>
        <PolarGrid stroke="#374151" />
        <PolarAngleAxis dataKey="dimension" stroke="#9ca3af" />
        <PolarRadiusAxis stroke="#9ca3af" />
        <Radar
          name="Producto Propuesto"
          dataKey="puntuacion"
          stroke="#8b5cf6"
          fill="#8b5cf6"
          fillOpacity={0.6}
        />
        <Tooltip
          contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '8px' }}
        />
      </RadarChart>
    </ResponsiveContainer>
  )

  const GraficaProyeccionAbsorcion = () => (
    <ResponsiveContainer width="100%" height={400}>
      <LineChart data={proyeccionAbsorcion}>
        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
        <XAxis dataKey="trimestre" stroke="#9ca3af" />
        <YAxis yAxisId="left" stroke="#9ca3af" />
        <YAxis yAxisId="right" orientation="right" stroke="#9ca3af" />
        <Tooltip
          contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '8px' }}
          labelStyle={{ color: '#f9fafb' }}
        />
        <Legend />
        <Line
          yAxisId="left"
          type="monotone"
          dataKey="unidadesVendidas"
          stroke="#00d4ff"
          strokeWidth={3}
          name="Unidades Vendidas"
        />
        <Line
          yAxisId="right"
          type="monotone"
          dataKey="ingresoAcumulado"
          stroke="#22c55e"
          strokeWidth={3}
          name="Ingreso Acumulado (K MXN)"
        />
      </LineChart>
    </ResponsiveContainer>
  )

  // ============================================
  // DATOS DEL SERVICIO
  // ============================================

  const steps = [
    {
      titulo: 'Análisis de Contexto Inicial',
      descripcion: 'Evaluación 360° del terreno: ubicación geográfica, análisis competitivo exhaustivo (15-25 desarrollos), normativa aplicable (uso de suelo, COS, CUS), análisis TOD (conectividad), y oportunidades de mercado. Identificamos ventanas de oportunidad y gaps no atendidos.',
      timing: '3-4 días',
      tips: [
        'Trae documentación completa del terreno (escrituras, uso de suelo)',
        'Define objetivos de negocio: ROI target, timeline, segmento objetivo',
        'Comparte visión y restricciones presupuestarias'
      ],
      icon: 'FileText',
      color: 'teseo'
    },
    {
      titulo: 'Research de Mercado y Tendencias',
      descripcion: 'Investigación profunda con 50+ fuentes: INEGI, CONAVI, base de 53K clientes potenciales, análisis de Pinterest/Instagram para visual trends, preferencias de amenidades, y análisis demográfico. Identificamos qué quiere el mercado y cómo posicionarnos.',
      timing: '4-5 días',
      tips: [
        'Procesamos 3M+ data points de mercado inmobiliario',
        'Visual trends: colores, acabados, estilos arquitectónicos',
        'Análisis de willingness to pay por segmento'
      ],
      icon: 'Database',
      color: 'tech'
    },
    {
      titulo: 'Definición de Concepto',
      descripcion: 'Síntesis de hallazgos en concepto de producto data-driven: segmento objetivo, propuesta de valor diferenciada, posicionamiento vs competencia, y perfil arquitectónico conceptual. Todo validado cuantitativamente con modelos hedónicos y clusters de demanda.',
      timing: '3-4 días',
      tips: [
        'Concepto arquitectónico alineado con preferencias de mercado',
        'Posicionamiento único: ¿qué te diferencia de competencia?',
        'Validación cuantitativa: no solo storytelling'
      ],
      icon: 'Target',
      color: 'teseo'
    },
    {
      titulo: 'Optimización de Mix',
      descripcion: 'Programación lineal entera para determinar número óptimo de unidades por tipología (1, 2, 3 recámaras, PH). Maximizamos ROI sujeto a restricciones de terreno, demanda, costos de construcción, y velocidad de absorción esperada.',
      timing: '4-5 días',
      tips: [
        'Mix óptimo considerando restricciones COS/CUS',
        'Simulamos 1,000+ combinaciones para óptimo global',
        'Trade-off: ROI vs velocidad de venta'
      ],
      icon: 'TrendingUp',
      color: 'tech'
    },
    {
      titulo: 'Diseño de Amenidades y Servicios',
      descripcion: 'Selección cuantitativa de amenidades ROI-driven: evaluamos 7 categorías (Lujo, Entretenimiento, Sostenibilidad, Tecnológicas, Funcionales, Estéticas, Servicios Complementarios). Análisis de costo de implementación vs impacto en precio de venta y velocidad de absorción.',
      timing: '3-4 días',
      tips: [
        'Amenidades alineadas con perfil de cliente objetivo',
        'Evaluación ROI: ¿cuánto agrega al precio de venta?',
        'Priorización por impacto vs costo de implementación'
      ],
      icon: 'Award',
      color: 'success'
    },
    {
      titulo: 'Validación Financiera',
      descripcion: 'Modelo financiero completo: TIR, VAN, payback, flujo de caja proyectado, análisis de sensibilidad (escenarios optimista/base/pesimista), y simulaciones Monte Carlo con 10,000 iteraciones para intervalos de confianza. Validamos viabilidad financiera del producto propuesto.',
      timing: '3-4 días',
      tips: [
        'Proyección de ventas mes a mes por tipología',
        'Análisis de punto de equilibrio y payback',
        'Escenarios: ¿qué pasa si costos suben 15%?'
      ],
      icon: 'TrendingUp',
      color: 'warning'
    },
    {
      titulo: 'Entregables y Plan de Implementación',
      descripcion: 'Reporte ejecutivo completo (120-150 páginas), concepto arquitectónico, mix óptimo justificado, catálogo de amenidades, modelo financiero Excel, roadmap de implementación con hitos clave, y presentación para inversionistas. Sesión de Q&A incluida.',
      timing: '2-3 días',
      tips: [
        'Todos los entregables listos para implementar',
        'Roadmap con cronograma y presupuesto estimado',
        '30 días de soporte + 1 revisión menor gratis'
      ],
      icon: 'CheckCircle',
      color: 'teseo'
    }
  ]

  const methodology = {
    title: 'Metodología de Desarrollo de Producto',
    subtitle: 'Diseño integral desde cero con data science, econometría y validación financiera rigurosa',
    dataTitle: 'Fuentes de Datos',
    dataDescription: 'Integramos +50 fuentes públicas y privadas para entender el mercado, la demanda y las tendencias.',
    dataSources: [
      'Base propietaria de 53,000 clientes potenciales con preferencias reales',
      'INEGI: datos demográficos, económicos, cartografía',
      'CONAVI: créditos hipotecarios, capacidad de pago',
      'Banxico: indicadores macroeconómicos, tasas de interés',
      'MLS y portales inmobiliarios: benchmarking de precios',
      'Pinterest e Instagram: visual trends (colores, estilos, acabados)',
      'Registros públicos de propiedad y normativa municipal'
    ],
    modelTitle: 'Técnicas Aplicadas',
    modelDescription: 'Combinamos econometría, machine learning, optimización matemática y análisis financiero.',
    techniques: [
      'Modelos Hedónicos: Determinación de precio óptimo por atributo',
      'Clustering (k-means): Segmentación de demanda por perfil de cliente',
      'Computer Vision: Análisis de tendencias visuales en redes sociales',
      'Programación Lineal Entera: Optimización de mix de producto',
      'Monte Carlo: Simulación de 10,000 escenarios de venta',
      'Análisis de Sensibilidad: Evaluación de riesgos multi-variable',
      'Modelo Financiero Dinámico: TIR, VAN, flujo de caja proyectado'
    ],
    precision: {
      description: 'Validamos el producto propuesto con backtesting, análisis de sensibilidad y modelos comprobados.',
      metrics: [
        { value: '+15% ROI', label: 'vs Desarrollo Intuitivo', description: 'Producto data-driven genera 15% más ROI promedio vs decisión sin análisis' },
        { value: '<5% Error', label: 'Proyección Demanda', description: 'Modelos con R² > 0.85 y RMSE < 5% en forecast de absorción' },
        { value: '95% Confianza', label: 'Intervalos Monte Carlo', description: 'Simulaciones con 10K iteraciones para intervalos de confianza robustos' }
      ]
    }
  }

  const exampleReports = [
    {
      title: 'Análisis de Contexto Inicial',
      description: 'Evaluación multi-criterio del terreno vs benchmark de mercado. Identificamos fortalezas competitivas y áreas de oportunidad.',
      chartComponent: <GraficaAnalisisContexto />,
      insights: [
        {
          title: 'Conectividad Superior',
          description: 'Terreno tiene score 88 vs 75 de benchmark en conectividad (cercanía a vialidades principales, transporte público). Ventaja competitiva para pricing premium.'
        },
        {
          title: 'Competencia Moderada',
          description: 'Score 72 en análisis competitivo indica mercado con espacio. No saturado pero con competidores establecidos. Oportunidad de diferenciación por amenidades y concepto.'
        }
      ]
    },
    {
      title: 'Concepto de Producto Data-Driven',
      description: 'Radar chart del producto propuesto evaluado en 6 dimensiones clave. Identifica fortalezas y debilidades del concepto.',
      chartComponent: <GraficaConceptoProducto />,
      insights: [
        {
          title: 'Fortaleza en Ubicación y Precio-Valor',
          description: 'Producto propuesto destaca en ubicación (90) y relación precio-valor (85). Cliente objetivo valora cercanía a trabajo/servicios y percepción de buen deal.'
        },
        {
          title: 'Oportunidad en Tecnología',
          description: 'Score 65 en tecnología sugiere área de mejora. Agregar smart home, app de residente, o amenidades tech puede aumentar atractivo sin incrementar mucho el costo.'
        }
      ]
    },
    {
      title: 'Proyección de Absorción y Flujo de Ingresos',
      description: 'Curva de ventas trimestral con unidades vendidas y flujo de ingresos acumulado. Fundamental para planning de flujo de caja.',
      chartComponent: <GraficaProyeccionAbsorcion />,
      insights: [
        {
          title: 'Pico de Ventas en T2',
          description: 'Absorción más alta en T2 (65 unidades) coincide con lanzamiento comercial y awareness de mercado. Desacelera gradualmente hasta T6 (15 unidades). Importante para planning de marketing.'
        },
        {
          title: 'Ingreso Acumulado Proyectado',
          description: 'Ingresos alcanzan $337.5M en T5 (~93% del total). Los últimos 7% tardan 6 meses adicionales. Considerar descuentos de cierre o retención de inventario para rentas.'
        }
      ]
    }
  ]

  const deliverables = [
    {
      title: 'Reporte Ejecutivo de Desarrollo de Producto',
      description: '120-150 páginas con análisis completo, concepto arquitectónico, mix óptimo, amenidades, y validación financiera.',
      icon: 'FileText',
      color: 'teseo',
      details: [
        'Executive Summary con concepto de producto recomendado',
        'Análisis de contexto inicial (ubicación, competencia, normativa)',
        'Research de mercado y tendencias visuales',
        'Definición de concepto arquitectónico data-driven',
        'Optimización de mix de producto (tipologías)',
        'Diseño de amenidades con análisis ROI',
        'Validación financiera completa (TIR, VAN, sensibilidad)',
        'Plan de implementación y roadmap'
      ]
    },
    {
      title: 'Concepto Arquitectónico Recomendado',
      description: 'Perfil arquitectónico conceptual alineado con preferencias de mercado: estilo, colores, acabados, distribución.',
      icon: 'Target',
      color: 'tech',
      details: [
        'Moodboard con visual trends identificados',
        'Referencias arquitectónicas (proyectos benchmark)',
        'Paleta de colores y acabados recomendados',
        'Layout conceptual de planta tipo'
      ]
    },
    {
      title: 'Mix de Producto Óptimo Justificado',
      description: 'Distribución de unidades por tipología con justificación cuantitativa basada en programación lineal y demanda.',
      icon: 'Award',
      color: 'success',
      details: [
        'Número de unidades por tipología (1, 2, 3 rec, PH)',
        'Distribución de m² por nivel',
        'Justificación cuantitativa (optimización matemática)',
        'Proyección de absorción por tipología'
      ]
    },
    {
      title: 'Catálogo de Amenidades Priorizadas por ROI',
      description: 'Lista de amenidades recomendadas con análisis de costo de implementación vs impacto en precio y velocidad de venta.',
      icon: 'CheckCircle',
      color: 'tech',
      details: [
        'Amenidades top 10 priorizadas por ROI',
        'Evaluación de 7 categorías (Lujo, Tech, Sustentabilidad, etc)',
        'Costo de implementación vs valor agregado',
        'Impacto en velocidad de absorción'
      ]
    },
    {
      title: 'Modelo Financiero Completo (Excel)',
      description: 'Archivo Excel con modelo de proyección de ventas, flujo de caja, TIR, VAN, payback, y análisis de sensibilidad.',
      icon: 'TrendingUp',
      color: 'warning',
      details: [
        'Proyección de ventas mes a mes por tipología',
        'Flujo de caja (ingresos, costos, utilidad)',
        'Cálculo de TIR, VAN, payback period',
        'Análisis de sensibilidad automatizado',
        'Simulaciones Monte Carlo (10K iteraciones)'
      ]
    },
    {
      title: 'Presentación Ejecutiva para Inversionistas',
      description: '25-35 slides ejecutivos con hallazgos clave, concepto de producto, validación financiera y roadmap.',
      icon: 'Database',
      color: 'teseo',
      details: [
        'Resumen ejecutivo (4 slides)',
        'Análisis de mercado y oportunidad (6 slides)',
        'Concepto de producto propuesto (8 slides)',
        'Validación financiera (6 slides)',
        'Roadmap de implementación (4 slides)'
      ]
    },
    {
      title: 'Sesión Estratégica con Equipo Directivo',
      description: 'Videollamada de 90 min para presentar hallazgos, discutir el concepto de producto, y resolver dudas.',
      icon: 'Shield',
      color: 'success'
    },
    {
      title: 'Soporte 30 Días + Revisión Menor',
      description: 'Acceso al equipo para ajustar supuestos, actualizar modelo financiero, o hacer cambios menores al concepto.',
      icon: 'Award',
      color: 'teseo'
    }
  ]

  const tips = [
    {
      title: 'Hazlo ANTES de comprar el terreno',
      description: 'Si aún estás evaluando la compra del terreno, este análisis valida la oportunidad de inversión. Evita comprar un terreno que no tenga viabilidad comercial o financiera.'
    },
    {
      title: 'Diferente a Optimización de Producto',
      description: 'Desarrollo de Producto parte desde cero (concepto, mix, amenidades, todo). Optimización de Producto mejora un proyecto existente. Si no tienes nada definido, este servicio es el indicado.'
    },
    {
      title: 'Ideal para desarrolladores primerizos',
      description: 'Si es tu primer desarrollo o estás entrando a un nuevo mercado, este servicio reduce dramáticamente el riesgo. Tienes un blueprint completo validado técnicamente.'
    },
    {
      title: 'Combínalo con Análisis de Vocación de Terreno',
      description: 'Si aún no sabes si hacer vivienda vertical, horizontal, o uso mixto, primero contrata Análisis de Vocación para definir el mejor uso. Luego Desarrollo de Producto diseña el proyecto específico.'
    },
    {
      title: 'Úsalo para pitch a inversionistas',
      description: 'El reporte y la presentación ejecutiva están diseñados para presentar a socios o inversionistas. Demuestras que el concepto está validado con data, no solo intuición.'
    },
    {
      title: 'Acelera aprobaciones de crédito',
      description: 'Bancos valoran proyectos bien fundamentados. Un concepto validado técnicamente con proyección financiera rigurosa mejora tus probabilidades de aprobación y puede reducir tasa.'
    },
    {
      title: 'Ahorra tiempo en rediseños',
      description: 'Definir el concepto correcto desde el inicio evita costosos rediseños arquitectónicos. Cambiar el concepto después de diseñar cuesta 10x más en tiempo y dinero.'
    },
    {
      title: 'Considera actualización anual',
      description: 'Si el proyecto tarda más de 12 meses en arrancar, considera actualizar el análisis. Tendencias de mercado y precios pueden cambiar significativamente en ese tiempo.'
    }
  ]

  const pricing = {
    range: '$220,000 MXN',
    description: 'Inversión única. ROI promedio +15% vs desarrollo intuitivo. Diseño integral desde cero.',
    timeline: '18-25 días hábiles',
    includes: [
      'Reporte ejecutivo PDF (120-150 páginas)',
      'Concepto arquitectónico recomendado',
      'Mix de producto óptimo justificado',
      'Catálogo de amenidades priorizadas por ROI',
      'Modelo financiero completo (Excel)',
      'Presentación ejecutiva para inversionistas',
      'Sesión estratégica con equipo directivo (90 min)',
      'Soporte 30 días + 1 revisión menor gratis'
    ]
  }

  const indiceContent = [
    {
      id: 'introduccion',
      titulo: 'Introducción',
      icon: 'Book',
      descripcion: 'Resumen ejecutivo del servicio de Desarrollo de Producto Inmobiliario. Conoce cómo diseñamos desde cero el producto inmobiliario óptimo mediante análisis econométrico, research de mercado con 50+ fuentes, identificación de tendencias visuales, optimización de mix, diseño de amenidades ROI-driven, y validación financiera integral. Diferencia clave: creamos el producto completo vs Optimización que mejora uno existente. ROI promedio +15% vs desarrollo intuitivo.'
    },
    {
      id: 'proceso',
      titulo: 'Análisis de Contexto Inicial',
      icon: 'Database',
      descripcion: 'Evaluación 360° del terreno: ubicación geográfica con análisis TOD (Transit-Oriented Development), benchmarking competitivo exhaustivo de 15-25 desarrollos similares, normativa municipal y estatal aplicable (COS, CUS, alturas permitidas), análisis de plusvalía histórica y proyectada, identificación de gaps de mercado no atendidos. Definimos ventanas de oportunidad y posicionamiento estratégico inicial del proyecto.'
    },
    {
      id: 'metodologia',
      titulo: 'Research de Mercado y Tendencias',
      icon: 'Target',
      descripcion: 'Investigación profunda integrando 50+ fuentes de datos: INEGI (demografía, empleo), CONAVI (créditos hipotecarios), base propietaria de 53K clientes con preferencias reales, análisis de visual trends en Pinterest/Instagram mediante computer vision (colores, estilos, acabados más demandados), evaluación de amenidades preferidas por segmento, y proyecciones demográficas. Procesamos 3M+ data points para insights accionables.'
    },
    {
      id: 'ejemplos',
      titulo: 'Definición de Concepto',
      icon: 'Award',
      descripcion: 'Síntesis de hallazgos en concepto de producto data-driven: segmento objetivo (perfil demográfico, psicográfico, capacidad de pago), propuesta de valor diferenciada vs competencia (¿qué te hace único?), posicionamiento estratégico (precio-valor, aspiracional, accesible), y perfil arquitectónico conceptual alineado con preferencias identificadas. Todo validado cuantitativamente con modelos hedónicos y clusters de demanda, no solo storytelling.'
    },
    {
      id: 'entregables',
      titulo: 'Optimización de Mix',
      icon: 'TrendingUp',
      descripcion: 'Programación lineal entera para determinar número óptimo de unidades por tipología (1, 2, 3 recámaras, PH). Maximizamos función objetivo (ROI o VPN) sujeto a restricciones de terreno (COS, CUS, estacionamientos), demanda por segmento, costos de construcción por m², y velocidad de absorción esperada. Simulamos 1,000+ combinaciones para garantizar óptimo global, no solo heurística o intuición del desarrollador.'
    },
    {
      id: 'tips',
      titulo: 'Diseño de Amenidades y Servicios',
      icon: 'CheckCircle',
      descripcion: 'Selección cuantitativa de amenidades mediante análisis ROI: evaluamos 7 categorías (Lujo: alberca infinity, spa; Entretenimiento: cine, juegos; Sostenibilidad: paneles solares, captación agua lluvia; Tecnológicas: smart home, app residente; Funcionales: coworking, gimnasio; Estéticas: roof garden, lobby; Servicios Complementarios: concierge, pet park). Análisis de costo implementación vs impacto en precio de venta (+15% promedio) y velocidad de absorción.'
    },
    {
      id: 'validacion',
      titulo: 'Validación Financiera',
      icon: 'TrendingUp',
      descripcion: 'Modelo financiero completo con proyección de ventas mes a mes por tipología, flujo de caja (ingresos, costos construcción, gastos operativos, utilidad neta), cálculo de TIR, VAN, payback period, análisis de sensibilidad multi-variable (¿qué pasa si costos suben 15%? ¿absorción baja 20%?), y simulaciones Monte Carlo con 10,000 iteraciones para intervalos de confianza (P10, P50, P90). Validamos viabilidad financiera integral del producto propuesto.'
    },
    {
      id: 'implementacion',
      titulo: 'Entregables y Plan de Implementación',
      icon: 'Award',
      descripcion: 'Paquete completo de entregables: reporte ejecutivo PDF (120-150 pág), concepto arquitectónico conceptual, mix óptimo de producto justificado, catálogo de amenidades priorizadas por ROI, modelo financiero en Excel editable, roadmap de implementación con hitos clave y cronograma, presentación ejecutiva para pitch a inversionistas (25-35 slides), sesión estratégica de 90 min con equipo directivo, y soporte 30 días + 1 revisión menor gratis.'
    },
    {
      id: 'pricing',
      titulo: 'Pricing y Contratación',
      icon: 'DollarSign',
      descripcion: 'Inversión de $220,000 MXN por proyecto (18-25 días hábiles). Incluye todos los entregables mencionados: reporte completo, concepto arquitectónico, mix óptimo, amenidades, modelo Excel, presentación PPT, sesión estratégica, y soporte. ROI promedio +15% vs desarrollo sin análisis. Ideal para desarrolladores primerizos, nuevos mercados, o proyectos premium que requieren validación técnica rigurosa antes de invertir en diseño arquitectónico completo.'
    }
  ]

  return (
    <ServicioGuideTemplate
      onNavigate={onNavigate}
      serviceName="Desarrollo de Producto Inmobiliario"
      tagline="Diseñamos el producto inmobiliario óptimo desde cero con data science y econometría."
      description="Servicio integral que combina análisis de mercado, research de tendencias, optimización de mix, diseño de amenidades y validación financiera para crear desde cero el producto inmobiliario con mayor ROI para tu terreno. Diferente a Optimización: esto parte desde cero, aquello mejora uno existente."
      heroGradient="from-teseo-500/20 to-tech-500/20"
      icon={Building2}
      indiceContent={indiceContent}
      steps={steps}
      methodology={methodology}
      exampleReports={exampleReports}
      deliverables={deliverables}
      tips={tips}
      pricing={pricing}
      ctaText="Solicitar Desarrollo de Producto"
      ctaLink="https://wa.me/527713306407?text=Hola,%20me%20interesa%20contratar%20el%20servicio%20de%20Desarrollo%20de%20Producto%20Inmobiliario"
    />
  )
}

export default DesarrolloProductoGuide
