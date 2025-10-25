import React from 'react'
import ServicioGuideTemplate from './ServicioGuideTemplate'
import { Layers } from 'lucide-react'
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts'

/**
 * OptimizacionMixGuide - Guía completa para Optimización de Mix de Producto
 */

const OptimizacionMixGuide = ({ onNavigate }) => {

  // ============================================
  // DATA PARA GRÁFICAS DE EJEMPLO
  // ============================================

  const mixOptimo = [
    { tipologia: '1 Rec', unidades: 45, ingresoTotal: 67500, margen: 32 },
    { tipologia: '2 Rec', unidades: 120, ingresoTotal: 240000, margen: 38 },
    { tipologia: '3 Rec', unidades: 80, ingresoTotal: 200000, margen: 42 },
    { tipologia: 'PH', unidades: 15, ingresoTotal: 52500, margen: 48 }
  ]

  const absorcionPorTipo = [
    { mes: 'Mes 1-3', '1 Rec': 8, '2 Rec': 20, '3 Rec': 12, 'PH': 2 },
    { mes: 'Mes 4-6', '1 Rec': 7, '2 Rec': 18, '3 Rec': 13, 'PH': 2 },
    { mes: 'Mes 7-9', '1 Rec': 6, '2 Rec': 16, '3 Rec': 11, 'PH': 2 },
    { mes: 'Mes 10-12', '1 Rec': 5, '2 Rec': 14, '3 Rec': 9, 'PH': 2 }
  ]

  const distribucionIngreso = [
    { tipologia: '1 Rec', porcentaje: 12, fill: '#00d4ff' },
    { tipologia: '2 Rec', porcentaje: 43, fill: '#0ea5e9' },
    { tipologia: '3 Rec', porcentaje: 36, fill: '#3b82f6' },
    { tipologia: 'PH', porcentaje: 9, fill: '#8b5cf6' }
  ]

  // ============================================
  // COMPONENTES DE GRÁFICAS
  // ============================================

  const GraficaMixOptimo = () => (
    <ResponsiveContainer width="100%" height={400}>
      <BarChart data={mixOptimo}>
        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
        <XAxis dataKey="tipologia" stroke="#9ca3af" />
        <YAxis stroke="#9ca3af" />
        <Tooltip
          contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '8px' }}
          labelStyle={{ color: '#f9fafb' }}
        />
        <Legend />
        <Bar dataKey="unidades" fill="#00d4ff" name="Unidades" radius={[8, 8, 0, 0]} />
        <Bar dataKey="margen" fill="#22c55e" name="Margen %" radius={[8, 8, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )

  const GraficaAbsorcion = () => (
    <ResponsiveContainer width="100%" height={400}>
      <LineChart data={absorcionPorTipo}>
        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
        <XAxis dataKey="mes" stroke="#9ca3af" />
        <YAxis stroke="#9ca3af" />
        <Tooltip
          contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '8px' }}
          labelStyle={{ color: '#f9fafb' }}
        />
        <Legend />
        <Line type="monotone" dataKey="1 Rec" stroke="#00d4ff" strokeWidth={2} />
        <Line type="monotone" dataKey="2 Rec" stroke="#0ea5e9" strokeWidth={2} />
        <Line type="monotone" dataKey="3 Rec" stroke="#3b82f6" strokeWidth={2} />
        <Line type="monotone" dataKey="PH" stroke="#8b5cf6" strokeWidth={2} />
      </LineChart>
    </ResponsiveContainer>
  )

  const GraficaDistribucionIngreso = () => (
    <ResponsiveContainer width="100%" height={400}>
      <PieChart>
        <Pie
          data={distribucionIngreso}
          cx="50%"
          cy="50%"
          labelLine={false}
          label={({ tipologia, porcentaje }) => `${tipologia}: ${porcentaje}%`}
          outerRadius={120}
          fill="#8884d8"
          dataKey="porcentaje"
        >
          {distribucionIngreso.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.fill} />
          ))}
        </Pie>
        <Tooltip
          contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '8px' }}
        />
      </PieChart>
    </ResponsiveContainer>
  )

  // ============================================
  // DATOS DEL SERVICIO
  // ============================================

  const steps = [
    {
      titulo: 'Definición de Restricciones',
      descripcion: 'Analizamos tu terreno: superficie construible, COS, CUS, alturas permitidas, cajones de estacionamiento, y restricciones normativas. Definimos universo de tipologías viables.',
      timing: '2-3 días',
      tips: [
        'Trae el uso de suelo y normatividad actualizada',
        'Define restricciones presupuestarias (costo/m² construcción)',
        'Clarifica objetivos: ¿maximizar ROI o velocidad de venta?'
      ],
      icon: 'FileText',
      color: 'teseo'
    },
    {
      titulo: 'Análisis de Demanda por Tipología',
      descripcion: 'Con base de 53,000 registros de demanda, identificamos preferencias por tamaño, número de recámaras, presupuesto, y amenidades. Clustering por perfil de cliente.',
      timing: '3-4 días',
      tips: [
        'Segmentación por perfil de cliente (edad, ingreso, familia)',
        'Análisis de willingness to pay por tipología',
        'Preferencias de amenidades y acabados'
      ],
      icon: 'Database',
      color: 'tech'
    },
    {
      titulo: 'Optimización Matemática',
      descripcion: 'Programación lineal entera para maximizar ROI o VPN sujeto a restricciones (superficie, presupuesto, normativa). Simulamos 1,000+ combinaciones de mix para encontrar el óptimo global.',
      timing: '4-5 días',
      tips: [
        'Función objetivo: maximizar ROI o VPN',
        'Restricciones: COS, CUS, presupuesto, normativa',
        'Solución óptima global (no heurística)'
      ],
      icon: 'TrendingUp',
      color: 'teseo'
    },
    {
      titulo: 'Proyección de Absorción',
      descripcion: 'Estimamos velocidad de venta por tipología con base en históricos de competencia y características del proyecto. Proyección mes a mes de unidades vendidas y flujo de ingresos.',
      timing: '2-3 días',
      tips: [
        'Absorción mensual por tipología',
        'Curva S de ventas acumuladas',
        'Sensibilidad a cambios de precio'
      ],
      icon: 'Target',
      color: 'tech'
    },
    {
      titulo: 'Análisis de Sensibilidad',
      descripcion: 'Simulamos escenarios alternativos: ¿qué pasa si cambio el mix 10%? ¿Si subo precios 5%? ¿Si la absorción es 20% más lenta? Identificamos palancas clave y riesgos.',
      timing: '2-3 días',
      tips: [
        'Escenarios: optimista, base, pesimista',
        'Análisis tornado: variables más sensibles',
        'Recomendaciones de mitigación de riesgos'
      ],
      icon: 'Shield',
      color: 'success'
    },
    {
      titulo: 'Entrega y Recomendaciones',
      descripcion: 'Reporte PDF con mix óptimo recomendado, proyección de ventas, análisis de sensibilidad, y planos conceptuales de distribución. PPT ejecutivo y sesión de Q&A.',
      timing: '1 día',
      tips: [
        'Mix óptimo con justificación cuantitativa',
        'Planos conceptuales de distribución',
        '30 días de soporte para ajustes'
      ],
      icon: 'Award',
      color: 'teseo'
    }
  ]

  const methodology = {
    title: 'Metodología de Optimización',
    subtitle: 'Programación lineal + Machine Learning para encontrar el mix que maximiza tu retorno',
    dataTitle: 'Inputs del Modelo',
    dataDescription: 'Integramos restricciones físicas, normativas, financieras, y de mercado para encontrar el mix óptimo.',
    dataSources: [
      'Restricciones de terreno: COS, CUS, alturas, estacionamientos',
      'Normatividad municipal y estatal',
      'Costos de construcción por tipología',
      'Precios de mercado por m² y tipología',
      'Base de demanda: preferencias por tamaño y presupuesto',
      'Históricos de absorción de competencia',
      'Tasas de descuento y costo de capital'
    ],
    modelTitle: 'Técnicas de Optimización',
    modelDescription: 'Aplicamos programación lineal entera y algoritmos genéticos para encontrar el óptimo global.',
    techniques: [
      'Programación Lineal Entera: Maximizar ROI o VPN sujeto a restricciones',
      'Algoritmos Genéticos: Exploración de espacio de soluciones',
      'Monte Carlo: Simulación de 10,000 escenarios de venta',
      'Clustering (k-means): Segmentación de demanda por perfil',
      'Análisis de Sensibilidad: Escenarios optimista, base, pesimista',
      'Curvas de Absorción: Proyección de ventas mes a mes',
      'Optimización Multi-Objetivo: Trade-off ROI vs velocidad de venta'
    ],
    precision: {
      description: 'Validamos el mix óptimo con backtesting de proyectos históricos y análisis de sensibilidad.',
      metrics: [
        { value: '+12% ROI', label: 'vs Mix Intuitivo', description: 'El mix optimizado genera 12% más ROI promedio vs decisión intuitiva' },
        { value: '95% Confianza', label: 'Intervalos de Simulación', description: 'Monte Carlo con 10K iteraciones para intervalos de confianza' },
        { value: '<3% Error', label: 'Absorción Proyectada', description: 'Error promedio <3% en proyección de absorción vs real' }
      ]
    }
  }

  const exampleReports = [
    {
      title: 'Mix Óptimo Recomendado',
      description: 'Distribución de unidades y margen por tipología. El mix óptimo maximiza ROI considerando demanda, costos, y restricciones.',
      chartComponent: <GraficaMixOptimo />,
      insights: [
        {
          title: 'Enfoque en 2 Recámaras',
          description: '2 Rec representa 46% de unidades y 43% de ingresos. Tiene mejor balance demanda/margen (38% margen vs 32% de 1 Rec).'
        },
        {
          title: 'Penthouses = Margen Premium',
          description: 'Aunque son solo 6% de unidades, los PH tienen 48% de margen y aportan 9% de ingresos. Críticos para ROI global.'
        }
      ]
    },
    {
      title: 'Curva de Absorción por Tipología',
      description: 'Proyección de velocidad de venta mes a mes. Identifica cuándo se agota el inventario y cómo gestionar lanzamientos por etapas.',
      chartComponent: <GraficaAbsorcion />,
      insights: [
        {
          title: 'Venta Más Rápida al Inicio',
          description: '2 Rec se vende más rápido en primeros 6 meses (20 unidades/trimestre). Luego desacelera a 14 unidades/trimestre.'
        },
        {
          title: 'Gestión de Inventario',
          description: 'A este ritmo, inventario se agota en 12-14 meses. Considerar lanzamiento por etapas para evitar descuentos de cierre.'
        }
      ]
    },
    {
      title: 'Distribución de Ingresos',
      description: 'Porcentaje de ingresos totales por tipología. Útil para priorizar esfuerzos de venta y marketing.',
      chartComponent: <GraficaDistribucionIngreso />,
      insights: [
        {
          title: 'Regla 80/20',
          description: '2 Rec y 3 Rec representan 79% de ingresos. Enfoca marketing en estos segmentos para acelerar ventas.'
        },
        {
          title: 'No Subestimes 1 Rec',
          description: 'Aunque solo aporta 12% de ingresos, 1 Rec se vende rápido y genera flujo temprano para financiar construcción.'
        }
      ]
    }
  ]

  const deliverables = [
    {
      title: 'Reporte PDF de Mix Óptimo',
      description: '60-80 páginas con análisis completo, mix recomendado, proyección de ventas, y análisis de sensibilidad.',
      icon: 'FileText',
      color: 'teseo',
      details: [
        'Executive Summary con mix óptimo',
        'Análisis de restricciones y viabilidad',
        'Optimización matemática (metodología y resultados)',
        'Proyección de absorción y flujo de ingresos',
        'Análisis de sensibilidad (escenarios)',
        'Recomendaciones de pricing por tipología'
      ]
    },
    {
      title: 'Planos Conceptuales',
      description: 'Layouts conceptuales de distribución de unidades en el terreno, considerando mix óptimo y normativa.',
      icon: 'Target',
      color: 'tech',
      details: [
        'Planta arquitectónica conceptual',
        'Distribución de tipologías por nivel',
        'Zonificación de amenidades',
        'Renders 3D básicos (opcional)'
      ]
    },
    {
      title: 'Modelo en Excel',
      description: 'Archivo Excel con modelo de optimización y proyección de ventas. Puedes ajustar supuestos y ver impacto en tiempo real.',
      icon: 'Database',
      color: 'tech',
      details: [
        'Mix de unidades con inputs editables',
        'Proyección de absorción mensual',
        'Flujo de ingresos por tipología',
        'Análisis de sensibilidad automatizado'
      ]
    },
    {
      title: 'Presentación PPT',
      description: '20-30 slides ejecutivos con hallazgos clave y mix recomendado.',
      icon: 'Award',
      color: 'teseo',
      details: [
        'Resumen ejecutivo (3 slides)',
        'Mix óptimo y justificación (8 slides)',
        'Proyección de ventas (5 slides)',
        'Análisis de sensibilidad (4 slides)',
        'Recomendaciones (3 slides)'
      ]
    },
    {
      title: 'Sesión de Q&A',
      description: 'Videollamada de 60 min para presentar hallazgos y resolver dudas.',
      icon: 'CheckCircle',
      color: 'success'
    },
    {
      title: 'Soporte 30 Días',
      description: 'Acceso al equipo para ajustar supuestos o hacer actualizaciones menores.',
      icon: 'Shield',
      color: 'success'
    }
  ]

  const tips = [
    {
      title: 'Hazlo ANTES de diseñar el proyecto arquitectónico',
      description: 'Si ya diseñaste el proyecto, cambiar el mix es costoso. Hazlo en fase de pre-desarrollo para ahorrar tiempo y dinero en rediseños.'
    },
    {
      title: 'No confíes solo en intuición',
      description: 'Muchos desarrolladores piensan "2 Rec siempre se vende más" sin validar con data. A veces 1 Rec o 3 Rec tienen mejor ROI según el mercado específico.'
    },
    {
      title: 'Considera restricciones de financiamiento',
      description: 'Si necesitas vender rápido para pagar el crédito puente, prioriza tipologías de absorción rápida (aunque tengan menos margen). Ajustamos el modelo a tus restricciones.'
    },
    {
      title: 'Combínalo con Análisis de Mercado',
      description: 'El mix óptimo depende de los precios de mercado. Contrata ambos servicios (Análisis de Mercado + Optimización Mix) para decisión integral.'
    },
    {
      title: 'Actualiza el mix si cambian condiciones',
      description: 'Si los costos de construcción suben 10% o los precios de mercado cambian, el mix óptimo puede cambiar. Ofrecemos actualizaciones con descuento.'
    },
    {
      title: 'Usa el mix para negociar con el banco',
      description: 'Un mix validado técnicamente demuestra que pensaste en absorción y ROI. Mejora tus posibilidades de aprobación de crédito.'
    }
  ]

  const pricing = {
    range: '$60K - $90K MXN',
    description: 'Inversión única. ROI promedio +12% vs decisión intuitiva.',
    timeline: '12-18 días hábiles',
    includes: [
      'Reporte PDF (60-80 páginas)',
      'Planos conceptuales de distribución',
      'Modelo en Excel editable',
      'Presentación PPT Ejecutiva',
      'Sesión de Q&A de 60 min',
      'Soporte 30 días + 1 revisión menor'
    ]
  }

  const indiceContent = [
    { id: 'introduccion', titulo: 'Introducción', icon: 'Book', descripcion: 'Visión general del servicio de optimización de mix de producto inmobiliario. Conoce cómo programación lineal entera y machine learning determinan el número óptimo de departamentos por tipología (1, 2, 3 recámaras, PH) que maximiza tu ROI considerando restricciones de terreno, demanda real y costos de construcción. ROI promedio +12% vs decisión intuitiva.' },
    { id: 'proceso', titulo: 'Análisis de Datos Inicial', icon: 'Database', descripcion: 'Recopilación exhaustiva de restricciones físicas (COS, CUS, alturas permitidas, cajones de estacionamiento), normativa municipal vigente, costos de construcción por tipología ($/m²), precios de mercado por segmento, y análisis de competencia. Definimos universo de tipologías viables antes de optimizar el mix matemáticamente.' },
    { id: 'metodologia', titulo: 'Recolección de Imágenes', icon: 'Target', descripcion: 'Levantamiento fotográfico completo del terreno y entorno: topografía, vistas, accesos, infraestructura existente, y proyectos competidores cercanos. Referencias visuales de amenidades implementadas en desarrollos comparables para evaluar viabilidad de implementación y costos asociados en tu proyecto específico.' },
    { id: 'ejemplos', titulo: 'Evaluación de Amenidades', icon: 'Award', descripcion: 'Análisis cuantitativo de amenidades óptimas según perfil de cliente objetivo (alberca, gym, coworking, pet park, roof garden). Modelos hedónicos muestran que amenidades representan 15% del precio de venta. Evaluamos willingness to pay del cliente vs costo de implementación para maximizar valor percibido sin sacrificar margen operativo.' },
    { id: 'entregables', titulo: 'Viabilidad de Implementación', icon: 'TrendingUp', descripcion: 'Estudio de factibilidad multi-criterio para mix propuesto: viabilidad técnica (¿cabe en el terreno?), viabilidad comercial (¿hay demanda suficiente?), viabilidad financiera (¿genera ROI objetivo?). Simulamos 1,000+ combinaciones con programación lineal para garantizar que el mix recomendado es óptimo global, no solo heurística o intuición.' },
    { id: 'tips', titulo: 'Validación de Selección', icon: 'CheckCircle', descripcion: 'Recomendaciones finales con justificación cuantitativa: mix óptimo de tipologías, distribución de unidades por nivel, secuencia de construcción y lanzamiento, y estrategia de pricing diferenciado por tipología. Incluye análisis de sensibilidad: qué pasa si costos suben 10% o absorción baja 20%. Roadmap de implementación y mitigación de riesgos.' },
    { id: 'pricing', titulo: 'Pricing y Contratación', icon: 'DollarSign', descripcion: 'Inversión de $60K-$90K MXN (12-18 días hábiles). Incluye reporte PDF (60-80 pág), planos conceptuales de distribución, modelo Excel editable, presentación PPT ejecutiva, sesión Q&A de 60 min, y soporte 30 días. Hazlo ANTES de diseñar arquitectura: cambiar el mix después cuesta 10x más en rediseños y retrasos.' }
  ]

  return (
    <ServicioGuideTemplate
      onNavigate={onNavigate}
      serviceName="Optimización de Mix de Producto"
      tagline="¿Cuántos deptos de 1, 2, 3 recámaras construir? Matemáticas + Data para maximizar ROI."
      description="Encuentra el mix óptimo de tipologías (1, 2, 3 recámaras, PH) que maximiza tu ROI considerando demanda real, restricciones de terreno, costos de construcción, y velocidad de absorción. Programación lineal + Machine Learning para decisión cuantitativa."
      heroGradient="from-tech-500/20 to-teseo-500/20"
      icon={Layers}
      indiceContent={indiceContent}
      steps={steps}
      methodology={methodology}
      exampleReports={exampleReports}
      deliverables={deliverables}
      tips={tips}
      pricing={pricing}
      ctaText="Solicitar Optimización de Mix"
      ctaLink="https://wa.me/5218116689405?text=Hola,%20me%20interesa%20contratar%20"
    />
  )
}

export default OptimizacionMixGuide
