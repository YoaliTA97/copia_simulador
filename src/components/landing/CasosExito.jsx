/**
 * CasosExito - Casos de Éxito Reales
 * Desarrollos inmobiliarios que han usado Datalpine/Teseo Data Lab
 */

import { motion } from 'framer-motion'
import { TrendingDown, Users, TrendingUp, Target, MapPin, Award } from 'lucide-react'

export default function CasosExito() {
  const casos = [
    {
      nombre: 'Le Curve',
      ubicacion: 'Nuevo Vallarta, Riviera Nayarit',
      tipo: 'Condominios de Lujo',
      resultado: 'CAC -18%',
      descripcion: 'Redujimos el Costo de Adquisición de Cliente en 18% mediante análisis predictivo y optimización de canales',
      metrica: '-18%',
      metricaLabel: 'Reducción CAC',
      icon: TrendingDown,
      color: 'success',
      detalles: {
        unidades: '85 condominios',
        precioPromedio: '$4.5M MXN',
        periodo: '2024',
      }
    },
    {
      nombre: 'Rancho Nuevo Residencial',
      ubicacion: 'Tulancingo, Hidalgo',
      tipo: 'Fraccionamiento Residencial',
      resultado: '+13% Visitas',
      descripcion: 'Incrementamos el tráfico de prospectos calificados en 13% promedio mediante estrategia data-driven',
      metrica: '+13%',
      metricaLabel: 'Más Visitas',
      icon: Users,
      color: 'teseo',
      detalles: {
        unidades: '120 lotes',
        precioPromedio: '$650K MXN',
        periodo: '2024',
      }
    },
    {
      nombre: 'Zibatá',
      ubicacion: 'El Marqués, Querétaro',
      tipo: 'Desarrollo Mixto 1,100 Ha',
      resultado: '+4.2% Ventas Anuales',
      descripcion: 'Logramos incremento sostenido del 4.2% anual en ventas mediante simulación financiera avanzada',
      metrica: '+4.2%',
      metricaLabel: 'Ventas Anuales',
      icon: TrendingUp,
      color: 'warning',
      detalles: {
        unidades: '+50 desarrolladores',
        precioPromedio: '$2M - $8M MXN',
        periodo: '2023-2024',
      }
    },
    {
      nombre: 'Residencial Rosal',
      ubicacion: 'Tulancingo, Hidalgo',
      tipo: 'Residencial Premium',
      resultado: '+7% Conversión',
      descripcion: 'Mejoramos la tasa de conversión visita-venta en 7% con herramientas de análisis crediticio instantáneo',
      metrica: '+7%',
      metricaLabel: 'Conversión',
      icon: Target,
      color: 'tech',
      detalles: {
        unidades: '65 casas',
        precioPromedio: '$3.2M MXN',
        periodo: '2024',
      }
    }
  ]

  return (
    <section className="py-20 px-4 relative overflow-hidden" id="casos-exito">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-success-500/10 border border-success-500/30 rounded-full mb-4">
            <Award className="text-success-400" size={20} />
            <span className="text-success-400 text-sm font-semibold">
              Casos de Éxito Verificados
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Resultados <span className="glow-text">Comprobados</span>
          </h2>
          <p className="text-xl text-industrial-300 max-w-3xl mx-auto mb-6">
            Desarrollos inmobiliarios reales que transformaron sus operaciones con Datalpine
          </p>

          {/* Alianza AMPI */}
          <motion.div
            className="inline-flex items-center gap-3 px-6 py-3 bg-teseo-500/10 border border-teseo-500/30 rounded-xl"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <div className="w-2 h-2 bg-teseo-400 rounded-full animate-pulse" />
            <span className="text-white font-semibold">Aliados Estratégicos:</span>
            <span className="text-teseo-400 font-bold">AMPI Bahía de Banderas</span>
          </motion.div>
        </motion.div>

        {/* Grid de Casos */}
        <div className="grid md:grid-cols-2 gap-8">
          {casos.map((caso, index) => {
            const Icon = caso.icon
            return (
              <motion.div
                key={caso.nombre}
                className="card-glass-strong p-8 hover:border-teseo-500/50 transition-all duration-300"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-1">
                      {caso.nombre}
                    </h3>
                    <div className="flex items-center gap-2 text-industrial-400 text-sm mb-2">
                      <MapPin size={14} />
                      <span>{caso.ubicacion}</span>
                    </div>
                    <span className="inline-block px-3 py-1 bg-industrial-800 rounded-full text-xs text-industrial-300">
                      {caso.tipo}
                    </span>
                  </div>

                  <div className={`w-16 h-16 rounded-xl bg-${caso.color}-500/20 flex items-center justify-center`}>
                    <Icon className={`text-${caso.color}-400`} size={32} />
                  </div>
                </div>

                {/* Métrica Principal */}
                <div className="my-6 p-4 bg-industrial-800/50 border border-industrial-700 rounded-lg">
                  <p className={`text-4xl font-bold text-${caso.color}-400 mb-1`}>
                    {caso.metrica}
                  </p>
                  <p className="text-sm text-industrial-400">{caso.metricaLabel}</p>
                </div>

                {/* Descripción */}
                <p className="text-industrial-300 leading-relaxed mb-6">
                  {caso.descripcion}
                </p>

                {/* Detalles */}
                <div className="grid grid-cols-2 gap-4 pt-6 border-t border-industrial-700">
                  <div>
                    <p className="text-xs text-industrial-400 mb-1">Unidades</p>
                    <p className="text-sm font-semibold text-white">{caso.detalles.unidades}</p>
                  </div>
                  <div>
                    <p className="text-xs text-industrial-400 mb-1">Precio</p>
                    <p className="text-sm font-semibold text-white">{caso.detalles.precioPromedio}</p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-xs text-industrial-400 mb-1">Periodo</p>
                    <p className="text-sm font-semibold text-white">{caso.detalles.periodo}</p>
                  </div>
                </div>

                {/* Badge Resultado */}
                <div className="mt-6">
                  <div className={`inline-flex items-center gap-2 px-4 py-2 bg-${caso.color}-500/10 border border-${caso.color}-500/30 rounded-lg`}>
                    <div className={`w-2 h-2 bg-${caso.color}-400 rounded-full`} />
                    <span className={`text-${caso.color}-400 text-sm font-semibold`}>
                      {caso.resultado}
                    </span>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Footer CTA */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-xl text-industrial-300 mb-6">
            ¿Quieres ser el próximo caso de éxito?
          </p>
          <a
            href="#pricing"
            className="btn-primary py-4 px-8 text-lg inline-flex items-center gap-2"
          >
            <span>Ver Planes y Precios</span>
            <TrendingUp size={20} />
          </a>
        </motion.div>
      </div>

      {/* Background decoration */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-success-500/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-teseo-500/5 rounded-full blur-3xl -z-10" />
    </section>
  )
}
