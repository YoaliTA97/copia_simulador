import React from 'react'
import ServicioGuideTemplate from './ServicioGuideTemplate'
import { MapPin } from 'lucide-react'

/**
 * VocacionSueloGuide - Guía completa para Análisis de Vocación de Suelo
 */

const VocacionSueloGuide = ({ onNavigate }) => {

  const steps = [
    {
      titulo: 'Análisis de Ubicación y Contexto',
      descripcion: 'Estudiamos la ubicación del terreno: accesibilidad, centralidades urbanas, infraestructura existente, y planes de desarrollo municipal. Identificamos ventajas competitivas geográficas.',
      timing: '2-3 días',
      tips: [
        'Proporciona ubicación exacta (coordenadas GPS)',
        'Comparte planes maestros municipales si los tienes',
        'Indica proyectos de infraestructura cercanos'
      ],
      icon: 'Target',
      color: 'teseo'
    },
    {
      titulo: 'Análisis Demográfico y Socioeconómico',
      descripcion: 'Integramos datos de INEGI (censos, ENOE, DENUE) para caracterizar la población en radio de 1, 3, 5 km: edad, ingreso, tamaño de hogar, ocupación, y crecimiento demográfico.',
      timing: '3-4 días',
      tips: [
        'Perfiles demográficos por AGEB',
        'Nivel socioeconómico y poder adquisitivo',
        'Tendencias de crecimiento poblacional'
      ],
      icon: 'Database',
      color: 'tech'
    },
    {
      titulo: 'Análisis de Oferta y Demanda',
      descripcion: 'Mapeamos oferta existente y pipeline (permisos) en radio de 3 km. Comparamos con demanda proyectada para identificar déficits o saturación por segmento (social, media, premium).',
      timing: '4-5 días',
      tips: [
        'Inventario de oferta nueva y usada',
        'Permisos de construcción (pipeline)',
        'Análisis de absorción histórica'
      ],
      icon: 'TrendingUp',
      color: 'teseo'
    },
    {
      titulo: 'Análisis Normativo y Restricciones',
      descripcion: 'Revisamos uso de suelo, zonificación, COS, CUS, alturas, restricciones ambientales, y trámites necesarios. Identificamos limitantes técnico-legales que afectan la vocación.',
      timing: '2-3 días',
      tips: [
        'Uso de suelo vigente y potencial',
        'Restricciones normativas (COS, CUS, alturas)',
        'Trámites y permisos necesarios'
      ],
      icon: 'Shield',
      color: 'success'
    },
    {
      titulo: 'Evaluación de Vocaciones Alternativas',
      descripcion: 'Comparamos 3-5 vocaciones posibles (ej: vivienda vertical, horizontal, mixto, comercial, oficinas). Evaluamos viabilidad técnica, comercial, y financiera de cada una.',
      timing: '4-5 días',
      tips: [
        'Matriz de vocaciones posibles',
        'Evaluación de viabilidad por vocación',
        'Análisis de ROI esperado'
      ],
      icon: 'CheckCircle',
      color: 'success'
    },
    {
      titulo: 'Recomendación y Entrega',
      descripcion: 'Reporte PDF con vocación recomendada, justificación técnica, análisis de riesgos, y roadmap de desarrollo. Incluye mapas GIS, análisis FODA, y modelo financiero preliminar.',
      timing: '1-2 días',
      tips: [
        'Vocación óptima con justificación cuantitativa',
        'Análisis FODA por vocación',
        'Roadmap de desarrollo y permisos'
      ],
      icon: 'Award',
      color: 'teseo'
    }
  ]

  const methodology = {
    title: 'Metodología de Análisis de Vocación',
    subtitle: 'GIS + Econometría + Análisis Multi-Criterio para encontrar el uso óptimo del terreno',
    dataTitle: 'Fuentes de Información',
    dataDescription: 'Integramos data georreferenciada, demográfica, normativa, y de mercado para análisis integral.',
    dataSources: [
      'INEGI: Censos de población, DENUE, ENOE, Marco Geoestadístico',
      'CONAVI: Oferta nueva, permisos, RUV',
      'Planes de desarrollo urbano municipal y estatal',
      'Catastro y uso de suelo vigente',
      'Infraestructura: transporte, servicios, equipamiento',
      'Mapas de riesgos: inundación, deslaves, sísmico',
      'Análisis de tráfico y movilidad'
    ],
    modelTitle: 'Técnicas de Análisis',
    modelDescription: 'Aplicamos análisis espacial, multi-criterio, y financiero para evaluar vocaciones.',
    techniques: [
      'Análisis de Ubicación (GIS): Buffers, heat maps, accesibilidad',
      'Análisis Multi-Criterio (AHP): Ponderación de factores clave',
      'Evaluación de Viabilidad Técnica: Normativa, topografía, servicios',
      'Análisis de Oferta-Demanda: Déficit o saturación por segmento',
      'Modelos Gravitacionales: Atracción de demanda por ubicación',
      'Análisis FODA por vocación alternativa',
      'Evaluación Financiera Preliminar: ROI, TIR, VPN'
    ],
    precision: {
      description: 'Validamos las recomendaciones con casos históricos de terrenos similares en la zona.',
      metrics: [
        { value: '95% Certeza', label: 'Vocación Óptima', description: 'En 95% de casos, la vocación recomendada coincide con el desarrollo exitoso' },
        { value: '+25% ROI', label: 'vs Vocación Subóptima', description: 'La vocación óptima genera 25% más ROI vs alternativas' },
        { value: '100% Aprobación', label: 'Tasa de Permisos', description: 'Todos nuestros clientes han obtenido permisos siguiendo las recomendaciones' }
      ]
    }
  }

  const exampleReports = [
    {
      title: 'Mapa de Contexto Urbano',
      description: 'Mapa GIS con ubicación del terreno, infraestructura cercana, competencia, y variables clave (transporte, servicios, equipamiento). Identifica ventajas competitivas de la ubicación.',
      chartComponent: (
        <div className="bg-industrial-900/50 rounded-xl p-8 border border-industrial-700/50 min-h-[400px] flex items-center justify-center">
          <div className="text-center text-industrial-500">
            <MapPin className="w-16 h-16 mx-auto mb-4 opacity-50" />
            <p>Mapa GIS de Contexto Urbano</p>
            <p className="text-sm mt-2">Layers: Terreno, Infraestructura, Competencia, Demanda</p>
          </div>
        </div>
      ),
      insights: [
        {
          title: 'Accesibilidad Premium',
          description: 'El terreno está a 500m de estación de Metrobús y 2 km de periférico. Accesibilidad A+ que justifica desarrollo de vivienda vertical de clase media-alta.'
        },
        {
          title: 'Déficit de Oferta Premium',
          description: 'En radio de 3 km hay 12 proyectos económicos pero solo 2 de clase media-alta. Oportunidad de capturar demanda insatisfecha.'
        }
      ]
    },
    {
      title: 'Análisis de Vocaciones Alternativas',
      description: 'Matriz comparativa de 5 vocaciones posibles con evaluación técnica, comercial, y financiera. Identifica la vocación óptima considerando múltiples criterios.',
      chartComponent: (
        <div className="bg-industrial-900/50 rounded-xl p-8 border border-industrial-700/50 min-h-[400px]">
          <table className="w-full text-sm text-industrial-300">
            <thead>
              <tr className="border-b border-industrial-700">
                <th className="text-left py-3 px-2">Vocación</th>
                <th className="text-center py-3 px-2">Viabilidad Técnica</th>
                <th className="text-center py-3 px-2">Demanda</th>
                <th className="text-center py-3 px-2">ROI Esperado</th>
                <th className="text-center py-3 px-2">Score</th>
              </tr>
            </thead>
            <tbody className="text-center">
              <tr className="border-b border-industrial-800">
                <td className="text-left py-3 px-2 font-semibold">Vivienda Vertical Media-Alta</td>
                <td className="py-3 px-2"><span className="text-success-400">9.2/10</span></td>
                <td className="py-3 px-2"><span className="text-success-400">8.8/10</span></td>
                <td className="py-3 px-2"><span className="text-success-400">24% ROI</span></td>
                <td className="py-3 px-2"><span className="text-teseo-400 font-bold">9.0</span></td>
              </tr>
              <tr className="border-b border-industrial-800">
                <td className="text-left py-3 px-2">Vivienda Horizontal</td>
                <td className="py-3 px-2"><span className="text-tech-400">7.5/10</span></td>
                <td className="py-3 px-2"><span className="text-tech-400">6.2/10</span></td>
                <td className="py-3 px-2"><span className="text-tech-400">18% ROI</span></td>
                <td className="py-3 px-2"><span className="text-industrial-400">6.8</span></td>
              </tr>
              <tr className="border-b border-industrial-800">
                <td className="text-left py-3 px-2">Uso Mixto (Vivienda + Comercio)</td>
                <td className="py-3 px-2"><span className="text-success-400">8.8/10</span></td>
                <td className="py-3 px-2"><span className="text-tech-400">7.5/10</span></td>
                <td className="py-3 px-2"><span className="text-tech-400">21% ROI</span></td>
                <td className="py-3 px-2"><span className="text-industrial-400">7.9</span></td>
              </tr>
              <tr className="border-b border-industrial-800">
                <td className="text-left py-3 px-2">Comercial (Plaza)</td>
                <td className="py-3 px-2"><span className="text-tech-400">7.2/10</span></td>
                <td className="py-3 px-2"><span className="text-warning-400">5.5/10</span></td>
                <td className="py-3 px-2"><span className="text-warning-400">15% ROI</span></td>
                <td className="py-3 px-2"><span className="text-industrial-400">6.1</span></td>
              </tr>
              <tr>
                <td className="text-left py-3 px-2">Oficinas</td>
                <td className="py-3 px-2"><span className="text-tech-400">6.8/10</span></td>
                <td className="py-3 px-2"><span className="text-warning-400">4.2/10</span></td>
                <td className="py-3 px-2"><span className="text-warning-400">12% ROI</span></td>
                <td className="py-3 px-2"><span className="text-industrial-400">5.3</span></td>
              </tr>
            </tbody>
          </table>
          <p className="text-xs text-industrial-500 mt-4 text-center">
            Recomendación: Vivienda Vertical Media-Alta (Score 9.0/10)
          </p>
        </div>
      ),
      insights: [
        {
          title: 'Vivienda Vertical = Mejor Opción',
          description: 'Score 9.0/10 vs 7.9 de uso mixto. La vocación de vivienda vertical media-alta maximiza ROI (24%) y tiene alta demanda (8.8/10).'
        },
        {
          title: 'Evita Oficinas',
          description: 'Oficinas tiene score bajo (5.3/10) por baja demanda post-COVID y oversupply en la zona. ROI de solo 12% vs 24% de vivienda.'
        }
      ]
    },
    {
      title: 'Análisis FODA por Vocación',
      description: 'Análisis de Fortalezas, Oportunidades, Debilidades y Amenazas para la vocación recomendada. Identifica riesgos y estrategias de mitigación.',
      chartComponent: (
        <div className="bg-industrial-900/50 rounded-xl p-8 border border-industrial-700/50 min-h-[400px]">
          <h4 className="text-xl font-bold text-white mb-6 text-center">FODA: Vivienda Vertical Media-Alta</h4>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h5 className="font-bold text-success-400 mb-3 flex items-center gap-2">
                <span className="w-2 h-2 bg-success-400 rounded-full"></span>
                Fortalezas
              </h5>
              <ul className="text-sm text-industrial-300 space-y-2">
                <li>• Ubicación premium con alta accesibilidad</li>
                <li>• Déficit de oferta en segmento objetivo</li>
                <li>• Normativa favorable (permite 8 niveles)</li>
                <li>• Infraestructura existente</li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold text-tech-400 mb-3 flex items-center gap-2">
                <span className="w-2 h-2 bg-tech-400 rounded-full"></span>
                Oportunidades
              </h5>
              <ul className="text-sm text-industrial-300 space-y-2">
                <li>• Nueva línea de Metrobús en construcción</li>
                <li>• Crecimiento de población 3.2% anual</li>
                <li>• Nuevas oficinas generan demanda</li>
                <li>• Incentivos fiscales municipales</li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold text-warning-400 mb-3 flex items-center gap-2">
                <span className="w-2 h-2 bg-warning-400 rounded-full"></span>
                Debilidades
              </h5>
              <ul className="text-sm text-industrial-300 space-y-2">
                <li>• Topografía irregular (requiere nivelación)</li>
                <li>• Sin servicios de agua en zona alta</li>
                <li>• Cajones de estacionamiento limitados</li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold text-error-400 mb-3 flex items-center gap-2">
                <span className="w-2 h-2 bg-error-400 rounded-full"></span>
                Amenazas
              </h5>
              <ul className="text-sm text-industrial-300 space-y-2">
                <li>• 2 proyectos competidores en pipeline</li>
                <li>• Posible cambio de uso de suelo en 2026</li>
                <li>• Alza de tasas de interés</li>
              </ul>
            </div>
          </div>
        </div>
      ),
      insights: [
        {
          title: 'Ventana de Oportunidad: 18 meses',
          description: 'Fortalezas + Oportunidades superan a Debilidades + Amenazas. Pero hay ventana de 18 meses antes de que competencia y cambio normativo reduzcan la oportunidad.'
        },
        {
          title: 'Mitigar Riesgo de Servicios',
          description: 'Debilidad clave: servicios de agua. Mitigación: coordinar con municipio para extensión de red antes de iniciar construcción.'
        }
      ]
    }
  ]

  const deliverables = [
    {
      title: 'Reporte PDF de Vocación',
      description: '70-90 páginas con análisis completo, vocación recomendada, análisis FODA, y roadmap de desarrollo.',
      icon: 'FileText',
      color: 'teseo',
      details: [
        'Executive Summary con vocación óptima',
        'Análisis de contexto urbano',
        'Evaluación de vocaciones alternativas',
        'Análisis FODA detallado',
        'Roadmap de desarrollo y permisos',
        'Modelo financiero preliminar'
      ]
    },
    {
      title: 'Mapas GIS',
      description: 'Mapas georreferenciados con contexto urbano, infraestructura, competencia, y variables clave.',
      icon: 'Target',
      color: 'tech',
      details: [
        'Mapa de ubicación y contexto',
        'Mapa de infraestructura y servicios',
        'Mapa de competencia (oferta)',
        'Mapa de demanda potencial',
        'Capas editables en formato shapefile'
      ]
    },
    {
      title: 'Matriz de Evaluación',
      description: 'Matriz Excel con evaluación multi-criterio de vocaciones alternativas. Editable para ajustar ponderaciones.',
      icon: 'CheckCircle',
      color: 'success'
    },
    {
      title: 'Presentación PPT',
      description: '25-35 slides ejecutivos con hallazgos clave y recomendación de vocación.',
      icon: 'Award',
      color: 'teseo'
    },
    {
      title: 'Sesión de Q&A',
      descripcion: 'Videollamada de 90 min para presentar hallazgos y resolver dudas.',
      icon: 'Shield',
      color: 'success'
    },
    {
      title: 'Soporte 30 Días',
      description: 'Acceso al equipo para resolver dudas sobre trámites, permisos, o ajustes al análisis.',
      icon: 'Database',
      color: 'tech'
    }
  ]

  const tips = [
    {
      title: 'Hazlo ANTES de comprar el terreno',
      description: 'Si aún no compraste, el análisis de vocación te ayuda a validar si el terreno realmente sirve para lo que quieres. Evita comprar un terreno que no es viable para tu proyecto ideal.'
    },
    {
      title: 'No asumas que "vivienda siempre es la respuesta"',
      description: 'A veces un terreno tiene mejor ROI como comercial o uso mixto. Mantén la mente abierta y deja que la data te guíe.'
    },
    {
      title: 'Valida con municipio ANTES de avanzar',
      description: 'Nuestro análisis identifica la vocación óptima, pero el municipio tiene la última palabra. Valida con ellos antes de comprar o diseñar.'
    },
    {
      title: 'Considera el timing del mercado',
      description: 'La vocación óptima puede cambiar según el ciclo económico. Si estamos en recesión, vivienda social puede ser mejor que premium.'
    },
    {
      title: 'Usa el análisis para negociar precio del terreno',
      description: 'Si el análisis muestra que la vocación óptima tiene restricciones (ej: topografía complicada), úsalo para negociar descuento con el vendedor.'
    },
    {
      title: 'Combínalo con Análisis de Mercado',
      description: 'El análisis de vocación te dice QUÉ construir. El análisis de mercado te dice A QUÉ PRECIO venderlo. Contrata ambos para decisión integral.'
    }
  ]

  const pricing = {
    range: '$75K - $105K MXN',
    description: 'Inversión única. Evita errores de $5-10M por vocación incorrecta.',
    timeline: '15-20 días hábiles',
    includes: [
      'Reporte PDF (70-90 páginas)',
      'Mapas GIS con capas editables',
      'Matriz de evaluación en Excel',
      'Presentación PPT Ejecutiva',
      'Sesión de Q&A de 90 min',
      'Soporte 30 días + 1 revisión menor'
    ]
  }

  const indiceContent = [
    { id: 'introduccion', titulo: 'Resumen Ejecutivo', icon: 'Book', descripcion: 'Síntesis de hallazgos clave del análisis econométrico de vocación de suelo: recomendación de uso óptimo del terreno (vivienda vertical/horizontal, comercial, oficinas, uso mixto), justificación cuantitativa con scoring multifactorial, ROI esperado por vocación, y ventana de oportunidad temporal. Incluye análisis FODA y roadmap de permisos y desarrollo para vocación recomendada.' },
    { id: 'proceso', titulo: 'Contexto del Proyecto', icon: 'Target', descripcion: 'Descripción detallada del terreno: ubicación exacta con coordenadas GPS, superficie (m²), topografía y desniveles, servicios disponibles (agua, drenaje, luz, gas), accesos vehiculares y peatonales, y contexto urbano (centralidades cercanas, infraestructura, equipamiento). Análisis de ventajas competitivas geográficas vs terrenos comparables en radio de 3-5 km.' },
    { id: 'metodologia', titulo: 'Metodología Econométrica', icon: 'Database', descripcion: 'Modelos econométricos avanzados y análisis multi-criterio (AHP) para evaluar vocaciones: análisis espacial con GIS (buffers, heat maps, accesibilidad), modelos gravitacionales de atracción de demanda, evaluación normativa (COS, CUS, alturas, restricciones ambientales), y análisis de oferta-demanda por segmento. Integramos data de INEGI, CONAVI, planes de desarrollo urbano y catastro municipal.' },
    { id: 'ejemplos', titulo: 'Análisis de Mercado', icon: 'BarChart3', descripcion: 'Estudio exhaustivo del mercado inmobiliario local en radio de 3 km: oferta existente y pipeline (permisos) por segmento (social, media, premium), velocidad de absorción histórica, precios por m² por tipo de uso (residencial, comercial, oficinas), y proyección de demanda con crecimiento demográfico INEGI. Identifica déficit vs saturación por vocación para detectar oportunidades de mercado.' },
    { id: 'entregables', titulo: 'Modelado por Vocación', icon: 'TrendingUp', descripcion: 'Evaluación comparativa de 3-5 vocaciones alternativas para tu terreno: viabilidad técnica (normativa, topografía, servicios), viabilidad comercial (demanda proyectada, competencia), y viabilidad financiera (ROI, TIR, VPN) para cada vocación. Ejemplo: Vivienda Vertical score 9.0/10 (ROI 24%) vs Comercial score 6.1/10 (ROI 15%). Modelo financiero preliminar por vocación.' },
    { id: 'tips', titulo: 'Matriz de Decisión', icon: 'CheckCircle', descripcion: 'Matriz comparativa con scoring multifactorial ponderado por importancia: ubicación (25%), demanda (20%), normativa (15%), ROI (20%), riesgo (10%), timing (10%). Vocación óptima es la que maximiza score global considerando todos los factores. Incluye análisis de sensibilidad: qué pasa si cambia uso de suelo o entran 2 competidores. Recomendación final con nivel de confianza estadística.' },
    { id: 'pricing', titulo: 'Pricing y Contratación', icon: 'DollarSign', descripcion: 'Inversión de $75K-$105K MXN (15-20 días hábiles). Incluye reporte PDF (70-90 páginas), mapas GIS con capas editables (ubicación, infraestructura, competencia, demanda), matriz de evaluación en Excel, presentación PPT ejecutiva, sesión Q&A de 90 min, y soporte 30 días. Hazlo ANTES de comprar terreno: evita errores de $5-10M por vocación incorrecta que no tiene demanda o permiso.' }
  ]

  return (
    <ServicioGuideTemplate
      onNavigate={onNavigate}
      serviceName="Análisis de Vocación de Suelo"
      tagline="¿Qué construir en mi terreno? Vivienda, comercial, mixto? Data para decidir."
      description="Determina el uso óptimo de tu terreno con análisis técnico, demográfico, normativo, y financiero. Comparamos 3-5 vocaciones alternativas y recomendamos la que maximiza ROI considerando mercado, normativa, y contexto urbano. Evita errores millonarios por vocación incorrecta."
      heroGradient="from-success-500/20 to-teseo-500/20"
      icon={MapPin}
      indiceContent={indiceContent}
      steps={steps}
      methodology={methodology}
      exampleReports={exampleReports}
      deliverables={deliverables}
      tips={tips}
      pricing={pricing}
      ctaText="Solicitar Análisis de Vocación"
      ctaLink="https://wa.me/5218116689405?text=Hola,%20me%20interesa%20contratar%20"
    />
  )
}

export default VocacionSueloGuide
