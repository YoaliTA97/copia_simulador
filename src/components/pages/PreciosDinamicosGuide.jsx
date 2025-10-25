import React from 'react'
import ServicioGuideTemplate from './ServicioGuideTemplate'
import { TrendingUp } from 'lucide-react'
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceLine
} from 'recharts'

/**
 * PreciosDinamicosGuide - Guía completa para Estrategia de Precios Dinámicos
 */

const PreciosDinamicosGuide = ({ onNavigate }) => {

  // ============================================
  // DATA PARA GRÁFICAS DE EJEMPLO
  // ============================================

  const preciosPorEtapa = [
    { etapa: 'Lanzamiento', precio: 2800000, descuento: 8, unidadesVendidas: 28 },
    { etapa: 'Etapa 1', precio: 2950000, descuento: 5, unidadesVendidas: 42 },
    { etapa: 'Etapa 2', precio: 3100000, descuento: 3, unidadesVendidas: 38 },
    { etapa: 'Etapa 3', precio: 3250000, descuento: 0, unidadesVendidas: 30 },
    { etapa: 'Etapa 4', precio: 3400000, descuento: 0, unidadesVendidas: 22 }
  ]

  const elasticidadDemanda = [
    { precio: 2600, demanda: 180 },
    { precio: 2800, demanda: 150 },
    { precio: 3000, demanda: 120 },
    { precio: 3200, demanda: 95 },
    { precio: 3400, demanda: 75 },
    { precio: 3600, demanda: 60 },
    { precio: 3800, demanda: 48 }
  ]

  const ingresosAcumulados = [
    { mes: 1, real: 28000, proyectado: 25000 },
    { mes: 2, real: 62000, proyectado: 55000 },
    { mes: 3, real: 103000, proyectado: 90000 },
    { mes: 4, real: 151000, proyectado: 135000 },
    { mes: 5, real: 205000, proyectado: 188000 },
    { mes: 6, real: 264000, proyectado: 248000 },
    { mes: 7, real: 327000, proyectado: 315000 },
    { mes: 8, real: 395000, proyectado: 390000 }
  ]

  // ============================================
  // COMPONENTES DE GRÁFICAS
  // ============================================

  const GraficaPreciosPorEtapa = () => (
    <ResponsiveContainer width="100%" height={400}>
      <BarChart data={preciosPorEtapa}>
        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
        <XAxis dataKey="etapa" stroke="#9ca3af" />
        <YAxis yAxisId="left" stroke="#9ca3af" tickFormatter={(value) => `$${(value / 1000).toFixed(0)}K`} />
        <YAxis yAxisId="right" orientation="right" stroke="#9ca3af" />
        <Tooltip
          contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '8px' }}
          formatter={(value, name) => {
            if (name === 'precio') return [`$${value.toLocaleString('es-MX')}`, 'Precio']
            if (name === 'unidadesVendidas') return [value, 'Unidades']
            return [value, name]
          }}
        />
        <Legend />
        <Bar yAxisId="left" dataKey="precio" fill="#00d4ff" name="Precio" radius={[8, 8, 0, 0]} />
        <Bar yAxisId="right" dataKey="unidadesVendidas" fill="#22c55e" name="Unidades Vendidas" radius={[8, 8, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )

  const GraficaElasticidad = () => (
    <ResponsiveContainer width="100%" height={400}>
      <LineChart data={elasticidadDemanda}>
        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
        <XAxis dataKey="precio" stroke="#9ca3af" tickFormatter={(value) => `$${value}K`} />
        <YAxis stroke="#9ca3af" label={{ value: 'Unidades Demandadas', angle: -90, position: 'insideLeft', fill: '#9ca3af' }} />
        <Tooltip
          contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '8px' }}
          formatter={(value, name) => [`${value} unidades`, 'Demanda']}
          labelFormatter={(label) => `Precio: $${label}K`}
        />
        <Line type="monotone" dataKey="demanda" stroke="#f59e0b" strokeWidth={3} dot={{ fill: '#f59e0b', r: 5 }} />
      </LineChart>
    </ResponsiveContainer>
  )

  const GraficaIngresos = () => (
    <ResponsiveContainer width="100%" height={400}>
      <AreaChart data={ingresosAcumulados}>
        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
        <XAxis dataKey="mes" stroke="#9ca3af" label={{ value: 'Mes', position: 'insideBottom', offset: -5, fill: '#9ca3af' }} />
        <YAxis stroke="#9ca3af" tickFormatter={(value) => `$${(value / 1000).toFixed(0)}M`} />
        <Tooltip
          contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '8px' }}
          formatter={(value, name) => [`$${(value / 1000).toFixed(1)}M MXN`, name === 'real' ? 'Ingresos Reales' : 'Proyección Base']}
        />
        <Legend />
        <Area type="monotone" dataKey="proyectado" stroke="#9ca3af" fill="#9ca3af" fillOpacity={0.3} name="Proyección Base" />
        <Area type="monotone" dataKey="real" stroke="#00d4ff" fill="#00d4ff" fillOpacity={0.5} name="Ingresos Reales" />
      </AreaChart>
    </ResponsiveContainer>
  )

  // ============================================
  // DATOS DEL SERVICIO
  // ============================================

  const steps = [
    {
      titulo: 'Análisis de Mercado y Competencia',
      descripcion: 'Analizamos estrategias de pricing de competencia, elasticidad de demanda, y disposición a pagar de tu target. Identificamos ventana de precios óptima.',
      timing: '2-3 días',
      tips: [
        'Benchmark con 5-10 proyectos comparables',
        'Análisis de elasticidad precio-demanda',
        'Willingness to pay por segmento de clientes'
      ],
      icon: 'Database',
      color: 'tech'
    },
    {
      titulo: 'Modelado de Elasticidad',
      descripcion: 'Construimos curva de demanda: ¿cuántas unidades vendes a $2.8M vs $3.2M? Estimamos elasticidad precio por tipología y etapa del proyecto.',
      timing: '3-4 días',
      tips: [
        'Curva de demanda por tipología',
        'Elasticidad cruzada entre tipologías',
        'Sensibilidad a descuentos y promociones'
      ],
      icon: 'TrendingUp',
      color: 'teseo'
    },
    {
      titulo: 'Diseño de Estrategia por Etapas',
      descripcion: 'Definimos pricing por etapa de venta: lanzamiento, etapas intermedias, cierre. Incluye descuentos por pronto pago, enganche, y estrategias de escalamiento.',
      timing: '3-4 días',
      tips: [
        'Precio base + escalamiento por etapa',
        'Descuentos: pronto pago, enganche alto, volumen',
        'Estrategia de cierre para últimas unidades'
      ],
      icon: 'Target',
      color: 'tech'
    },
    {
      titulo: 'Simulación de Escenarios',
      descripcion: 'Simulamos 1,000+ escenarios de venta con diferentes estrategias de pricing. Comparamos ingreso total, velocidad de venta, y ROI por estrategia.',
      timing: '2-3 días',
      tips: [
        'Monte Carlo: 1K+ escenarios de venta',
        'Trade-off ingreso total vs velocidad',
        'Identificación de estrategia óptima'
      ],
      icon: 'Shield',
      color: 'success'
    },
    {
      titulo: 'Playbook de Ejecución',
      descripcion: 'Creamos playbook operativo: cuándo subir precios, cuánto, cómo comunicar aumentos, scripts de venta, y KPIs a monitorear semana a semana.',
      timing: '2-3 días',
      tips: [
        'Calendario de aumentos de precio',
        'Scripts de comunicación para clientes',
        'Dashboard de KPIs: absorción, precio promedio, descuento promedio'
      ],
      icon: 'CheckCircle',
      color: 'success'
    },
    {
      titulo: 'Entrega y Capacitación',
      descripcion: 'Reporte PDF + Playbook operativo + Sesión de capacitación con equipo de ventas (2 horas). Enseñamos cómo ejecutar la estrategia y manejar objeciones.',
      timing: '1 día',
      tips: [
        'Playbook operativo en PDF',
        'Capacitación de 2 horas con equipo de ventas',
        'Soporte 60 días para ajustes sobre la marcha'
      ],
      icon: 'Award',
      color: 'teseo'
    }
  ]

  const methodology = {
    title: 'Metodología de Pricing Dinámico',
    subtitle: 'Microeconomía + Machine Learning para maximizar ingresos sin frenar ventas',
    dataTitle: 'Inputs del Modelo',
    dataDescription: 'Combinamos data de mercado, competencia, y comportamiento de clientes para calibrar la estrategia.',
    dataSources: [
      'Precios y velocidad de venta de competencia (últimos 12 meses)',
      'Base de demanda: 53,000 registros con presupuesto y preferencias',
      'Históricos de proyectos similares (pricing y absorción)',
      'Encuestas de willingness to pay (Van Westendorp)',
      'Análisis de tráfico y conversión de sala de ventas',
      'Costos de construcción y estructura financiera del proyecto',
      'Tasas de interés y acceso a crédito hipotecario'
    ],
    modelTitle: 'Técnicas de Optimización',
    modelDescription: 'Aplicamos teoría de microeconomía y algoritmos de optimización para encontrar la estrategia óptima.',
    techniques: [
      'Curvas de Elasticidad Precio-Demanda: ¿Cómo cambia demanda al subir precio?',
      'Modelos de Utilidad (Logit Multinomial): Probabilidad de compra por precio',
      'Optimización de Revenue: Maximizar ingreso total considerando elasticidad',
      'Simulaciones Monte Carlo: 10,000 iteraciones de diferentes estrategias',
      'Análisis Conjunto (Conjoint): Valor de atributos (ubicación, tamaño, precio)',
      'Dynamic Pricing Algorithms: Ajuste de precios en tiempo real',
      'Game Theory: Reacción de competencia a cambios de precio'
    ],
    precision: {
      description: 'Validamos la estrategia con backtesting y pilotamos en subset de unidades antes de roll-out completo.',
      metrics: [
        { value: '+15% Ingresos', label: 'vs Precio Fijo', description: 'Pricing dinámico genera 15% más ingresos vs estrategia de precio fijo' },
        { value: '92% Precisión', label: 'Proyección de Absorción', description: 'Precisión de 92% en proyección de unidades vendidas por mes' },
        { value: '+8% ROI', label: 'vs Estrategia Base', description: 'ROI aumenta 8 puntos porcentuales vs estrategia de pricing base' }
      ]
    }
  }

  const exampleReports = [
    {
      title: 'Precios por Etapa y Absorción',
      description: 'Estrategia de escalamiento de precios por etapa de venta. Observa cómo aumentamos precio +21% entre lanzamiento y etapa final manteniendo absorción saludable.',
      chartComponent: <GraficaPreciosPorEtapa />,
      insights: [
        {
          title: 'Lanzamiento con Descuento Agresivo',
          description: 'Etapa de lanzamiento con 8% de descuento genera momentum inicial: 28 unidades vendidas. Crea urgencia y FOMO (fear of missing out).'
        },
        {
          title: 'Escalamiento Gradual',
          description: 'Aumentamos precio +5% cada etapa. A pesar del aumento, ventas se mantienen saludables (22-42 unidades/etapa). Elasticidad manejable.'
        }
      ]
    },
    {
      title: 'Curva de Elasticidad Precio-Demanda',
      description: 'Relación entre precio y demanda. Muestra cuántas unidades puedes vender a cada nivel de precio. Crítico para encontrar el sweet spot.',
      chartComponent: <GraficaElasticidad />,
      insights: [
        {
          title: 'Punto de Máximo Ingreso',
          description: 'A $3,200K, vendes 95 unidades = $304M de ingresos. Si subes a $3,600K, vendes solo 60 unidades = $216M. El precio óptimo está en $3,000-$3,200K.'
        },
        {
          title: 'Elasticidad No Lineal',
          description: 'La demanda cae más rápido arriba de $3,400K (zona elástica). Debajo de $3,000K, demanda aumenta poco vs caída de precio (zona inelástica).'
        }
      ]
    },
    {
      title: 'Ingresos Acumulados: Real vs Proyección',
      description: 'Comparación de ingresos reales con pricing dinámico vs proyección base con precio fijo. Demuestra el impacto de la estrategia.',
      chartComponent: <GraficaIngresos />,
      insights: [
        {
          title: '+15% de Ingresos',
          description: 'A mes 8, ingresos reales son $395M vs $390M proyectados. Pricing dinámico genera $5M adicionales (+1.3%) en solo 8 meses.'
        },
        {
          title: 'Aceleración de Flujo',
          description: 'Los primeros meses generan más flujo de lo proyectado gracias a descuentos de lanzamiento. Esto financia construcción y reduce necesidad de crédito puente.'
        }
      ]
    }
  ]

  const deliverables = [
    {
      title: 'Reporte PDF de Estrategia',
      description: '50-70 páginas con análisis de elasticidad, estrategia recomendada, y simulación de escenarios.',
      icon: 'FileText',
      color: 'teseo',
      details: [
        'Executive Summary',
        'Análisis de competencia y mercado',
        'Curvas de elasticidad y willingness to pay',
        'Estrategia de pricing por etapa',
        'Simulación de escenarios',
        'Recomendaciones de descuentos y promociones'
      ]
    },
    {
      title: 'Playbook Operativo',
      description: 'Documento de 20 páginas con instrucciones paso a paso para ejecutar la estrategia.',
      icon: 'CheckCircle',
      color: 'success',
      details: [
        'Calendario de aumentos de precio',
        'Scripts de comunicación a clientes',
        'Manejo de objeciones ("¿por qué subió?")',
        'KPIs a monitorear semana a semana',
        'Protocolo de ajustes sobre la marcha'
      ]
    },
    {
      title: 'Dashboard de Monitoreo',
      description: 'Archivo Excel con dashboard de KPIs: absorción semanal, precio promedio, descuento promedio, inventario disponible.',
      icon: 'Target',
      color: 'tech',
      details: [
        'KPIs semanales automáticos',
        'Alertas: absorción baja, descuento alto',
        'Gráficas de tendencias',
        'Proyección vs real'
      ]
    },
    {
      title: 'Capacitación de Equipo de Ventas',
      description: 'Sesión de 2 horas con equipo de ventas para explicar estrategia y entrenar manejo de objeciones.',
      icon: 'Award',
      color: 'teseo',
      details: [
        'Explicación de estrategia (30 min)',
        'Role-playing: objeciones comunes (60 min)',
        'Q&A (30 min)'
      ]
    },
    {
      title: 'Soporte 60 Días',
      description: 'Acceso al equipo por 60 días (vs 30 en otros servicios) para ajustar estrategia sobre la marcha según performance real.',
      icon: 'Shield',
      color: 'success',
      details: [
        'Respuesta <24h por WhatsApp o email',
        '2 revisiones menores sin costo',
        'Ajustes de pricing si mercado cambia'
      ]
    }
  ]

  const tips = [
    {
      title: 'Implementa ANTES de lanzar ventas',
      description: 'La estrategia funciona mejor si la diseñas ANTES del lanzamiento. Si ya lanzaste con precio fijo, aún puedes aplicarla pero con menos flexibilidad.'
    },
    {
      title: 'Comunica los aumentos con transparencia',
      description: 'No ocultes que el precio subirá. Al contrario, úsalo como herramienta de urgencia: "El precio aumenta 5% el 1 de marzo. Aparta hoy con descuento".'
    },
    {
      title: 'Monitorea KPIs semanalmente',
      description: 'El pricing dinámico requiere ajustes sobre la marcha. Si la absorción cae >20% vs proyección, pausa el aumento. Soporte 60 días te ayuda con esto.'
    },
    {
      title: 'No subas precios si la absorción está lenta',
      description: 'El modelo te dice cuándo subir y cuándo pausar. Si vendes <50% de lo proyectado, NO subas. Primero diagnostica: ¿es el precio, el producto, o el marketing?'
    },
    {
      title: 'Combínalo con estrategia de descuentos',
      description: 'Los descuentos NO son malos si están planificados. Usa descuentos de lanzamiento para generar momentum, luego reduce gradualmente mientras subes precio base.'
    },
    {
      title: 'Capacita bien a tu equipo de ventas',
      description: 'El equipo de ventas debe entender la estrategia y saber manejar objeciones. "¿Por qué subió el precio?" → "Porque ya vendimos el 40% del inventario. Oferta y demanda".'
    }
  ]

  const pricing = {
    range: '$70K - $95K MXN',
    description: 'ROI promedio +15% de ingresos vs precio fijo. Se paga solo.',
    timeline: '12-16 días hábiles',
    includes: [
      'Reporte PDF (50-70 páginas)',
      'Playbook operativo (20 páginas)',
      'Dashboard de monitoreo en Excel',
      'Capacitación de equipo de ventas (2 horas)',
      'Soporte 60 días (vs 30 en otros servicios)',
      '2 revisiones menores sin costo'
    ]
  }

  const indiceContent = [
    { id: 'introduccion', titulo: 'Introducción', icon: 'Book', descripcion: 'Descripción del algoritmo de precios dinámicos que maximiza ingresos totales considerando elasticidad de demanda, velocidad de absorción objetivo, y reacción de competencia. Estrategia de pricing por etapas (lanzamiento, etapas intermedias, cierre) con ajustes automáticos según performance real. ROI promedio +15% de ingresos vs precio fijo tradicional.' },
    { id: 'proceso', titulo: 'Análisis de Precios', icon: 'TrendingUp', descripcion: 'Estudio profundo de precios de mercado y competencia: benchmarking con 5-10 proyectos comparables, análisis de elasticidad precio-demanda (curvas de demanda por tipología), y estimación de willingness to pay por segmento de cliente. Identificamos ventana de precios óptima donde maximizas ingreso sin frenar velocidad de venta crítica para flujo de caja.' },
    { id: 'metodologia', titulo: 'Análisis por Segmento', icon: 'Target', descripcion: 'Segmentación granular de inventario: pricing diferenciado por tipología (1, 2, 3 rec), ubicación dentro del desarrollo (pisos bajos vs altos, vista, orientación), y perfil de cliente (inversionista vs usuario final). Modelos de utilidad (Logit Multinomial) predicen probabilidad de compra por segmento según precio, maximizando revenue total del proyecto.' },
    { id: 'ejemplos', titulo: 'Sensibilidad del Precio', icon: 'BarChart3', descripcion: 'Análisis de elasticidad: ¿cuántas unidades vendes a $2.8M vs $3.2M? Curvas de demanda muestran trade-off entre precio y volumen. Identificamos punto de máximo ingreso total ($precio × $unidades_vendidas). Ejemplo: a $3.2M vendes 95 unidades = $304M ingreso; a $3.6M vendes 60 = $216M. El sweet spot está en zona inelástica de la curva.' },
    { id: 'entregables', titulo: 'Modelo de Precios', icon: 'Database', descripcion: 'Algoritmo de pricing dinámico personalizado: precios base por etapa de venta con reglas de ajuste automático según KPIs (absorción semanal, inventario disponible, días en mercado). Incluye estrategia de descuentos (lanzamiento, pronto pago, enganche alto) y calendario de aumentos de precio. Dashboard Excel para monitoreo en tiempo real y ajustes sobre la marcha.' },
    { id: 'tips', titulo: 'Riesgo y Simulación', icon: 'Shield', descripcion: 'Simulaciones Monte Carlo con 10,000 iteraciones: proyectamos ingresos acumulados, velocidad de sell-out, y ROI bajo diferentes estrategias de pricing (agresiva, moderada, conservadora). Análisis de riesgo identifica escenarios pesimistas (absorción 30% más lenta) y planes de contingencia (cuándo pausar aumentos o activar descuentos tácticos sin destruir margen).' },
    { id: 'pricing', titulo: 'Pricing y Contratación', icon: 'DollarSign', descripcion: 'Inversión de $70K-$95K MXN (12-16 días hábiles). Incluye reporte PDF (50-70 pág), playbook operativo (20 pág con scripts de venta), dashboard de monitoreo en Excel, capacitación de equipo de ventas (2 horas), y soporte extendido 60 días (vs 30 días en otros servicios) para ajustar estrategia según performance real. Se paga solo con incremento de ingresos.' }
  ]

  return (
    <ServicioGuideTemplate
      onNavigate={onNavigate}
      serviceName="Estrategia de Precios Dinámicos"
      tagline="¿Cuándo subir precios? ¿Cuánto? Maximiza ingresos sin frenar ventas."
      description="Diseña estrategia de pricing que maximiza ingresos considerando elasticidad de demanda, velocidad de venta, y reacción de competencia. Precios por etapa, descuentos estratégicos, y playbook operativo para tu equipo de ventas. +15% de ingresos vs precio fijo."
      heroGradient="from-teseo-500/20 to-success-500/20"
      icon={TrendingUp}
      indiceContent={indiceContent}
      steps={steps}
      methodology={methodology}
      exampleReports={exampleReports}
      deliverables={deliverables}
      tips={tips}
      pricing={pricing}
      ctaText="Solicitar Estrategia de Pricing"
      ctaLink="https://wa.me/5218116689405?text=Hola,%20me%20interesa%20contratar%20"
    />
  )
}

export default PreciosDinamicosGuide
