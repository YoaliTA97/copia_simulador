import React from 'react'
import ServicioGuideTemplate from './ServicioGuideTemplate'
import { BarChart3 } from 'lucide-react'
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceLine,
  Cell
} from 'recharts'

/**
 * AnalisisMercadoGuide - Guía completa para Análisis de Mercado Econométrico
 *
 * Utiliza ServicioGuideTemplate con datos específicos y gráficas Recharts
 */

const AnalisisMercadoGuide = ({ onNavigate }) => {

  // ============================================
  // DATA PARA GRÁFICAS DE EJEMPLO
  // ============================================

  // Ejemplo 1: Análisis de precios por ubicación (precio promedio m²)
  const preciosPorZona = [
    { zona: 'Centro', precio: 45000, demanda: 320, oferta: 180 },
    { zona: 'Norte', precio: 38000, demanda: 450, oferta: 380 },
    { zona: 'Sur', precio: 32000, demanda: 280, oferta: 420 },
    { zona: 'Oriente', precio: 28000, demanda: 190, oferta: 350 },
    { zona: 'Poniente', precio: 35000, demanda: 380, oferta: 290 },
    { zona: 'Suburbio A', precio: 25000, demanda: 520, oferta: 280 },
    { zona: 'Suburbio B', precio: 22000, demanda: 410, oferta: 450 }
  ]

  // Ejemplo 2: Tendencia histórica de precios (últimos 24 meses)
  const tendenciaPrecios = [
    { mes: 'Ene 23', precio: 28500, proyeccion: null },
    { mes: 'Feb 23', precio: 29200, proyeccion: null },
    { mes: 'Mar 23', precio: 29800, proyeccion: null },
    { mes: 'Abr 23', precio: 30100, proyeccion: null },
    { mes: 'May 23', precio: 30800, proyeccion: null },
    { mes: 'Jun 23', precio: 31500, proyeccion: null },
    { mes: 'Jul 23', precio: 32200, proyeccion: null },
    { mes: 'Ago 23', precio: 32800, proyeccion: null },
    { mes: 'Sep 23', precio: 33100, proyeccion: null },
    { mes: 'Oct 23', precio: 33600, proyeccion: null },
    { mes: 'Nov 23', precio: 34200, proyeccion: null },
    { mes: 'Dic 23', precio: 34800, proyeccion: null },
    { mes: 'Ene 24', precio: 35500, proyeccion: null },
    { mes: 'Feb 24', precio: 36100, proyeccion: null },
    { mes: 'Mar 24', precio: 36800, proyeccion: null },
    { mes: 'Abr 24', precio: 37200, proyeccion: null },
    { mes: 'May 24', precio: 37900, proyeccion: null },
    { mes: 'Jun 24', precio: 38500, proyeccion: null },
    { mes: 'Jul 24', precio: null, proyeccion: 39200 },
    { mes: 'Ago 24', precio: null, proyeccion: 39800 },
    { mes: 'Sep 24', precio: null, proyeccion: 40500 },
    { mes: 'Oct 24', precio: null, proyeccion: 41100 },
    { mes: 'Nov 24', precio: null, proyeccion: 41800 },
    { mes: 'Dic 24', precio: null, proyeccion: 42400 }
  ]

  // Ejemplo 3: Modelo Hedónico - Variables que afectan el precio
  const impactoVariables = [
    { variable: 'Ubicación Premium', impacto: 28, color: '#00d4ff' },
    { variable: 'Tamaño (m²)', impacto: 22, color: '#0ea5e9' },
    { variable: 'Amenidades', impacto: 15, color: '#3b82f6' },
    { variable: 'Transporte Público', impacto: 12, color: '#6366f1' },
    { variable: 'Seguridad', impacto: 10, color: '#8b5cf6' },
    { variable: 'Áreas Verdes', impacto: 8, color: '#a855f7' },
    { variable: 'Comercios Cercanos', impacto: 5, color: '#c084fc' }
  ]

  // ============================================
  // COMPONENTES DE GRÁFICAS
  // ============================================

  const GraficaPreciosPorZona = () => (
    <ResponsiveContainer width="100%" height={400}>
      <BarChart data={preciosPorZona}>
        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
        <XAxis dataKey="zona" stroke="#9ca3af" />
        <YAxis stroke="#9ca3af" tickFormatter={(value) => `$${(value / 1000).toFixed(0)}K`} />
        <Tooltip
          contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '8px' }}
          labelStyle={{ color: '#f9fafb' }}
          formatter={(value) => [`$${value.toLocaleString('es-MX')} MXN`, '']}
        />
        <Legend />
        <Bar dataKey="precio" fill="#00d4ff" name="Precio promedio/m²" radius={[8, 8, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )

  const GraficaTendenciaPrecios = () => (
    <ResponsiveContainer width="100%" height={400}>
      <LineChart data={tendenciaPrecios}>
        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
        <XAxis dataKey="mes" stroke="#9ca3af" angle={-45} textAnchor="end" height={80} />
        <YAxis stroke="#9ca3af" tickFormatter={(value) => `$${(value / 1000).toFixed(0)}K`} />
        <Tooltip
          contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '8px' }}
          labelStyle={{ color: '#f9fafb' }}
          formatter={(value, name) => [`$${value?.toLocaleString('es-MX')} MXN`, name === 'precio' ? 'Precio Real' : 'Proyección']}
        />
        <Legend />
        <ReferenceLine x="Jun 24" stroke="#ef4444" strokeDasharray="3 3" label={{ value: 'Hoy', fill: '#ef4444' }} />
        <Line type="monotone" dataKey="precio" stroke="#00d4ff" strokeWidth={3} dot={{ fill: '#00d4ff', r: 4 }} name="Precio Real" />
        <Line type="monotone" dataKey="proyeccion" stroke="#f59e0b" strokeWidth={3} strokeDasharray="5 5" dot={{ fill: '#f59e0b', r: 4 }} name="Proyección 6 meses" />
      </LineChart>
    </ResponsiveContainer>
  )

  const GraficaImpactoVariables = () => (
    <ResponsiveContainer width="100%" height={400}>
      <BarChart data={impactoVariables} layout="vertical">
        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
        <XAxis type="number" stroke="#9ca3af" tickFormatter={(value) => `${value}%`} />
        <YAxis type="category" dataKey="variable" stroke="#9ca3af" width={150} />
        <Tooltip
          contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '8px' }}
          labelStyle={{ color: '#f9fafb' }}
          formatter={(value) => [`${value}% de impacto en precio`, '']}
        />
        <Bar dataKey="impacto" radius={[0, 8, 8, 0]}>
          {impactoVariables.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )

  // ============================================
  // DATOS DEL SERVICIO
  // ============================================

  const steps = [
    {
      titulo: 'Kick-off y Definición de Alcance',
      descripcion: 'Reunión inicial para entender tu proyecto: ubicación exacta, tipo de desarrollo (vertical/horizontal), segmento objetivo, presupuesto estimado y objetivos financieros (ROI esperado, velocidad de venta, etc.).',
      timing: '1-2 días',
      tips: [
        'Ten ubicación precisa (coordenadas GPS o dirección exacta)',
        'Define segmento objetivo (clase media, premium, social)',
        'Clarifica objetivos: ¿maximizar ROI o velocidad de venta?'
      ],
      icon: 'FileText',
      color: 'teseo'
    },
    {
      titulo: 'Recolección de Datos Multi-Fuente',
      descripcion: 'Integramos 50+ fuentes: INEGI (censos, DENUE), CONAVI (oferta nueva), Banxico (tasas), MLS local, bases propietarias de demanda (53,000 registros), scraping de portales, competencia directa, y permisos municipales.',
      timing: '3-5 días',
      tips: [
        'Incluye bases propietarias exclusivas',
        '53K registros de demanda en tiempo real',
        'Validación cruzada de fuentes públicas y privadas'
      ],
      icon: 'Database',
      color: 'tech'
    },
    {
      titulo: 'Modelado Econométrico Hedónico',
      descripcion: 'Aplicamos modelos hedónicos (precios explicados por atributos), regresiones múltiples, análisis de comp set (competidores comparables), y simulaciones Monte Carlo (10,000 iteraciones) para estimar precio óptimo y dispersión de resultados.',
      timing: '5-7 días',
      tips: [
        'Modelos hedónicos con R² > 0.85',
        'Monte Carlo: 10K iteraciones para distribución de precios',
        'Análisis de sensibilidad por variable'
      ],
      icon: 'TrendingUp',
      color: 'teseo'
    },
    {
      titulo: 'Análisis de Demanda y Segmentación',
      descripcion: 'Con base de 53,000 clientes potenciales: clustering (k-means, DBSCAN) para segmentos, análisis de preferencias, willingness to pay, y proyección de absorción (unidades/mes) por precio y tipología.',
      timing: '3-4 días',
      tips: [
        'Segmentación con ML (k-means, DBSCAN)',
        'Análisis de willingness to pay por segmento',
        'Proyección de absorción mensual'
      ],
      icon: 'Target',
      color: 'tech'
    },
    {
      titulo: 'Validación y Backtesting',
      descripcion: 'Backtesting con proyectos históricos (ex-post validation), validación cruzada k-fold, métricas de precisión (R² > 0.85, RMSE < 5%, MAE < 3%), y verificación de supuestos econométricos (homocedasticidad, normalidad residuales).',
      timing: '2-3 días',
      tips: [
        'Validación cruzada k-fold (k=5)',
        'Backtesting con casos reales 2020-2024',
        'R² > 0.85, RMSE < 5%, MAE < 3%'
      ],
      icon: 'Shield',
      color: 'success'
    },
    {
      titulo: 'Entrega y Presentación',
      descripcion: 'Reporte PDF Ejecutivo (80-120 páginas) con análisis completo, gráficas, mapas de calor, comp set detallado, recomendaciones de pricing y mix. Presentación PPT Ejecutiva (30-40 slides) y sesión de Q&A con tu equipo.',
      timing: '1 día',
      tips: [
        'PDF: 80-120 páginas con análisis detallado',
        'PPT: 30-40 slides ejecutivos para junta',
        '30 días de soporte + 1 revisión menor gratis'
      ],
      icon: 'Award',
      color: 'teseo'
    }
  ]

  const methodology = {
    title: 'Metodología Econométrica',
    subtitle: 'Modelos estadísticos avanzados + Machine Learning para máxima precisión',
    dataTitle: 'Fuentes de Datos (50+)',
    dataDescription: 'Integramos data pública, privada y propietaria para obtener una foto completa del mercado en tiempo real.',
    dataSources: [
      'INEGI: Censos de población, DENUE (unidades económicas), ENOE',
      'CONAVI: Oferta nueva, permisos, RUV (Registro Único de Vivienda)',
      'Banxico: Tasas de interés, inflación, crédito hipotecario',
      'MLS local y portales inmobiliarios (scraping automatizado)',
      'Base propietaria de demanda: 53,000 registros de clientes potenciales',
      'Competencia directa: precios, inventarios, velocidad de venta',
      'Permisos municipales y catastro para pipeline de oferta futura'
    ],
    modelTitle: 'Modelos Econométricos',
    modelDescription: 'Aplicamos técnicas cuantitativas de última generación para explicar y predecir comportamiento de precios.',
    techniques: [
      'Modelos Hedónicos: Precio como función de atributos (ubicación, tamaño, amenidades)',
      'Regresión Múltiple: Variables explicativas con coeficientes interpretables',
      'Simulaciones Monte Carlo: 10,000 iteraciones para distribución de resultados',
      'Machine Learning: Clustering (k-means, DBSCAN) para segmentación',
      'Análisis de Series de Tiempo: Tendencias, estacionalidad, proyecciones',
      'Comp Set Analysis: Benchmarking con proyectos comparables',
      'Sensitivity Analysis: Impacto de variaciones en supuestos clave'
    ],
    precision: {
      description: 'Verificamos la calidad de nuestros modelos con métricas estadísticas rigurosas y validación cruzada.',
      metrics: [
        { value: 'R² > 0.85', label: 'Coeficiente de Determinación', description: 'El modelo explica +85% de la variación de precios' },
        { value: 'RMSE < 5%', label: 'Error Cuadrático Medio', description: 'Desviación promedio menor a 5% del precio real' },
        { value: 'MAE < 3%', label: 'Error Absoluto Medio', description: 'Error promedio absoluto menor a 3%' }
      ]
    }
  }

  const exampleReports = [
    {
      title: 'Precio Promedio por Zona',
      description: 'Análisis comparativo de precios/m² en diferentes zonas de la ciudad. Identifica dónde está la demanda insatisfecha (alta demanda, baja oferta) vs zonas saturadas.',
      chartComponent: <GraficaPreciosPorZona />,
      insights: [
        {
          title: 'Zonas Premium vs Emergentes',
          description: 'Centro tiene precio más alto ($45K/m²) pero demanda moderada. Suburbio A tiene precio bajo ($25K/m²) con demanda muy alta: oportunidad de desarrollo.'
        },
        {
          title: 'Ratio Demanda/Oferta',
          description: 'Suburbio A tiene ratio 1.86 (520/280), indicando déficit de oferta. Sur tiene ratio 0.67 (280/420), indicando saturación.'
        }
      ]
    },
    {
      title: 'Tendencia Histórica y Proyección',
      description: 'Evolución de precios últimos 24 meses + proyección 6 meses. Identifica ciclos, estacionalidad, y tasa de crecimiento anualizada (CAGR).',
      chartComponent: <GraficaTendenciaPrecios />,
      insights: [
        {
          title: 'Crecimiento Sostenido',
          description: 'CAGR del 18% anual en últimos 18 meses. Proyección muestra continuidad de tendencia alcista con ajuste por estacionalidad.'
        },
        {
          title: 'Ventana de Oportunidad',
          description: 'Comprar terreno hoy a $38.5K/m² vs proyección de $42.4K/m² en 6 meses = 10% de apreciación antes de iniciar construcción.'
        }
      ]
    },
    {
      title: 'Modelo Hedónico: Variables Clave',
      description: 'Descomposición del precio por atributo. Muestra qué variables tienen mayor impacto en el precio final y dónde invertir para maximizar valorización.',
      chartComponent: <GraficaImpactoVariables />,
      insights: [
        {
          title: 'Ubicación = 28% del Precio',
          description: 'La ubicación es el factor #1. Invertir en terrenos cerca de centralidades urbanas genera 28% más de valor vs periferia lejana.'
        },
        {
          title: 'Amenidades y Servicios',
          description: 'Amenidades (15%) + Transporte público (12%) + Seguridad (10%) = 37% del precio. Priorizar estos aspectos en diseño urbanístico.'
        }
      ]
    }
  ]

  const deliverables = [
    {
      title: 'Reporte PDF Ejecutivo',
      description: '80-120 páginas con análisis completo de mercado, gráficas, mapas de calor, comp set detallado, y recomendaciones de pricing.',
      icon: 'FileText',
      color: 'teseo',
      details: [
        'Executive Summary (5 páginas)',
        'Análisis de Oferta y Demanda (20 páginas)',
        'Modelos Econométricos y Resultados (25 páginas)',
        'Comp Set y Benchmarking (15 páginas)',
        'Recomendaciones de Pricing y Mix (10 páginas)',
        'Anexos: Metodología, fuentes, supuestos (25 páginas)'
      ]
    },
    {
      title: 'Presentación PPT Ejecutiva',
      description: '30-40 slides ejecutivos listos para presentar a inversionistas, socios, o consejo directivo.',
      icon: 'Award',
      color: 'tech',
      details: [
        'Resumen Ejecutivo (5 slides)',
        'Análisis de Mercado (10 slides)',
        'Hallazgos Clave y Recomendaciones (8 slides)',
        'Modelo Financiero Simplificado (5 slides)',
        'Next Steps y Timeline (2 slides)'
      ]
    },
    {
      title: 'Sesión de Q&A',
      description: 'Videollamada de 90 min con tu equipo para explicar hallazgos, resolver dudas, y discutir implicaciones estratégicas.',
      icon: 'CheckCircle',
      color: 'success',
      details: [
        'Presentación de hallazgos clave (30 min)',
        'Sesión de preguntas y respuestas (45 min)',
        'Discusión de next steps (15 min)'
      ]
    },
    {
      title: 'Bases de Datos en Excel',
      description: 'Archivos Excel con data procesada: comp set, precios por zona, variables hedónicas, proyecciones.',
      icon: 'Database',
      color: 'tech',
      details: [
        'Comp Set detallado (proyectos comparables)',
        'Precios históricos por zona',
        'Variables hedónicas y coeficientes',
        'Proyecciones de precio y absorción'
      ]
    },
    {
      title: 'Soporte 30 Días',
      description: 'Acceso directo al equipo de analistas por 30 días para resolver dudas, actualizar supuestos, o hacer ajustes menores.',
      icon: 'Shield',
      color: 'success',
      details: [
        'Respuesta en <24h por email o WhatsApp',
        '1 revisión menor sin costo adicional',
        'Actualizaciones de data si hay cambios de mercado'
      ]
    },
    {
      title: 'Mapas de Calor GIS',
      description: 'Mapas georreferenciados con zonas de calor por precio, demanda, oferta, y variables socioeconómicas.',
      icon: 'Target',
      color: 'teseo',
      details: [
        'Mapa de precios por colonia',
        'Mapa de densidad de demanda',
        'Mapa de competencia (oferta nueva)',
        'Capas de variables clave (ingreso, población, etc.)'
      ]
    }
  ]

  const tips = [
    {
      title: 'Define tu segmento objetivo ANTES del análisis',
      description: 'Si tienes claro tu target (ej: clase media-alta, 30-45 años, familias), podemos afinar los modelos y filtrar la base de demanda para darte insights ultra-específicos.'
    },
    {
      title: 'Comparte información de tu terreno y competencia',
      description: 'Cuanto más sepamos de tu terreno (topografía, servicios, restricciones) y competencia directa (precios, velocidad de venta), más preciso será el análisis.'
    },
    {
      title: 'Usa el análisis para negociar precio de terreno',
      description: 'Si aún no compraste el terreno, el análisis de mercado te da argumentos técnicos para negociar precio. Un desarrollador nuestro ahorró 18% en adquisición con nuestro reporte.'
    },
    {
      title: 'Actualiza el análisis si pasa más de 6 meses',
      description: 'El mercado inmobiliario cambia rápido. Si han pasado 6+ meses desde el análisis, considera una actualización (ofrecemos descuento 40% para clientes recurrentes).'
    },
    {
      title: 'Combínalo con Simulador Financiero',
      description: 'El análisis de mercado te da el precio óptimo. El Simulador Financiero te dice si el proyecto es viable a ese precio. Contrata ambos para paquete completo.'
    },
    {
      title: 'Presenta el reporte a inversionistas',
      description: 'Nuestros reportes son tan rigurosos que muchos clientes los usan para pitch a inversionistas o solicitar financiamiento bancario. Incluye NDA si es necesario.'
    }
  ]

  const pricing = {
    range: '$85K - $120K MXN',
    description: 'Inversión única. Información que dura toda la vida del proyecto.',
    timeline: '15-20 días hábiles',
    includes: [
      'Reporte PDF Ejecutivo (80-120 páginas)',
      'Presentación PPT Ejecutiva (30-40 slides)',
      'Bases de datos en Excel',
      'Mapas de calor GIS',
      'Sesión de Q&A de 90 min',
      'Soporte 30 días + 1 revisión menor',
      'NDA disponible sin costo'
    ]
  }

  const indiceContent = [
    { id: 'introduccion', titulo: 'Introducción', icon: 'Book', descripcion: 'Resumen ejecutivo del análisis econométrico con hallazgos clave, recomendaciones de pricing y conclusiones sobre viabilidad comercial de tu proyecto inmobiliario. Incluye contexto de mercado, objetivos del estudio y metodología aplicada para determinar precio óptimo de venta.' },
    { id: 'metodologia', titulo: 'Metodología', icon: 'Database', descripcion: 'Técnicas econométricas avanzadas (modelos hedónicos, regresión múltiple, Monte Carlo) y fuentes de datos utilizadas (INEGI, CONAVI, base propietaria de 53K clientes). Conoce cómo integramos 50+ fuentes para obtener precisión >85% en proyecciones de precio y absorción del mercado inmobiliario.' },
    { id: 'proceso', titulo: 'Visión General del Mercado', icon: 'TrendingUp', descripcion: 'Panorama macroeconómico del mercado inmobiliario: tendencias de precios últimos 24 meses, tasas de crecimiento anual (CAGR), comportamiento de tasas de interés, y proyecciones a 6-12 meses. Contexto económico regional y ciclo del mercado actual para tu zona específica.' },
    { id: 'ejemplos', titulo: 'Mercado Inmobiliario', icon: 'BarChart3', descripcion: 'Análisis granular de oferta y demanda local: inventario disponible por segmento (social, media, premium), velocidad de absorción mensual, proyectos en pipeline (permisos), precios por m² por zona, y ratio demanda/oferta. Identifica zonas saturadas vs oportunidades con déficit de oferta para maximizar tu ROI.' },
    { id: 'entregables', titulo: 'Identificación de Cliente', icon: 'Users', descripcion: 'Perfilamiento profundo del cliente objetivo con base de 53,000 registros: segmentación demográfica (edad, ingreso, tamaño de hogar), análisis de willingness to pay por segmento, preferencias de producto (tipología, amenidades, ubicación), y proyección de demanda mensual por perfil. Define a quién venderle y a qué precio.' },
    { id: 'tips', titulo: 'Localización y Transporte', icon: 'Target', descripcion: 'Evaluación cuantitativa de ubicación y accesibilidad: distancia a centralidades urbanas, transporte público (metro, metrobús, BRT), conectividad vial (periférico, vías rápidas), y análisis de tráfico. Modelos hedónicos muestran que ubicación representa 28% del precio final: entiende si tu terreno tiene ventaja competitiva geográfica.' },
    { id: 'pricing', titulo: 'Pricing y Contratación', icon: 'DollarSign', descripcion: 'Inversión de $85K-$120K MXN en análisis completo (15-20 días). Incluye reporte PDF ejecutivo (80-120 páginas), presentación PPT (30-40 slides), bases de datos en Excel, mapas GIS, sesión Q&A de 90 min, y soporte 30 días. ROI del análisis: evita errores de pricing que pueden costarte millones en ingresos perdidos.' }
  ]

  return (
    <ServicioGuideTemplate
      onNavigate={onNavigate}
      serviceName="Análisis de Mercado Econométrico"
      tagline="¿Cuánto vale tu proyecto? ¿A qué precio vender? Data + Econometría para decisiones de millones."
      description="Determina el precio óptimo de venta, identifica tu competencia real, proyecta absorción, y valida la viabilidad comercial de tu desarrollo con modelos econométricos avanzados (hedónico, Monte Carlo, ML). Más de 50 fuentes de datos + base propietaria de 53,000 clientes potenciales."
      heroGradient="from-teseo-500/20 to-tech-500/20"
      icon={BarChart3}
      indiceContent={indiceContent}
      steps={steps}
      methodology={methodology}
      exampleReports={exampleReports}
      deliverables={deliverables}
      tips={tips}
      pricing={pricing}
      ctaText="Solicitar Análisis de Mercado"
      ctaLink="https://wa.me/5218116689405?text=Hola,%20me%20interesa%20contratar%20"
    />
  )
}

export default AnalisisMercadoGuide
