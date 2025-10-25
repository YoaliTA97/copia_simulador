/**
 * HowToUseSection - Tutorial Visual Paso a Paso
 * Muestra cómo usar Datalpine en 5 pasos con screenshots
 */

import { motion } from 'framer-motion'
import { Map, Settings, BarChart3, FileText, CheckCircle, Lightbulb } from 'lucide-react'

export default function HowToUseSection() {
  const pasos = [
    {
      numero: 1,
      titulo: 'Selecciona tu Lote',
      descripcion: 'Explora el mapa interactivo con 20 lotes disponibles. Cada lote muestra precio, área, zona y estado en tiempo real.',
      imagen: '/screenshots/imagen1.png',
      icon: Map,
      color: 'teseo',
      tips: [
        'Puedes hacer zoom para ver detalles',
        'Los lotes vendidos aparecen en rojo',
        'Click en cualquier lote para ver info completa'
      ],
      destacados: [
        { label: 'Precio', valor: '$650,000 MXN' },
        { label: 'Área', valor: '105 m²' },
        { label: 'Zona', valor: 'Intermedia' }
      ]
    },
    {
      numero: 2,
      titulo: 'Configura el Crédito',
      descripcion: 'Define el plazo, enganche, frecuencia de pago y tipo de crédito (FOVISSSTE, IMSS, INFONAVIT) con controles intuitivos.',
      imagen: '/screenshots/imagen2.png',
      icon: Settings,
      color: 'tech',
      tips: [
        'Ajusta el enganche con el slider',
        'Prueba diferentes plazos para comparar',
        'Selecciona tu tipo de crédito institucional'
      ],
      destacados: [
        { label: 'Enganche', valor: '20%' },
        { label: 'Plazo', valor: '3 años' },
        { label: 'Frecuencia', valor: 'Mensual' }
      ]
    },
    {
      numero: 3,
      titulo: 'Analiza Resultados',
      descripcion: 'Dashboard ejecutivo con KPIs financieros clave: ROI, TIR, flujos de efectivo y evaluación de riesgo crediticio con score visual.',
      imagen: '/screenshots/imagen 3.png',
      icon: BarChart3,
      color: 'warning',
      tips: [
        'Revisa el score de riesgo crediticio',
        'Analiza el ROI y TIR proyectados',
        'Verifica los flujos de efectivo mensuales'
      ],
      destacados: [
        { label: 'ROI', valor: '15.8%' },
        { label: 'TIR', valor: '12.4%' },
        { label: 'Score', valor: 'Medio' }
      ]
    },
    {
      numero: 4,
      titulo: 'Revisa Amortización',
      descripcion: 'Tabla detallada mes a mes con pagos, principal, intereses y balance. Exportable a Excel/PDF para compartir con tu cliente.',
      imagen: '/screenshots/4.5 Tabla de amortizaciones.png',
      icon: FileText,
      color: 'success',
      tips: [
        'Descarga la tabla en Excel o PDF',
        'Comparte directamente con tu cliente',
        'Revisa el desglose mes a mes completo'
      ],
      destacados: [
        { label: 'Pago Mensual', valor: '$17,313' },
        { label: 'Total Intereses', valor: '+$103,263' },
        { label: 'Total a Pagar', valor: '$753,263' }
      ]
    },
    {
      numero: 5,
      titulo: 'Genera Documentos',
      descripcion: 'PDF profesional automático con branding, información del cliente, análisis financiero completo y evaluación de riesgo.',
      imagen: '/screenshots/imagen 5.png',
      icon: CheckCircle,
      color: 'teseo',
      tips: [
        'PDF con tu logo y branding',
        'Incluye todos los cálculos y gráficas',
        'Listo para presentar al cliente'
      ],
      destacados: [
        { label: 'Formato', valor: 'PDF Profesional' },
        { label: 'Branding', valor: 'Personalizado' },
        { label: 'Descarga', valor: 'Instantánea' }
      ]
    }
  ]

  return (
    <section className="py-20 px-4 bg-gradient-to-br from-industrial-900 to-industrial-800 relative overflow-hidden" id="como-usar">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-tech-500/10 border border-tech-500/30 rounded-full mb-4">
            <Lightbulb className="text-tech-400" size={20} />
            <span className="text-tech-400 text-sm font-semibold">
              Tutorial Paso a Paso
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Cómo Usar <span className="glow-text">Datalpine</span> en 5 Pasos
          </h2>
          <p className="text-xl text-industrial-300 max-w-3xl mx-auto">
            Simulación financiera completa en menos de 15 minutos
          </p>
        </motion.div>

        {/* Steps */}
        <div className="space-y-20">
          {pasos.map((paso, index) => {
            const Icon = paso.icon
            const isEven = index % 2 === 0

            return (
              <motion.div
                key={paso.numero}
                className="grid lg:grid-cols-2 gap-12 items-center"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6 }}
              >
                {/* Contenido */}
                <div className={isEven ? 'lg:order-1' : 'lg:order-2'}>
                  {/* Badge con número */}
                  <div className="flex items-center gap-4 mb-6">
                    <div className={`w-16 h-16 rounded-2xl bg-${paso.color}-500/20 border-2 border-${paso.color}-500/50 flex items-center justify-center`}>
                      <Icon className={`text-${paso.color}-400`} size={32} />
                    </div>
                    <div>
                      <p className="text-sm text-industrial-400 font-semibold">Paso {paso.numero} de 5</p>
                      <h3 className="text-3xl font-bold text-white">{paso.titulo}</h3>
                    </div>
                  </div>

                  <p className="text-lg text-industrial-300 mb-6 leading-relaxed">
                    {paso.descripcion}
                  </p>

                  {/* Destacados */}
                  <div className="grid grid-cols-3 gap-3 mb-6">
                    {paso.destacados.map((dest, i) => (
                      <div key={i} className="bg-industrial-800/50 rounded-lg p-3">
                        <p className="text-xs text-industrial-400 mb-1">{dest.label}</p>
                        <p className={`text-sm font-bold text-${paso.color}-400`}>{dest.valor}</p>
                      </div>
                    ))}
                  </div>

                  {/* Tips */}
                  <div className={`bg-${paso.color}-500/10 border border-${paso.color}-500/30 rounded-xl p-4`}>
                    <p className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                      <Lightbulb className={`text-${paso.color}-400`} size={16} />
                      Tips Útiles:
                    </p>
                    <ul className="space-y-2">
                      {paso.tips.map((tip, i) => (
                        <li key={i} className="text-sm text-industrial-300 flex items-start gap-2">
                          <span className={`text-${paso.color}-400 mt-0.5`}>•</span>
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Screenshot */}
                <div className={isEven ? 'lg:order-2' : 'lg:order-1'}>
                  <motion.div
                    className="relative"
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.3 }}
                  >
                    {/* Screenshot Container */}
                    <div className="relative aspect-[4/3] bg-gradient-to-br from-industrial-800 to-industrial-900 rounded-2xl overflow-hidden border-2 border-industrial-700 shadow-2xl">
                      <img
                        src={paso.imagen}
                        alt={paso.titulo}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none'
                          e.currentTarget.nextElementSibling.style.display = 'flex'
                        }}
                      />

                      {/* Placeholder si no carga */}
                      <div className="absolute inset-0 hidden items-center justify-center bg-industrial-800">
                        <div className="text-center p-8">
                          <Icon className={`text-${paso.color}-400 mx-auto mb-4`} size={64} />
                          <p className="text-white font-semibold mb-2">{paso.titulo}</p>
                          <p className="text-industrial-400 text-sm">Screenshot del paso {paso.numero}</p>
                        </div>
                      </div>

                      {/* Overlay con número */}
                      <div className="absolute top-4 left-4">
                        <div className={`w-12 h-12 rounded-full bg-${paso.color}-500 flex items-center justify-center text-white text-xl font-bold shadow-lg`}>
                          {paso.numero}
                        </div>
                      </div>
                    </div>

                    {/* Decoración */}
                    <div className={`absolute -bottom-4 -right-4 w-32 h-32 bg-${paso.color}-500/10 rounded-full blur-3xl -z-10`} />
                  </motion.div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* CTA Final */}
        <motion.div
          className="mt-20 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="card-glass-strong p-8 max-w-2xl mx-auto">
            <CheckCircle className="text-success-400 mx-auto mb-4" size={48} />
            <h3 className="text-2xl font-bold text-white mb-3">
              ¿Listo para Empezar?
            </h3>
            <p className="text-industrial-300 mb-6">
              Todo este proceso toma menos de 15 minutos y obtienes resultados profesionales instantáneos
            </p>
            <a
              href="#pricing"
              className="btn-primary py-4 px-8 text-lg inline-flex items-center gap-2"
            >
              Ver Planes y Precios
            </a>
          </div>
        </motion.div>
      </div>

      {/* Background decoration */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-tech-500/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-teseo-500/5 rounded-full blur-3xl -z-10" />
    </section>
  )
}
