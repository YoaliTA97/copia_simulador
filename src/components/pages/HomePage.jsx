/**
 * HomePage - Landing Principal de Datalpine
 * Plataforma integral de análisis inmobiliario con data science
 */

import React from 'react'
import { motion } from 'framer-motion'
import { Calculator, BarChart3, Database, TrendingUp, Building2, Award, CheckCircle, ArrowRight, Play, ChevronDown, ExternalLink, Target, Zap, Shield, MapPin, FileText, Layers, Clock } from 'lucide-react'
import { useState } from 'react'
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, LabelList, Cell } from 'recharts'

export default function HomePage({ onNavigate }) {
  const [selectedServiceSaaS, setSelectedServiceSaaS] = useState(0)
  const [selectedServiceConsultoria, setSelectedServiceConsultoria] = useState(0)
  const [inversionInicial, setInversionInicial] = useState(50000000)
  const [faqAbierto, setFaqAbierto] = useState(null)
  const [serviciosSeleccionados, setServiciosSeleccionados] = useState([])

  // Métricas reales de Datalpine
  const metricasGlobales = [
    { value: '$2.4B', label: 'MXN Analizados', sublabel: 'En proyectos inmobiliarios', color: 'teseo', icon: TrendingUp },
    { value: '847', label: 'Proyectos Evaluados', sublabel: 'En todo México', color: 'success', icon: Building2 },
    { value: '+6.3%', label: 'ROI Promedio', sublabel: 'Incremento para clientes', color: 'tech', icon: Target },
    { value: '94.2%', label: 'Precisión', sublabel: 'En predicciones', color: 'warning', icon: Award }
  ]

  // Servicios SaaS
  const serviciosSaaS = [
    {
      icon: Calculator,
      nombre: 'Simulador Financiero Inmobiliario',
      tagline: 'Reduce análisis de 4 semanas a 15 minutos',
      descripcion: 'Simula créditos para terrenos y torres con modelo de riesgo crediticio avanzado. Genera proyecciones ROI, análisis de amortización y documentos PDF profesionales listos para presentar a instituciones financieras.',
      descripcionLarga: 'Plataforma SaaS que automatiza el análisis de viabilidad financiera de créditos inmobiliarios. Incluye modelo de riesgo con 8 factores de evaluación, dashboard ejecutivo con 15+ métricas (IRR, NPV, DTI, LTV, CAT), análisis competitivo de mercado, y sistema de gestión de simulaciones estilo CAYCO.',
      metricas: [
        { label: 'Ahorro', value: '75%', sublabel: 'vs análisis tradicional' },
        { label: 'Simulaciones', value: '1,247', sublabel: 'realizadas' },
        { label: 'Precisión', value: '90%', sublabel: 'en aprobaciones' }
      ],
      caracteristicas: [
        'Modelo de riesgo crediticio con 8 factores',
        'Proyecciones financieras (IRR, NPV, TIR, DTI, LTV)',
        'Dashboard ejecutivo con 15+ métricas clave',
        'Gestión de simulaciones con workflow 5 estados',
        'Análisis competitivo vs 6+ desarrollos',
        'Equity build-up y proyección de plusvalía',
        'Tabla de amortización mes a mes',
        'Documentos PDF profesionales para bancos'
      ],
      entregables: [
        'Dashboard interactivo en tiempo real',
        'Reporte PDF ejecutivo',
        'Tabla de amortización exportable',
        'Análisis de sensibilidad (3 escenarios)',
        'Historial de simulaciones'
      ],
      pricing: 'Desde $20,000 MXN/mes',
      timeline: 'Implementación: 24-48 horas',
      cta: 'Ir al Simulador',
      ctaAction: () => onNavigate('simulador'),
      color: 'teseo',
      badge: 'Más Popular',
      guideView: 'simulador-financiero-guide',
      tipo: 'saas'
    },
    {
      icon: Database,
      nombre: 'Alpine Data Dashboard',
      tagline: 'Inteligencia de mercado inmobiliario',
      descripcion: 'Plataforma analítica con 50+ bases de datos para insights del mercado inmobiliario mexicano. Explorador de propiedades, análisis con IA, alertas de oportunidades y reportes automáticos.',
      metricas: [
        { label: 'Bases', value: '50+', sublabel: 'de datos integradas' },
        { label: 'Propiedades', value: '10K+', sublabel: 'en catálogo' },
        { label: 'Cobertura', value: 'Nacional', sublabel: 'México' }
      ],
      caracteristicas: [
        'Explorador de propiedades con filtros avanzados',
        'Análisis de mercado con IA generativa',
        'Comparativos de desarrollos similares',
        'Alertas de oportunidades personalizadas',
        'Reportes automáticos semanales',
        'API REST para integradores',
        'Dashboard personalizable',
        'Exportación de datos (CSV, Excel, PDF)'
      ],
      entregables: [
        'Acceso a plataforma web',
        'API key para integraciones',
        'Onboarding y capacitación',
        'Reportes semanales automáticos'
      ],
      pricing: 'Planes desde $5,000 MXN/mes',
      timeline: 'Activación: 24 horas',
      cta: 'Ir a Plataforma',
      ctaAction: () => window.open('https://www.datalpine.mx', '_blank'),
      color: 'tech',
      badge: 'SaaS',
      external: true,
      guideView: 'alpine-dashboard-guide',
      tipo: 'saas'
    }
  ]

  // Servicios de Consultoría
  const serviciosConsultoria = [
    {
      icon: BarChart3,
      nombre: 'Análisis de Mercado Econométrico',
      tagline: 'Panorama econométrico con <5% de margen de error',
      descripcion: 'Reporte completo con modelos hedónicos, análisis demográfico, proyecciones Monte Carlo y benchmarking de 15-25 proyectos competidores. Procesamos +3M data points para insights accionables.',
      descripcionLarga: 'Estudio integral del mercado inmobiliario con 9 secciones: Visión General del Mercado, Análisis de Industria, Mercado Inmobiliario por Percentiles, Clasificación y Segmentación de Mercado, Análisis de Oferta, Regiones y Colonias Circunvecinas, Identificación de Cliente Potencial (mercado nacional y extranjero), Análisis de Créditos, y Medios de Transporte/Localización (TOD). Incluye análisis de amenidades, preferencias de producto y estadísticas salariales por ocupación.',
      metricas: [
        { label: 'ROI', value: '+6.3%', sublabel: 'promedio clientes' },
        { label: 'Entrega', value: '15-20 días', sublabel: 'análisis completo' },
        { label: 'Precisión', value: '<5%', sublabel: 'margen de error' }
      ],
      caracteristicas: [
        'Análisis demográfico nacional y extranjero',
        'Modelo de precios hedónicos comprobado',
        'Proyecciones Monte Carlo multi-escenario',
        'Benchmarking competitivo de 15-25 proyectos',
        'Análisis TOD (Transit-Oriented Development)',
        'Identificación de cliente potencial por segmento',
        'Estadísticas de empleo y ocupaciones salariales',
        'Análisis de amenidades y servicios',
        'Mapas de heat con localización de valor',
        'Reporte ejecutivo con 9 secciones'
      ],
      entregables: [
        'Reporte ejecutivo PDF (80-120 páginas)',
        'Dashboard interactivo con datos',
        'Mapas GEO con heat maps',
        'Base de datos de competidores',
        'Presentación ejecutiva (PPT)',
        'Sesión de Q&A post-entrega'
      ],
      pricing: 'Desde $150,000 MXN por proyecto',
      timeline: 'Entrega: 15-20 días hábiles',
      cta: 'Información del Servicio',
      ctaAction: () => onNavigate('analisis-mercado-guide'),
      color: 'tech',
      badge: 'Tier 1',
      tier: 'foundational',
      guideView: 'analisis-mercado-guide',
      tipo: 'consultoria'
    },
    {
      icon: Layers,
      nombre: 'Optimización de Producto Inmobiliario',
      tagline: 'Mejora rentabilidad, absorción y velocidad de venta',
      descripcion: 'Análisis con IA de tendencias visuales (Pinterest/Instagram), evaluación de 7 categorías de amenidades, y cálculo de ROI por cada feature. Optimiza tu mezcla de productos con data, no intuición.',
      descripcionLarga: 'Servicio de consultoría que combina análisis de datos tradicional con computer vision para identificar tendencias visuales en redes sociales. Procesamos imágenes de Pinterest e Instagram para detectar preferencias de colores, estilos y acabados. Evaluamos 7 categorías de amenidades (Lujo, Entretenimiento, Sostenibilidad, Tecnológicas, Funcionales, Estéticas, Servicios Complementarios) con análisis financiero de costos vs impacto en velocidad de venta.',
      metricas: [
        { label: 'CAC', value: '-18%', sublabel: 'reducción promedio' },
        { label: 'Velocidad', value: '+8%', sublabel: 'aumento en ventas' },
        { label: 'ROI Amenidades', value: '+12%', sublabel: 'vs baseline' }
      ],
      caracteristicas: [
        'Análisis de mercado y tendencias de color',
        'Procesamiento de imágenes con algoritmos IA',
        'Identificación de tendencias visuales (Pinterest/Instagram)',
        'Evaluación de 7 categorías de amenidades',
        'Evaluación de servicios complementarios (seguridad, lobby, mantenimiento)',
        'Análisis financiero: costo de implementación vs ROI',
        'Evaluación de impacto en tiempo de venta',
        'Validación de selección de amenidades',
        'Análisis demográfico y de precios',
        'Recomendaciones priorizadas por impacto'
      ],
      entregables: [
        'Reporte de optimización de producto',
        'Matriz de decisión de amenidades (ROI vs Costo)',
        'Análisis de tendencias visuales con ejemplos',
        'Recomendaciones priorizadas (top 10)',
        'Dashboard de monitoreo de tendencias'
      ],
      pricing: 'Desde $180,000 MXN por proyecto',
      timeline: 'Entrega: 12-15 días hábiles',
      cta: 'Información del Servicio',
      ctaAction: () => onNavigate('optimizacion-mix-guide'),
      color: 'success',
      badge: 'Tier 2',
      tier: 'optimization',
      guideView: 'optimizacion-mix-guide',
      tipo: 'consultoria'
    },
    {
      icon: Building2,
      nombre: 'Desarrollo de Producto Inmobiliario',
      tagline: 'Crea el producto óptimo desde cero con data econométrica',
      descripcion: 'Diseño completo de producto inmobiliario basado en modelos econométricos. Partiendo desde cero, generamos el mejor producto posible mediante análisis de demanda, tendencias de mercado, optimización de mix y selección de amenidades.',
      descripcionLarga: 'Servicio integral que combina todas las técnicas de Datalpine para diseñar desde cero el producto inmobiliario óptimo para tu terreno. Incluye: análisis profundo del contexto inicial (ubicación, competencia, regulación), research de mercado con 50+ fuentes, identificación de tendencias (visual trends, preferencias), definición de concepto arquitectónico data-driven, optimización de mix de producto (tipologías, m², distribución), diseño de amenidades ROI-driven, validación financiera completa (TIR, VAN, sensibilidad), y plan de implementación con roadmap.',
      metricas: [
        { label: 'ROI', value: '+15%', sublabel: 'vs desarrollo intuitivo' },
        { label: 'Velocidad', value: '+12%', sublabel: 'absorción de mercado' },
        { label: 'Precisión', value: '<5%', sublabel: 'error en demanda' }
      ],
      caracteristicas: [
        'Análisis de contexto inicial completo',
        'Research de mercado con 50+ fuentes de datos',
        'Identificación de tendencias visuales (IA + Pinterest/Instagram)',
        'Definición de concepto arquitectónico basado en data',
        'Optimización de mix de producto (tipologías óptimas)',
        'Diseño de amenidades con análisis ROI',
        'Validación financiera integral (TIR, VAN, payback)',
        'Análisis de sensibilidad multi-escenario',
        'Plan de implementación con roadmap detallado',
        'Benchmarking competitivo exhaustivo'
      ],
      entregables: [
        'Reporte ejecutivo de desarrollo de producto (120-150 páginas)',
        'Concepto arquitectónico recomendado',
        'Mix de producto óptimo justificado',
        'Catálogo de amenidades priorizadas por ROI',
        'Modelo financiero completo (Excel)',
        'Presentación ejecutiva para inversionistas',
        'Sesión estratégica con equipo directivo'
      ],
      pricing: 'Desde $220,000 MXN por proyecto',
      timeline: 'Entrega: 18-25 días hábiles',
      cta: 'Información del Servicio',
      ctaAction: () => onNavigate('desarrollo-producto-guide'),
      color: 'teseo',
      badge: 'Tier 3',
      tier: 'strategic',
      guideView: 'desarrollo-producto-guide',
      tipo: 'consultoria'
    },
    {
      icon: Zap,
      nombre: 'Algoritmo de Precios Dinámicos',
      tagline: 'Revenue management inmobiliario con IA',
      descripcion: 'Sistema de pricing inteligente con modelos hedónicos y simulaciones Monte Carlo. Ajusta precios según demanda, inventario y competencia. Análisis de elasticidad precio-demanda y riesgo de precios vs tiempo de venta.',
      descripcionLarga: 'Plataforma de revenue management que utiliza algoritmos avanzados para optimizar precios en tiempo real. Incluye 6 módulos: Análisis de Precios de Mercado (tendencias, competencia, segmentación regional), Análisis por Segmento (comportamiento, preferencias, elasticidad), Análisis de Sensibilidad del Precio, Modelo de Precios Dinámicos con algoritmos propietarios, Evaluación de Riesgo (porcentaje de ganancia vs tiempo de venta), y Simulaciones Monte Carlo con múltiples escenarios.',
      metricas: [
        { label: 'Ganancia', value: '+3.6%', sublabel: 'adicional promedio' },
        { label: 'Share', value: '28%', sublabel: 'de ganancia incremental' },
        { label: 'Elasticidad', value: '<0.05', sublabel: 'error en predicción' }
      ],
      caracteristicas: [
        'Análisis de tendencias de precios de mercado',
        'Comparación en tiempo real con competidores',
        'Segmentación de precios por región',
        'Determinación de elasticidad precio-demanda',
        'Algoritmos hedónicos y Monte Carlo',
        'Evaluación de riesgo: ganancia vs tiempo de venta',
        'Simulaciones con múltiples escenarios',
        'Integración del modelo en tu sistema (API)',
        'Dashboard analítico con alertas',
        'Monitoreo 24/7 de competencia'
      ],
      entregables: [
        'Algoritmo de precios dinámicos (API)',
        'Dashboard de revenue management',
        'Reporte de elasticidad precio-demanda',
        'Simulaciones de escenarios (optimista/base/pesimista)',
        'Integración con CRM/ERP',
        'Soporte técnico mensual'
      ],
      pricing: 'Revenue Share (28% de ganancia incremental)',
      timeline: 'Implementación: 20-25 días',
      cta: 'Contactar',
      ctaAction: () => window.open('https://wa.me/527713306407', '_blank'),
      color: 'warning',
      badge: 'Innovador',
      guideView: 'precios-dinamicos-guide',
      tipo: 'consultoria'
    },
    {
      icon: MapPin,
      nombre: 'Análisis de Vocación de Terreno',
      tagline: 'Determina la vocación ideal con forecast econométrico',
      descripcion: 'Análisis de viabilidad para desarrollo habitacional, comercial, industrial o mixto. Incluye modelos econométricos de inversión, simulaciones Monte Carlo, y matriz de decisión ponderada con recomendación técnica.',
      descripcionLarga: 'Estudio técnico de factibilidad que analiza 3 vocaciones posibles: Habitacional, Habitacional-Comercial (uso mixto), e Industrial (bodegas/logística). Para cada vocación calculamos: demanda potencial, sinergia de usos, ventaja competitiva, modelo financiero completo (TIR, VAN, payback), análisis de riesgo multivariable, y métricas de rentabilidad. El reporte incluye benchmarking con desarrollos similares, análisis del contexto macroeconómico regional, evaluación de conectividad y TOD, proyecciones demográficas, y simulaciones Monte Carlo con 10,000 iteraciones.',
      metricas: [
        { label: 'ROI', value: '+8.5%', sublabel: 'por decisión óptima' },
        { label: 'Precisión', value: '<5%', sublabel: 'en forecast de demanda' },
        { label: 'Escenarios', value: '10K+', sublabel: 'simulaciones Monte Carlo' }
      ],
      caracteristicas: [
        'Análisis del entorno macroeconómico regional',
        'Análisis de mercado inmobiliario local',
        'Modelado econométrico para cada vocación',
        'Simulaciones Monte Carlo (10,000 iteraciones)',
        'Matriz de decisión cuantitativa ponderada',
        'Análisis de riesgo-retorno multivariable',
        'Evaluación de ubicación y conectividad (TOD)',
        'Benchmarking con proyectos similares',
        'Proyecciones demográficas a 5-10 años',
        'Recomendación econométrica final'
      ],
      entregables: [
        'Reporte de viabilidad completo (100-150 páginas)',
        'Matriz de decisión cuantitativa',
        'Modelos financieros por vocación (Excel)',
        'Simulaciones Monte Carlo con distribuciones',
        'Presentación ejecutiva con recomendación',
        'Sesión estratégica con equipo directivo'
      ],
      pricing: 'Desde $195,000 MXN por terreno',
      timeline: 'Entrega: 18-22 días hábiles',
      cta: 'Información del Servicio',
      ctaAction: () => onNavigate('vocacion-suelo-guide'),
      color: 'success',
      badge: 'Tier 3',
      tier: 'strategic',
      guideView: 'vocacion-suelo-guide',
      tipo: 'consultoria'
    },
    {
      icon: Target,
      nombre: 'Análisis de Inversión Inmobiliaria',
      tagline: 'Respaldo técnico para venta de terrenos premium',
      descripcion: 'Análisis integral para inversionistas y desarrolladores: viabilidad técnica, estudios de mercado, proyecciones econométricas, y ventaja competitiva. Identifica oportunidades de inversión con análisis GEO competitivo y optimización de producto.',
      descripcionLarga: 'Reporte econométrico completo que proporciona respaldo técnico para la venta de terrenos a inversionistas desarrolladores. Incluye análisis de oportunidad de inversión, contexto macroeconómico regional, inteligencia inmobiliaria (perspectiva del mercado, gaps de oferta, estudio GEO competitivo), y análisis de cliente potencial con optimización de producto. Metodología basada en 50+ fuentes de datos con técnicas avanzadas de GIS, ML y modelado predictivo.',
      metricas: [
        { label: 'Fuentes', value: '50+', sublabel: 'datos validados' },
        { label: 'Análisis', value: '360°', sublabel: 'visión integral' },
        { label: 'ROI', value: '+15%', sublabel: 'vs mercado' }
      ],
      caracteristicas: [
        'Marco estratégico con contexto de inversión',
        'Análisis macroeconómico regional (PIB, crecimiento, plusvalía)',
        'Inteligencia inmobiliaria y gaps de mercado',
        'Estudio GEO competitivo con mapeo de ubicación',
        'Identificación de cliente potencial por segmento',
        'Optimización de producto para máximo ROI',
        'Proyecciones econométricas y análisis de sensibilidad',
        'Ventaja competitiva y positioning estratégico',
        'Respaldo técnico para pitch a inversionistas',
        'Metodología Teseo Data Lab con validación cruzada'
      ],
      entregables: [
        'Reporte PDF Ejecutivo (100-150 páginas)',
        'Análisis de oportunidad de inversión',
        'Estudios demográficos y proyecciones',
        'Mapas GIS con análisis competitivo',
        'Cliente potencial y segmentación',
        'Presentación ejecutiva para inversionistas'
      ],
      pricing: 'Desde $195,000 MXN por terreno',
      timeline: 'Entrega: 20-25 días hábiles',
      cta: 'Información del Servicio',
      ctaAction: () => onNavigate('analisis-inversion-guide'),
      color: 'warning',
      badge: 'Tier 3',
      tier: 'strategic',
      guideView: 'analisis-inversion-guide',
      tipo: 'consultoria'
    }
  ]

  // Combinar todos los servicios para compatibilidad con el código existente
  const servicios = [...serviciosSaaS, ...serviciosConsultoria]

  // Casos de éxito reales (basados en LinkedIn y proyectos)
  const casosExito = [
    {
      nombre: 'Querétaro',
      ubicacion: 'El Marqués, Querétaro',
      tipo: 'Desarrollo Mixto (Zibatá)',
      metrica: '90%',
      metricaLabel: 'Ocupación 1ra Fase',
      resultado: 'Análisis de compradores foráneos y vocación de terreno. Logramos 90% de ocupación mediante identificación precisa de cliente potencial y optimización de mezcla de productos.',
      destacados: ['Motor económico regional', 'Polo de atracción nacional', 'Nearshoring'],
      color: 'warning',
      icon: Target
    },
    {
      nombre: 'Guadalajara',
      ubicacion: 'Guadalajara, Jalisco',
      tipo: 'Vivienda Vertical',
      metrica: '+12%',
      metricaLabel: 'Plusvalía Anual',
      resultado: 'Análisis de plusvalía y compradores foráneos para desarrollo vertical en zona estratégica. Identificamos zonas con mayor potencial de rentabilidad y crecimiento.',
      destacados: ['Compradores foráneos', 'Usos mixtos', 'Centro económico'],
      color: 'success',
      icon: TrendingUp
    },
    {
      nombre: 'Los Cabos',
      ubicacion: 'Los Cabos, BCS',
      tipo: 'Mercado Global',
      metrica: '+15%',
      metricaLabel: 'ROI vs Nacional',
      resultado: 'Análisis de mercado inmobiliario global con inversión extranjera. Identificamos oportunidades en vivienda de retiro, renta vacacional y proyectos mixtos frente al mar.',
      destacados: ['Inversión extranjera', 'Rentas vacacionales', 'Plusvalía premium'],
      color: 'tech',
      icon: Building2
    },
    {
      nombre: 'Pachuca',
      ubicacion: 'Pachuca, Hidalgo',
      tipo: 'Polo Inmobiliario',
      metrica: '+18%',
      metricaLabel: 'Crecimiento Demanda',
      resultado: 'Análisis de mercado impulsado por cercanía CDMX y compradores foráneos. Identificamos zonas estratégicas para desarrollo habitacional y comercial.',
      destacados: ['Cercanía CDMX', 'Demanda foránea', 'Crecimiento urbano'],
      color: 'teseo',
      icon: MapPin
    },
    {
      nombre: 'Puebla',
      ubicacion: 'Puebla, Puebla',
      tipo: 'Centro del País',
      metrica: '+10%',
      metricaLabel: 'Plusvalía Centro',
      resultado: 'Análisis de plusvalía inmobiliaria en una de las ciudades con mayor crecimiento del centro. Identificamos tendencias y zonas con mayor potencial para inversionistas.',
      destacados: ['Plusvalía sostenida', 'Compradores foráneos', 'Seguridad patrimonial'],
      color: 'success',
      icon: TrendingUp
    },
    {
      nombre: 'Puerto Vallarta',
      ubicacion: 'Puerto Vallarta, Jalisco',
      tipo: 'Turístico Premium',
      metrica: '-18%',
      metricaLabel: 'Reducción CAC',
      resultado: 'Análisis de inversión extranjera y rentabilidad turística. Optimizamos estrategia de comercialización reduciendo CAC 18% en desarrollo de condominios de lujo (Le Curve).',
      destacados: ['Inversión extranjera', 'Reto asequibilidad', 'Zonas rentables'],
      color: 'tech',
      icon: Zap
    }
  ]

  // Ciudades con cobertura (basado en LinkedIn)
  const ciudadesCobertura = [
    { nombre: 'Querétaro', estado: 'Querétaro', proyectos: 142, destacado: 'Nearshoring', color: 'warning' },
    { nombre: 'Guadalajara', estado: 'Jalisco', proyectos: 118, destacado: '+12% plusvalía', color: 'success' },
    { nombre: 'CDMX', estado: 'Ciudad de México', proyectos: 97, destacado: 'Hub nacional', color: 'teseo' },
    { nombre: 'Monterrey', estado: 'Nuevo León', proyectos: 84, destacado: 'Industrial', color: 'tech' },
    { nombre: 'Puerto Vallarta', estado: 'Jalisco', proyectos: 76, destacado: 'Mercado global', color: 'tech' },
    { nombre: 'Los Cabos', estado: 'BCS', proyectos: 68, destacado: '+15% ROI', color: 'success' },
    { nombre: 'Puebla', estado: 'Puebla', proyectos: 62, destacado: 'Plusvalía centro', color: 'success' },
    { nombre: 'Pachuca', estado: 'Hidalgo', proyectos: 58, destacado: '+18% demanda', color: 'warning' },
    { nombre: 'Mérida', estado: 'Yucatán', proyectos: 51, destacado: 'Crecimiento', color: 'success' },
    { nombre: 'Veracruz', estado: 'Veracruz', proyectos: 44, destacado: 'Puerto estratégico', color: 'tech' },
    { nombre: 'Cancún', estado: 'Q. Roo', proyectos: 39, destacado: 'Turismo premium', color: 'teseo' },
    { nombre: 'Playa del Carmen', estado: 'Q. Roo', proyectos: 28, destacado: 'Riviera Maya', color: 'tech' }
  ]

  // Proceso de consultoría (¿Cómo funciona?)
  const procesoConsultoria = [
    {
      numero: '01',
      titulo: 'Contacto Inicial',
      descripcion: 'Nos cuentas tu proyecto: ubicación, tipo de desarrollo, objetivos financieros y timeline. Agenda una videollamada de 30 min o escríbenos por WhatsApp.',
      timing: '2-3 días',
      tips: ['Ten a la mano ubicación del terreno', 'Define objetivos claros (ROI, velocidad de venta, segmento objetivo)', 'Presupuesto estimado del proyecto'],
      icon: 'FileText',
      color: 'teseo'
    },
    {
      numero: '02',
      titulo: 'Propuesta Técnica',
      descripcion: 'Generamos cotización detallada y alcance del proyecto. Definimos entregables, metodología, timeline y términos comerciales.',
      timing: '1-2 días',
      tips: ['Revisamos juntos el alcance propuesto', 'Ajustamos entregables según necesidades', 'Aclaramos dudas sobre metodología'],
      icon: 'CheckCircle',
      color: 'success'
    },
    {
      numero: '03',
      titulo: 'Recolección de Datos',
      descripcion: 'Integramos 50+ fuentes públicas (INEGI, CONAVI, Banxico, MLS) y bases propietarias exclusivas. Incluye nuestra base de demanda con 53,000 registros de clientes potenciales para medir tendencias en tiempo real.',
      timing: '3-5 días',
      tips: ['Data pública + bases privadas propietarias', '53K registros de demanda real para tendencias', 'Validación cruzada con múltiples fuentes'],
      icon: 'Database',
      color: 'tech'
    },
    {
      numero: '04',
      titulo: 'Data Econometría + ML',
      descripcion: 'Aplicamos modelos hedónicos, simulaciones Monte Carlo (10K iteraciones), k-fold validation, y análisis de sensibilidad. R² > 0.85, RMSE < 5%.',
      timing: '5-10 días',
      tips: ['Modelos comprobados matemáticamente', 'Simulaciones multi-escenario', 'Documentamos todos los supuestos'],
      icon: 'TrendingUp',
      color: 'warning'
    },
    {
      numero: '05',
      titulo: 'Validación',
      descripcion: 'Backtesting con proyectos históricos, validación cruzada k-fold, y algoritmos de comprobación matemática (R², RMSE, MAE, intervalos de confianza). Verificamos precisión ex-post con casos reales.',
      timing: '2-3 días',
      tips: ['Comprobación matemática rigurosa (R² > 0.85)', 'Backtesting con datos históricos validados', 'Intervalos de confianza y métricas de error'],
      icon: 'Shield',
      color: 'success'
    },
    {
      numero: '06',
      titulo: 'Entrega',
      descripcion: 'Reporte PDF Ejecutivo (80-150 páginas), Presentación PPT Ejecutiva, y sesión de Q&A con tu equipo directivo. Soporte 30 días incluido.',
      timing: '1 día',
      tips: ['Reporte PDF completo y detallado', 'Presentación ejecutiva PPT lista para junta', '30 días de soporte + 1 revisión menor gratis'],
      icon: 'Award',
      color: 'teseo'
    }
  ]

  // Funciones auxiliares para el calculador multiservicio
  const parsePricing = (pricingString) => {
    // Extraer número de strings como "Desde $150,000 MXN por proyecto" o "$20,000 MXN/mes"
    const match = pricingString.match(/\$([0-9,]+)/)
    if (match) {
      return parseInt(match[1].replace(/,/g, ''))
    }
    return 0
  }

  const extractROI = (servicio) => {
    // Buscar métrica de ROI en el array de métricas
    const roiMetrica = servicio.metricas.find(m => m.label === 'ROI' || m.label === 'Ahorro' || m.label === 'Ganancia' || m.label === 'CAC')
    if (!roiMetrica) return 0.05 // ROI default 5%

    // Extraer porcentaje del value (ej: "+6.3%", "-18%", "+15%")
    const match = roiMetrica.value.match(/([+-]?\d+\.?\d*)%/)
    if (match) {
      return Math.abs(parseFloat(match[1])) / 100 // Convertir a decimal
    }
    return 0.05
  }

  const toggleServicio = (servicioNombre) => {
    if (serviciosSeleccionados.includes(servicioNombre)) {
      setServiciosSeleccionados(serviciosSeleccionados.filter(s => s !== servicioNombre))
    } else {
      setServiciosSeleccionados([...serviciosSeleccionados, servicioNombre])
    }
  }

  // Calcular ROI multiservicio
  const calcularROIMultiservicio = () => {
    if (serviciosSeleccionados.length === 0) {
      return {
        servicios: [],
        costoAnualTotal: 0,
        beneficioTotal: 0,
        roiTotal: 0
      }
    }

    const serviciosCalculados = serviciosSeleccionados.map(nombreServicio => {
      const servicio = servicios.find(s => s.nombre === nombreServicio)
      if (!servicio) return null

      const costoAnual = parsePricing(servicio.pricing)
      const roiPorcentaje = extractROI(servicio)
      const beneficioEstimado = inversionInicial * roiPorcentaje

      return {
        nombre: servicio.nombre,
        costoAnual,
        roiPorcentaje,
        beneficioEstimado,
        color: servicio.color,
        tipo: servicio.tipo
      }
    }).filter(s => s !== null)

    const costoAnualTotal = serviciosCalculados.reduce((acc, s) => acc + s.costoAnual, 0)
    const beneficioTotal = serviciosCalculados.reduce((acc, s) => acc + s.beneficioEstimado, 0)
    const roiTotal = costoAnualTotal > 0 ? ((beneficioTotal - costoAnualTotal) / costoAnualTotal) * 100 : 0

    return {
      servicios: serviciosCalculados,
      costoAnualTotal,
      beneficioTotal,
      roiTotal,
      gananciaLiquida: beneficioTotal - costoAnualTotal
    }
  }

  const roiMultiservicio = calcularROIMultiservicio()

  const dataComparativa = [
    { mes: 'Ene', sinDatapine: 50, conDatapine: 53 },
    { mes: 'Feb', sinDatapine: 50, conDatapine: 56 },
    { mes: 'Mar', sinDatapine: 50, conDatapine: 59 },
    { mes: 'Abr', sinDatapine: 50, conDatapine: 62 },
    { mes: 'May', sinDatapine: 50, conDatapine: 65 },
    { mes: 'Jun', sinDatapine: 50, conDatapine: 68 }
  ]

  // FAQ - Preguntas Frecuentes
  const preguntasFAQ = [
    {
      pregunta: '¿Qué incluye el Análisis de Mercado Econométrico?',
      respuesta: 'El análisis incluye 9 secciones completas: Visión General del Mercado, Análisis de Industria, Mercado Inmobiliario por Percentiles, Clasificación y Segmentación de Mercado, Análisis de Oferta, Regiones y Colonias Circunvecinas, Identificación de Cliente Potencial (nacional y extranjero), Análisis de Créditos, y Medios de Transporte/Localización (TOD). Procesamos +3M data points con modelos hedónicos y simulaciones Monte Carlo. Entregamos reporte PDF de 80-120 páginas, dashboard interactivo, mapas GEO con heat maps, base de datos de competidores, presentación ejecutiva (PPT), y sesión de Q&A post-entrega. Precisión <5% de margen de error.'
    },
    {
      pregunta: '¿Cuánto tiempo toma completar un análisis?',
      respuesta: 'Los tiempos de entrega varían por servicio: Simulador Financiero (24-48 horas de implementación), Análisis de Mercado Econométrico (15-20 días hábiles), Optimización de Producto (12-15 días), Algoritmo de Precios Dinámicos (20-25 días de implementación), Análisis de Vocación de Terreno (18-22 días), y Alpine Dashboard (24 horas de activación). Todos los plazos incluyen sesión de presentación y Q&A con el equipo.'
    },
    {
      pregunta: '¿Cómo determinan el pricing de los servicios?',
      respuesta: 'El Simulador Financiero opera con modelo de suscripción mensual desde $20,000 MXN (Tier 1: 1-30 unidades), escalando a $25,000 (Tier 2: 31-60) y $30,000 (Tier 3: 61-100). Los análisis de consultoría son proyectos únicos de $225,000 MXN (Análisis de Mercado, Optimización de Producto) o $275,000 MXN (Vocación de Terreno). El Algoritmo de Precios Dinámicos trabaja con Revenue Share del 28% de la ganancia incremental generada. Alpine Dashboard tiene planes desde $5,000 MXN/mes. Todos los precios incluyen soporte, sesiones de Q&A y actualizaciones.'
    },
    {
      pregunta: '¿Qué bases de datos utilizan para los análisis?',
      respuesta: 'Procesamos 50+ bases de datos que incluyen: INEGI (censos, DENUE, cartografía), CONAVI (créditos hipotecarios), Banxico (indicadores económicos), registros públicos de propiedad, MLS (Multiple Listing Service), portales inmobiliarios (Propiedades.com, Inmuebles24, Vivanuncios), bases propietarias de desarrollos, estudios de mercado especializados, datos de movilidad y tránsito, información socioeconómica por colonia, y benchmarking competitivo. Todos los datos son validados y normalizados con técnicas de data quality.'
    },
    {
      pregunta: '¿Cómo validan la precisión de sus modelos?',
      respuesta: 'Utilizamos validación cruzada (k-fold) con división 80/20 de datos entrenamiento/prueba. Los modelos hedónicos tienen R² > 0.85 y RMSE < 5%. Las simulaciones Monte Carlo ejecutan 10,000 iteraciones para capturar distribuciones de probabilidad. Aplicamos backtesting con proyectos históricos verificando precisión ex-post. Comparamos predicciones vs resultados reales cada trimestre. En el Análisis de Mercado mantenemos <5% de margen de error, en Vocación de Terreno <5% en forecast de demanda, y en Precios Dinámicos <0.05 en elasticidad precio-demanda. Documentamos toda la metodología y supuestos en cada reporte.'
    },
    {
      pregunta: '¿Puedo ver un reporte de ejemplo antes de contratar?',
      respuesta: 'Sí, ofrecemos dos opciones: (1) Consulta inicial gratuita de 30 minutos donde mostramos casos de éxito similares a tu proyecto (Le Curve, Rancho Nuevo, Zibatá) con extractos de reportes reales, y (2) Análisis preliminar de factibilidad con costo de $45,000 MXN (deducible del proyecto completo si decides continuar) que incluye resumen ejecutivo de 15-20 páginas con hallazgos clave. Esto te permite evaluar nuestra metodología y estilo de reporte antes de comprometerte al proyecto completo. Agenda tu consulta vía WhatsApp o desde la página de servicios.'
    },
    {
      pregunta: '¿Dan soporte post-entrega?',
      respuesta: 'Absolutamente. Todos los proyectos incluyen: (1) Sesión de presentación de resultados con tu equipo directivo, (2) Sesión de Q&A para resolver dudas sobre el reporte, (3) 30 días de soporte vía email/WhatsApp para consultas adicionales, (4) 1 revisión menor sin costo si necesitas ajustar algún supuesto, y (5) Acceso al dashboard interactivo por 90 días (donde aplique). Para el Simulador y Alpine Dashboard el soporte es continuo mientras mantengas la suscripción activa. También ofrecemos contratos de soporte extendido y actualizaciones trimestrales/anuales con descuento para clientes recurrentes.'
    },
    {
      pregunta: '¿Trabajan con proyectos fuera de México?',
      respuesta: 'Actualmente nos especializamos en el mercado inmobiliario mexicano debido a nuestra profunda integración con bases de datos locales (INEGI, CONAVI, Banxico, registros públicos). Sin embargo, para proyectos en Latinoamérica (especialmente Colombia, Chile, Perú) podemos adaptar nuestra metodología si el cliente proporciona fuentes de datos equivalentes. El análisis tendría un sobrecosto del 35-50% y tiempo de entrega extendido (+10 días) para adaptación y validación de modelos. Para proyectos fuera de LATAM, recomendamos partnerships con firmas locales. Contáctanos para evaluar viabilidad caso por caso.'
    },
    {
      pregunta: '¿Qué diferencia a Datalpine de consultorías tradicionales?',
      respuesta: 'Tres diferencias clave: (1) Velocidad: Entregamos en 15-20 días vs 6-12 semanas de consultorías tradicionales gracias a automatización y pipelines de datos pre-construidos. (2) Costo: 73% más económico ($225K vs $850K promedio de consultorías big-4) manteniendo igual o mayor rigor técnico. (3) Modelos cuantitativos: Usamos econometría avanzada (hedónicos, Monte Carlo, elasticidades) con <5% de error vs análisis cualitativos subjetivos. Además, todos nuestros reportes incluyen dashboards interactivos y bases de datos exportables, no solo PDFs estáticos. Somos data-driven end-to-end.'
    },
    {
      pregunta: '¿Ofrecen planes personalizados o paquetes?',
      respuesta: 'Sí, ofrecemos tres tipos de paquetes: (1) Paquete Lanzamiento: Análisis de Mercado + Optimización de Producto por $395,000 (ahorro de $55K), (2) Paquete Growth: Todo lo anterior + Algoritmo de Precios por $575,000 + Revenue Share, y (3) Paquete Enterprise: Todos los servicios + Simulador (1 año) + Alpine Dashboard + soporte prioritario por $750,000/año. También creamos planes custom para desarrolladores con múltiples proyectos simultáneos (descuentos 15-25% por volumen). Los clientes recurrentes acceden a Retainer mensual con horas pre-pagadas. Agenda una llamada para diseñar un plan específico para tu portfolio.'
    },
    {
      pregunta: '¿Cuál es el proyecto mínimo que aceptan?',
      respuesta: 'Para mantener la calidad y rentabilidad, establecemos mínimos por servicio: Análisis de Mercado Econométrico (proyectos $30M+ MXN de inversión total), Optimización de Producto (desarrollos con 15+ unidades), Vocación de Terreno (terrenos $10M+ MXN de valor), y Algoritmo de Precios (inventario de 20+ unidades activas). El Simulador Financiero y Alpine Dashboard no tienen mínimos, son accesibles para cualquier desarrollador. Si tu proyecto es menor pero estratégico, considera el Análisis Preliminar de $45K como alternativa escalable. Contáctanos para evaluar fit y posibles excepciones.'
    },
    {
      pregunta: '¿Tienen casos de éxito en mi ciudad/tipo de proyecto?',
      respuesta: 'Hemos trabajado en 847 proyectos a nivel nacional cubriendo: Desarrollos verticales (Le Curve en Vallarta, torres en CDMX/MTY/GDL), Fraccionamientos horizontales (Rancho Nuevo en Tulancingo, desarrollos en Querétaro/Mérida), Usos mixtos (Zibatá en Querétaro, centros comerciales), Proyectos industriales/logísticos (parques en Puebla/Bajío), y Lotes residenciales (múltiples ciudades). Para verificar experiencia específica en tu ciudad y tipo de proyecto, agenda una consulta donde compartiremos casos similares con métricas reales. También podemos conectarte con clientes de referencia (con su autorización) para que valides nuestra experiencia de primera mano.'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-industrial-900 via-industrial-800 to-industrial-900 industrial-grid">

      {/* ============================================
          HERO SECTION
          ============================================ */}
      <section className="relative py-20 px-4 overflow-hidden min-h-[90vh] flex items-center">
        <div className="max-w-7xl mx-auto w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Columna Izquierda */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <motion.div
                className="inline-flex items-center gap-2 px-4 py-2 bg-teseo-500/10 border border-teseo-500/30 rounded-full mb-6"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
              >
                <div className="w-2 h-2 bg-teseo-400 rounded-full animate-pulse" />
                <span className="text-teseo-400 text-sm font-semibold">
                  #1 en Data Science Inmobiliario
                </span>
              </motion.div>

              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
                Análisis Inmobiliario
                <span className="block glow-text mt-2">
                  con Data Science
                </span>
              </h1>

              <p className="text-xl md:text-2xl text-industrial-300 mb-8 leading-relaxed">
                Identifica zonas con mayor potencial de crecimiento mediante decisiones basadas en datos reales de 50+ fuentes
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <motion.button
                  onClick={() => onNavigate('simulador')}
                  className="btn-primary py-4 px-8 text-lg flex items-center justify-center gap-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Calculator size={20} />
                  <span>Probar Simulador</span>
                  <ArrowRight size={20} />
                </motion.button>

                <motion.button
                  onClick={() => onNavigate('services')}
                  className="btn-secondary py-4 px-8 text-lg flex items-center justify-center gap-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Play size={20} />
                  <span>Ver Servicios</span>
                </motion.button>
              </div>

              {/* Trust Signals */}
              <div className="flex flex-wrap items-center gap-6 text-sm">
                <div className="flex items-center gap-2 text-success-400">
                  <CheckCircle size={18} />
                  <span className="font-semibold">75% ahorro de tiempo</span>
                </div>
                <div className="flex items-center gap-2 text-success-400">
                  <CheckCircle size={18} />
                  <span className="font-semibold">94.2% precisión</span>
                </div>
                <div className="flex items-center gap-2 text-success-400">
                  <CheckCircle size={18} />
                  <span className="font-semibold">-18% CAC promedio</span>
                </div>
              </div>
            </motion.div>

            {/* Columna Derecha - Métricas */}
            <motion.div
              className="grid grid-cols-2 gap-4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {metricasGlobales.map((metrica, index) => {
                const Icon = metrica.icon
                return (
                  <motion.div
                    key={metrica.label}
                    className="card-glass-strong p-6"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                    whileHover={{ scale: 1.05 }}
                  >
                    <Icon className={`text-${metrica.color}-400 mb-3`} size={32} />
                    <div className={`text-4xl font-bold text-${metrica.color}-400 mb-2`}>
                      {metrica.value}
                    </div>
                    <div className="text-sm font-semibold text-white mb-1">
                      {metrica.label}
                    </div>
                    <div className="text-xs text-industrial-400">
                      {metrica.sublabel}
                    </div>
                  </motion.div>
                )
              })}
            </motion.div>
          </div>
        </div>

        {/* Background decorations */}
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-teseo-500/10 rounded-full blur-3xl -z-10" />
        <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-tech-500/10 rounded-full blur-3xl -z-10" />
      </section>

      {/* ============================================
          HERRAMIENTAS SAAS SECTION
          ============================================ */}
      <section className="py-20 px-4 bg-industrial-900/50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Nuestras <span className="glow-text">Herramientas SaaS</span>
            </h2>
            <p className="text-xl text-industrial-300 max-w-3xl mx-auto">
              Plataformas digitales y dashboards para automatizar tu análisis inmobiliario
            </p>
          </motion.div>

          {/* Selector de Servicios SaaS */}
          <div className="flex flex-wrap gap-3 justify-center mb-12">
            {serviciosSaaS.map((servicio, index) => (
              <motion.button
                key={index}
                onClick={() => setSelectedServiceSaaS(index)}
                className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                  selectedServiceSaaS === index
                    ? `bg-${servicio.color}-500 text-white shadow-lg`
                    : 'bg-industrial-800 text-industrial-300 hover:bg-industrial-700'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {servicio.nombre}
              </motion.button>
            ))}
          </div>

          {/* Servicio SaaS Seleccionado */}
          <motion.div
            key={selectedServiceSaaS}
            className="card-glass p-8 md:p-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="grid md:grid-cols-2 gap-8">
              {/* Info */}
              <div>
                <div className="flex items-start gap-4 mb-6">
                  {React.createElement(serviciosSaaS[selectedServiceSaaS].icon, {
                    className: `text-${serviciosSaaS[selectedServiceSaaS].color}-400`,
                    size: 48
                  })}
                  <div>
                    {serviciosSaaS[selectedServiceSaaS].badge && (
                      <span className={`inline-block px-3 py-1 bg-${serviciosSaaS[selectedServiceSaaS].color}-500/20 border border-${serviciosSaaS[selectedServiceSaaS].color}-500/50 rounded-full text-${serviciosSaaS[selectedServiceSaaS].color}-400 text-xs font-semibold mb-3`}>
                        {serviciosSaaS[selectedServiceSaaS].badge}
                      </span>
                    )}
                    <h3 className="text-3xl font-bold text-white mb-2">
                      {serviciosSaaS[selectedServiceSaaS].nombre}
                    </h3>
                    <p className={`text-${serviciosSaaS[selectedServiceSaaS].color}-400 font-semibold mb-4`}>
                      {serviciosSaaS[selectedServiceSaaS].tagline}
                    </p>
                  </div>
                </div>

                <p className="text-lg text-industrial-300 mb-6">
                  {serviciosSaaS[selectedServiceSaaS].descripcion}
                </p>

                <div className="space-y-3 mb-8">
                  {serviciosSaaS[selectedServiceSaaS].caracteristicas.map((caracteristica, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <CheckCircle className={`text-${serviciosSaaS[selectedServiceSaaS].color}-400 flex-shrink-0 mt-0.5`} size={18} />
                      <span className="text-sm text-industrial-300">{caracteristica}</span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between p-4 bg-industrial-800/50 rounded-lg mb-6">
                  <span className="text-industrial-400 text-sm">Inversión</span>
                  <span className="text-2xl font-bold text-white">{serviciosSaaS[selectedServiceSaaS].pricing}</span>
                </div>

                <motion.button
                  onClick={serviciosSaaS[selectedServiceSaaS].ctaAction}
                  className="btn-primary w-full py-4 text-lg flex items-center justify-center gap-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <FileText size={20} />
                  <span>Información del Servicio</span>
                  {serviciosSaaS[selectedServiceSaaS].external ? <ExternalLink size={20} /> : <ArrowRight size={20} />}
                </motion.button>
              </div>

              {/* Métricas */}
              <div className="space-y-4">
                <h4 className="text-xl font-bold text-white mb-4">Métricas Clave</h4>
                {serviciosSaaS[selectedServiceSaaS].metricas.map((metrica, i) => (
                  <div key={i} className="card-glass p-6">
                    <div className="text-xs text-industrial-400 mb-2">{metrica.label}</div>
                    <div className={`text-4xl font-bold text-${serviciosSaaS[selectedServiceSaaS].color}-400 mb-1`}>
                      {metrica.value}
                    </div>
                    <div className="text-sm text-industrial-400">{metrica.sublabel}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ============================================
          SERVICIOS DE CONSULTORÍA SECTION
          ============================================ */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Nuestros Servicios de <span className="glow-text">Consultoría</span>
            </h2>
            <p className="text-xl text-industrial-300 max-w-3xl mx-auto">
              Análisis econométricos profesionales para maximizar el ROI de tu proyecto inmobiliario
            </p>
          </motion.div>

          {/* Selector de Servicios Consultoría */}
          <div className="flex flex-wrap gap-3 justify-center mb-12">
            {serviciosConsultoria.map((servicio, index) => (
              <motion.button
                key={index}
                onClick={() => setSelectedServiceConsultoria(index)}
                className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                  selectedServiceConsultoria === index
                    ? `bg-${servicio.color}-500 text-white shadow-lg`
                    : 'bg-industrial-800 text-industrial-300 hover:bg-industrial-700'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {servicio.nombre}
              </motion.button>
            ))}
          </div>

          {/* Servicio Consultoría Seleccionado */}
          <motion.div
            key={selectedServiceConsultoria}
            className="card-glass p-8 md:p-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="grid md:grid-cols-2 gap-8">
              {/* Info */}
              <div>
                <div className="flex items-start gap-4 mb-6">
                  {React.createElement(serviciosConsultoria[selectedServiceConsultoria].icon, {
                    className: `text-${serviciosConsultoria[selectedServiceConsultoria].color}-400`,
                    size: 48
                  })}
                  <div>
                    {serviciosConsultoria[selectedServiceConsultoria].badge && (
                      <span className={`inline-block px-3 py-1 bg-${serviciosConsultoria[selectedServiceConsultoria].color}-500/20 border border-${serviciosConsultoria[selectedServiceConsultoria].color}-500/50 rounded-full text-${serviciosConsultoria[selectedServiceConsultoria].color}-400 text-xs font-semibold mb-3`}>
                        {serviciosConsultoria[selectedServiceConsultoria].badge}
                      </span>
                    )}
                    <h3 className="text-3xl font-bold text-white mb-2">
                      {serviciosConsultoria[selectedServiceConsultoria].nombre}
                    </h3>
                    <p className={`text-${serviciosConsultoria[selectedServiceConsultoria].color}-400 font-semibold mb-4`}>
                      {serviciosConsultoria[selectedServiceConsultoria].tagline}
                    </p>
                  </div>
                </div>

                <p className="text-lg text-industrial-300 mb-6">
                  {serviciosConsultoria[selectedServiceConsultoria].descripcion}
                </p>

                <div className="space-y-3 mb-8">
                  {serviciosConsultoria[selectedServiceConsultoria].caracteristicas.map((caracteristica, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <CheckCircle className={`text-${serviciosConsultoria[selectedServiceConsultoria].color}-400 flex-shrink-0 mt-0.5`} size={18} />
                      <span className="text-sm text-industrial-300">{caracteristica}</span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between p-4 bg-industrial-800/50 rounded-lg mb-6">
                  <span className="text-industrial-400 text-sm">Inversión</span>
                  <span className="text-2xl font-bold text-white">{serviciosConsultoria[selectedServiceConsultoria].pricing}</span>
                </div>

                <motion.button
                  onClick={serviciosConsultoria[selectedServiceConsultoria].ctaAction}
                  className="btn-primary w-full py-4 text-lg flex items-center justify-center gap-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <FileText size={20} />
                  <span>Información del Servicio</span>
                  <ArrowRight size={20} />
                </motion.button>
              </div>

              {/* Métricas */}
              <div className="space-y-4">
                <h4 className="text-xl font-bold text-white mb-4">Métricas Clave</h4>
                {serviciosConsultoria[selectedServiceConsultoria].metricas.map((metrica, i) => (
                  <div key={i} className="card-glass p-6">
                    <div className="text-xs text-industrial-400 mb-2">{metrica.label}</div>
                    <div className={`text-4xl font-bold text-${serviciosConsultoria[selectedServiceConsultoria].color}-400 mb-1`}>
                      {metrica.value}
                    </div>
                    <div className="text-sm text-industrial-400">{metrica.sublabel}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ============================================
          ¿CÓMO FUNCIONA?
          ============================================ */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              ¿Cómo <span className="glow-text">funciona?</span>
            </h2>
            <p className="text-xl text-industrial-300 max-w-3xl mx-auto">
              El proceso de consultoría de Datalpine en 6 pasos. De la ideación a la entrega en 15-20 días hábiles.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {procesoConsultoria.map((paso, index) => {
              // Map icon string to actual component
              const iconMap = {
                'FileText': FileText,
                'CheckCircle': CheckCircle,
                'Database': Database,
                'TrendingUp': TrendingUp,
                'Shield': Shield,
                'Award': Award
              }
              const IconComponent = iconMap[paso.icon]

              return (
                <motion.div
                  key={paso.numero}
                  className="card-glass p-6 relative"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                >
                  {/* Número de paso */}
                  <div className={`absolute -top-4 -left-4 w-12 h-12 rounded-full bg-${paso.color}-500/20 border-2 border-${paso.color}-500 flex items-center justify-center`}>
                    <span className={`text-lg font-bold text-${paso.color}-400`}>{paso.numero}</span>
                  </div>

                  {/* Icono */}
                  <div className={`w-14 h-14 rounded-lg bg-${paso.color}-500/20 flex items-center justify-center mb-4 ml-8`}>
                    <IconComponent className={`text-${paso.color}-400`} size={28} />
                  </div>

                  {/* Contenido */}
                  <h3 className="text-xl font-bold text-white mb-2">{paso.titulo}</h3>

                  <div className="flex items-center gap-2 mb-3">
                    <Clock size={16} className={`text-${paso.color}-400`} />
                    <span className="text-sm font-semibold text-industrial-300">{paso.timing}</span>
                  </div>

                  <p className="text-sm text-industrial-300 mb-4 leading-relaxed">
                    {paso.descripcion}
                  </p>

                  {/* Tips */}
                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-industrial-400 uppercase tracking-wide mb-2">
                      Tips
                    </p>
                    {paso.tips.map((tip, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <CheckCircle className={`text-${paso.color}-400 flex-shrink-0 mt-0.5`} size={14} />
                        <span className="text-xs text-industrial-400">{tip}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* Timing total */}
          <motion.div
            className="mt-12 text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <div className="inline-block px-8 py-4 bg-gradient-to-r from-teseo-500/20 to-tech-500/20 border border-teseo-500/30 rounded-xl">
              <p className="text-sm text-industrial-400 mb-1">Tiempo total promedio</p>
              <p className="text-3xl font-bold text-teseo-400 mb-1">15-20 días hábiles</p>
              <p className="text-xs text-industrial-300">Incluye reporte, dashboard, presentación y sesión de Q&A</p>
            </div>
          </motion.div>

          <motion.div
            className="mt-8 text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <motion.button
              onClick={() => window.open('https://wa.me/527713306407', '_blank')}
              className="btn-primary px-8 py-3 inline-flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span>Agendar Consulta Gratuita</span>
              <ArrowRight size={18} />
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* ============================================
          ROI CALCULATOR - MULTISERVICIO
          ============================================ */}
      <section className="py-20 px-4" id="roi">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Calcula tu <span className="glow-text">Impacto</span>
            </h2>
            <p className="text-xl text-industrial-300">
              Selecciona los servicios que necesitas y descubre el retorno de inversión
            </p>
          </motion.div>

          <div className="card-glass-strong p-8 rounded-2xl">
            {/* Inversión del Proyecto */}
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-white mb-6">Tu Proyecto</h3>
              <label className="block text-sm font-semibold text-industrial-300 mb-3">
                Inversión Inicial del Proyecto
              </label>
              <input
                type="range"
                min="10000000"
                max="200000000"
                step="5000000"
                value={inversionInicial}
                onChange={(e) => setInversionInicial(Number(e.target.value))}
                className="slider-enganche w-full h-2 bg-industrial-700 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between mt-2">
                <span className="text-xs text-industrial-400">$10M</span>
                <span className="text-lg font-bold text-teseo-400">
                  ${(inversionInicial / 1000000).toFixed(1)}M MXN
                </span>
                <span className="text-xs text-industrial-400">$200M</span>
              </div>
            </div>

            {/* Selector de Servicios */}
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-white mb-6">Selecciona los Servicios</h3>

              {/* Servicios SaaS */}
              <div className="mb-6">
                <h4 className="text-lg font-semibold text-tech-400 mb-3">Herramientas SaaS</h4>
                <div className="grid md:grid-cols-2 gap-3">
                  {serviciosSaaS.map(servicio => (
                    <motion.button
                      key={servicio.nombre}
                      onClick={() => toggleServicio(servicio.nombre)}
                      className={`p-4 rounded-lg border-2 transition-all text-left ${
                        serviciosSeleccionados.includes(servicio.nombre)
                          ? `border-${servicio.color}-500 bg-${servicio.color}-500/20`
                          : 'border-industrial-700 bg-industrial-800/30 hover:border-industrial-600'
                      }`}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            {React.createElement(servicio.icon, {
                              className: `text-${servicio.color}-400`,
                              size: 20
                            })}
                            <span className="font-semibold text-white text-sm">{servicio.nombre}</span>
                          </div>
                          <p className="text-xs text-industrial-400">{servicio.pricing}</p>
                        </div>
                        <div className={`w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 ${
                          serviciosSeleccionados.includes(servicio.nombre)
                            ? `bg-${servicio.color}-500 border-${servicio.color}-500`
                            : 'border-industrial-600'
                        }`}>
                          {serviciosSeleccionados.includes(servicio.nombre) && (
                            <CheckCircle size={14} className="text-white" />
                          )}
                        </div>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Servicios de Consultoría */}
              <div>
                <h4 className="text-lg font-semibold text-teseo-400 mb-3">Servicios de Consultoría</h4>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {serviciosConsultoria.map(servicio => (
                    <motion.button
                      key={servicio.nombre}
                      onClick={() => toggleServicio(servicio.nombre)}
                      className={`p-4 rounded-lg border-2 transition-all text-left ${
                        serviciosSeleccionados.includes(servicio.nombre)
                          ? `border-${servicio.color}-500 bg-${servicio.color}-500/20`
                          : 'border-industrial-700 bg-industrial-800/30 hover:border-industrial-600'
                      }`}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            {React.createElement(servicio.icon, {
                              className: `text-${servicio.color}-400`,
                              size: 20
                            })}
                            <span className="font-semibold text-white text-sm">{servicio.nombre}</span>
                          </div>
                          <p className="text-xs text-industrial-400">{servicio.pricing}</p>
                        </div>
                        <div className={`w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 ${
                          serviciosSeleccionados.includes(servicio.nombre)
                            ? `bg-${servicio.color}-500 border-${servicio.color}-500`
                            : 'border-industrial-600'
                        }`}>
                          {serviciosSeleccionados.includes(servicio.nombre) && (
                            <CheckCircle size={14} className="text-white" />
                          )}
                        </div>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </div>
            </div>

            {/* Resultados */}
            {serviciosSeleccionados.length === 0 ? (
              <div className="text-center py-12">
                <BarChart3 className="text-industrial-600 mx-auto mb-4" size={48} />
                <p className="text-industrial-400 text-lg">
                  Selecciona al menos un servicio para calcular tu impacto
                </p>
              </div>
            ) : (
              <div className="grid lg:grid-cols-2 gap-8">
                {/* Visualización */}
                <div>
                  <h3 className="text-2xl font-bold text-white mb-6">Análisis Financiero</h3>
                  <div className="bg-industrial-800/30 p-6 rounded-lg">
                    <ResponsiveContainer width="100%" height={320}>
                      <BarChart
                        data={[
                          {
                            name: 'Inversión',
                            valor: inversionInicial / 1000000,
                            fill: '#6B7280'
                          },
                          {
                            name: 'Costo Anual',
                            valor: roiMultiservicio.costoAnualTotal / 1000000,
                            fill: '#EF4444'
                          },
                          {
                            name: 'Ganancia Proyectada',
                            valor: roiMultiservicio.gananciaLiquida / 1000000,
                            fill: '#10B981'
                          }
                        ]}
                        margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                      >
                        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                        <XAxis dataKey="name" stroke="#9CA3AF" style={{ fontSize: '12px' }} />
                        <YAxis stroke="#9CA3AF" style={{ fontSize: '12px' }} label={{ value: 'Millones MXN', angle: -90, position: 'insideLeft', style: { fill: '#9CA3AF', fontSize: '12px' } }} />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: '#1F2937',
                            border: '1px solid #374151',
                            borderRadius: '8px'
                          }}
                          formatter={(value) => `$${value.toFixed(2)}M MXN`}
                        />
                        <Bar dataKey="valor" radius={[8, 8, 0, 0]}>
                          <LabelList
                            dataKey="valor"
                            position="top"
                            formatter={(value) => `$${value.toFixed(1)}M`}
                            style={{ fill: '#fff', fontSize: '14px', fontWeight: 'bold' }}
                          />
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>

                  {/* Métricas resumen */}
                  <div className="mt-6 grid grid-cols-2 gap-4">
                    <div className="bg-industrial-800/50 p-4 rounded-lg">
                      <p className="text-xs text-industrial-400 mb-1">ROI Total</p>
                      <p className="text-2xl font-bold text-teseo-400">
                        {roiMultiservicio.roiTotal.toFixed(0)}%
                      </p>
                    </div>
                    <div className="bg-industrial-800/50 p-4 rounded-lg">
                      <p className="text-xs text-industrial-400 mb-1">Beneficio Total</p>
                      <p className="text-2xl font-bold text-success-400">
                        ${(roiMultiservicio.beneficioTotal / 1000000).toFixed(2)}M
                      </p>
                    </div>
                  </div>
                </div>

                {/* Desglose por Servicio */}
                <div>
                  <h3 className="text-2xl font-bold text-white mb-6">Desglose por Servicio</h3>
                  <div className="space-y-3">
                    {roiMultiservicio.servicios.map((servicio, index) => (
                      <motion.div
                        key={servicio.nombre}
                        className="bg-industrial-800/50 p-4 rounded-lg"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-semibold text-white text-sm">{servicio.nombre}</h4>
                          <span className={`px-2 py-1 bg-${servicio.color}-500/20 rounded text-xs text-${servicio.color}-400 font-semibold`}>
                            {servicio.tipo === 'saas' ? 'SaaS' : 'Consultoría'}
                          </span>
                        </div>
                        <div className="grid grid-cols-3 gap-3 text-xs">
                          <div>
                            <p className="text-industrial-400">Costo</p>
                            <p className={`font-bold text-${servicio.color}-400`}>
                              ${(servicio.costoAnual / 1000).toFixed(0)}K
                            </p>
                          </div>
                          <div>
                            <p className="text-industrial-400">ROI</p>
                            <p className={`font-bold text-${servicio.color}-400`}>
                              {(servicio.roiPorcentaje * 100).toFixed(1)}%
                            </p>
                          </div>
                          <div>
                            <p className="text-industrial-400">Beneficio</p>
                            <p className={`font-bold text-success-400`}>
                              ${(servicio.beneficioEstimado / 1000000).toFixed(2)}M
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Total */}
                  <div className="mt-6 bg-gradient-to-r from-teseo-500/20 to-tech-500/20 border border-teseo-500/30 rounded-xl p-6">
                    <p className="text-sm text-industrial-300 mb-2">Ganancia Líquida Anual</p>
                    <p className="text-4xl font-bold text-teseo-400 mb-2">
                      ${(roiMultiservicio.gananciaLiquida / 1000000).toFixed(2)}M
                    </p>
                    <p className="text-xs text-industrial-400">
                      Beneficio total menos costo de servicios
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ============================================
          CASOS DE ÉXITO
          ============================================ */}
      <section className="py-20 px-4 bg-industrial-900/50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              <span className="glow-text">Casos de Éxito</span>
            </h2>
            <p className="text-xl text-industrial-300">
              Identificamos oportunidades en las principales ciudades de México con análisis de compradores foráneos y plusvalía
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {casosExito.map((caso, index) => {
              const Icon = caso.icon
              return (
                <motion.div
                  key={index}
                  className="card-industrial p-6"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                >
                  <div className={`w-12 h-12 rounded-lg bg-${caso.color}-500/20 flex items-center justify-center mb-4`}>
                    <Icon className={`text-${caso.color}-400`} size={24} />
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-2">{caso.nombre}</h3>
                  <p className="text-sm text-industrial-400 mb-4">{caso.ubicacion} • {caso.tipo}</p>

                  <div className={`inline-block px-4 py-2 bg-${caso.color}-500/20 rounded-lg mb-4`}>
                    <span className={`text-2xl font-bold text-${caso.color}-400`}>{caso.metrica}</span>
                    <span className="text-xs text-industrial-400 ml-2">{caso.metricaLabel}</span>
                  </div>

                  <p className="text-sm text-industrial-300 mb-4">
                    {caso.resultado}
                  </p>

                  {/* Destacados */}
                  {caso.destacados && (
                    <div className="flex flex-wrap gap-2 mt-4">
                      {caso.destacados.map((destacado, i) => (
                        <span key={i} className="px-2 py-1 bg-industrial-800/50 text-xs text-industrial-400 rounded">
                          {destacado}
                        </span>
                      ))}
                    </div>
                  )}
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ============================================
          COBERTURA NACIONAL
          ============================================ */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Cobertura <span className="glow-text">Nacional</span>
            </h2>
            <p className="text-xl text-industrial-300 max-w-3xl mx-auto">
              Identificamos zonas con mayor potencial de crecimiento en las principales ciudades de México
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {ciudadesCobertura.map((ciudad, index) => (
              <motion.div
                key={ciudad.nombre}
                className="card-glass p-5 text-center group hover:bg-industrial-800/50 transition-all cursor-pointer"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -5 }}
              >
                <div className={`w-10 h-10 rounded-full bg-${ciudad.color}-500/20 flex items-center justify-center mx-auto mb-3 group-hover:bg-${ciudad.color}-500/30 transition-colors`}>
                  <MapPin className={`text-${ciudad.color}-400`} size={20} />
                </div>
                <h3 className="text-lg font-bold text-white mb-1">{ciudad.nombre}</h3>
                <p className="text-xs text-industrial-400 mb-2">{ciudad.estado}</p>
                <div className={`inline-block px-3 py-1 bg-${ciudad.color}-500/20 rounded-full mb-2`}>
                  <span className={`text-sm font-semibold text-${ciudad.color}-400`}>
                    {ciudad.proyectos} proyectos
                  </span>
                </div>
                <p className="text-xs text-industrial-300 mt-2">{ciudad.destacado}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="mt-12 text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <p className="text-industrial-300 mb-6">
              Decisiones basadas en datos reales • Motor económico que impulsa otros sectores
            </p>
            <motion.button
              onClick={() => onNavigate('services')}
              className="btn-primary px-8 py-3 inline-flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span>Ver Análisis Disponibles</span>
              <ArrowRight size={18} />
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* ============================================
          FAQ SECTION
          ============================================ */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Preguntas <span className="glow-text">Frecuentes</span>
            </h2>
            <p className="text-xl text-industrial-300">
              Todo lo que necesitas saber sobre nuestros servicios
            </p>
          </motion.div>

          <div className="space-y-4">
            {preguntasFAQ.map((item, index) => (
              <motion.div
                key={index}
                className="card-glass overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <button
                  onClick={() => setFaqAbierto(faqAbierto === index ? null : index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-industrial-800/30 transition-colors"
                >
                  <span className="text-lg font-semibold text-white pr-8">
                    {item.pregunta}
                  </span>
                  <motion.div
                    animate={{ rotate: faqAbierto === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex-shrink-0"
                  >
                    <ChevronDown className="text-teseo-400" size={24} />
                  </motion.div>
                </button>

                <motion.div
                  initial={false}
                  animate={{
                    height: faqAbierto === index ? 'auto' : 0,
                    opacity: faqAbierto === index ? 1 : 0
                  }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="px-6 pb-5 text-industrial-300 leading-relaxed">
                    {item.respuesta}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="mt-12 text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <p className="text-industrial-400 mb-4">
              ¿No encuentras la respuesta que buscas?
            </p>
            <motion.button
              onClick={() => window.open('https://wa.me/527713306407', '_blank')}
              className="btn-secondary px-8 py-3 inline-flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span>Contactar por WhatsApp</span>
              <ArrowRight size={18} />
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* ============================================
          FINAL CTA
          ============================================ */}
      <section className="py-20 px-4 bg-industrial-900/50">
        <div className="max-w-5xl mx-auto">
          <motion.div
            className="card-glass-strong p-12 text-center"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              ¿Listo para <span className="glow-text">transformar</span> tu proyecto?
            </h2>
            <p className="text-xl text-industrial-300 mb-8 max-w-3xl mx-auto">
              Únete a 847 proyectos que identifican oportunidades y toman decisiones basadas en datos reales. El sector inmobiliario es motor económico que impulsa otros sectores.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <motion.button
                onClick={() => onNavigate('simulador')}
                className="btn-primary py-4 px-10 text-lg flex items-center gap-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Calculator size={20} />
                <span>Probar Simulador Gratis</span>
              </motion.button>

              <motion.button
                onClick={() => onNavigate('services')}
                className="btn-secondary py-4 px-10 text-lg flex items-center gap-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <BarChart3 size={20} />
                <span>Ver Todos los Servicios</span>
              </motion.button>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-industrial-400">
              <div className="flex items-center gap-2">
                <Shield size={16} className="text-success-400" />
                <span>Datos seguros y confidenciales</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle size={16} className="text-success-400" />
                <span>Sin compromiso</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap size={16} className="text-success-400" />
                <span>Resultados inmediatos</span>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-industrial-700">
              <p className="text-sm text-industrial-400">
                Desarrollado por <span className="text-teseo-400 font-semibold">Teseo Data Lab</span>
                {' • '}RFC: TDL2206227UA
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
