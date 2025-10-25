/**
 * PricingSection - Pricing 3-Tier
 * Modelo Híbrido Mejorado con calculadora interactiva
 */

import { motion } from 'framer-motion'
import { Calculator, Home, Building2, Check, TrendingUp } from 'lucide-react'
import { useState } from 'react'

export default function PricingSection({ onAgendarDemo }) {
  const [tipoDesarrollo, setTipoDesarrollo] = useState('terrenos') // 'terrenos' o 'torres'
  const [numUnidades, setNumUnidades] = useState(30)

  // Calcular precio mensual con lógica de tiers correcta (precios flat por rango)
  const calcularPrecio = () => {
    if (tipoDesarrollo === 'terrenos') {
      if (numUnidades <= 30) {
        return 20000 // Tier 1: $20k flat
      } else if (numUnidades <= 60) {
        return 25000 // Tier 2: $25k flat
      } else if (numUnidades <= 100) {
        return 30000 // Tier 3: $30k flat
      } else {
        return 30000 + ((numUnidades - 100) * 300) // Más de 100: $30k + $300 por unidad sobre 100
      }
    } else { // torres
      if (numUnidades <= 30) {
        return 30000 // Tier 1: $30k flat
      } else if (numUnidades <= 60) {
        return 40000 // Tier 2: $40k flat
      } else if (numUnidades <= 100) {
        return 50000 // Tier 3: $50k flat
      } else {
        return 50000 + ((numUnidades - 100) * 400) // Más de 100: $50k + $400 por unidad sobre 100
      }
    }
  }

  const precio = calcularPrecio()
  const precioFormateado = new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(precio)

  const tiers = [
    {
      name: 'Tier 1',
      range: '1-30 unidades',
      terrenos: { descripcion: '$20,000 flat' },
      torres: { descripcion: '$30,000 flat' },
      ideal: 'Desarrolladores PyMEs',
      tipoProyecto: 'Terrenos/Casas',
      features: [
        'Simulador completo',
        'Análisis de riesgo',
        'Proyecciones ROI',
        'Documentos PDF',
        'Soporte por email'
      ]
    },
    {
      name: 'Tier 2',
      range: '31-60 unidades',
      terrenos: { descripcion: '$25,000 flat' },
      torres: { descripcion: '$40,000 flat' },
      ideal: 'Desarrolladores Medianos',
      tipoProyecto: 'Terrenos/Casas',
      popular: true,
      features: [
        'Todo de Tier 1',
        'Análisis multi-escenario',
        'Comparador de proyectos',
        'Branding personalizado',
        'Soporte prioritario'
      ]
    },
    {
      name: 'Tier 3',
      range: '61-100 unidades',
      terrenos: { descripcion: '$30,000 flat' },
      torres: { descripcion: '$50,000 flat' },
      ideal: 'Proyectos Grandes',
      tipoProyecto: 'Terrenos/Casas',
      features: [
        'Todo de Tier 2',
        'Integración CRM',
        'API personalizada',
        'Soporte dedicado 24/7',
        'Capacitación in-situ'
      ]
    }
  ]

  return (
    <section className="py-20 px-4 bg-industrial-900/50 relative overflow-hidden" id="pricing">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Pricing <span className="glow-text">Transparente</span>
          </h2>
          <p className="text-xl text-industrial-300 max-w-2xl mx-auto mb-3">
            Precios flat por tier. Sin sorpresas, sin costos ocultos.
          </p>
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-teseo-500/10 border border-teseo-500/30 rounded-full">
            <div className="w-2 h-2 bg-teseo-400 rounded-full animate-pulse" />
            <span className="text-teseo-400 text-sm font-semibold">
              Suscripción Mensual
            </span>
          </div>
        </motion.div>

        {/* Calculadora Interactiva */}
        <motion.div
          className="card-glass-strong p-8 mb-12 max-w-4xl mx-auto"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-3 mb-6">
            <Calculator className="text-teseo-400" size={32} />
            <h3 className="text-2xl font-bold text-white">Calculadora de Precio</h3>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            {/* Tipo de Desarrollo */}
            <div>
              <label className="block text-sm font-semibold text-industrial-300 mb-3">
                Tipo de Desarrollo
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setTipoDesarrollo('terrenos')}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    tipoDesarrollo === 'terrenos'
                      ? 'border-teseo-500 bg-teseo-500/10'
                      : 'border-industrial-700 bg-industrial-800/50 hover:border-industrial-600'
                  }`}
                >
                  <Home className={`mx-auto mb-2 ${tipoDesarrollo === 'terrenos' ? 'text-teseo-400' : 'text-industrial-400'}`} size={24} />
                  <p className={`text-sm font-semibold ${tipoDesarrollo === 'terrenos' ? 'text-white' : 'text-industrial-300'}`}>
                    Terrenos/Casas
                  </p>
                </button>

                <button
                  onClick={() => setTipoDesarrollo('torres')}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    tipoDesarrollo === 'torres'
                      ? 'border-teseo-500 bg-teseo-500/10'
                      : 'border-industrial-700 bg-industrial-800/50 hover:border-industrial-600'
                  }`}
                >
                  <Building2 className={`mx-auto mb-2 ${tipoDesarrollo === 'torres' ? 'text-teseo-400' : 'text-industrial-400'}`} size={24} />
                  <p className={`text-sm font-semibold ${tipoDesarrollo === 'torres' ? 'text-white' : 'text-industrial-300'}`}>
                    Torres/Deptos
                  </p>
                </button>
              </div>
            </div>

            {/* Número de Unidades */}
            <div>
              <label className="block text-sm font-semibold text-industrial-300 mb-3">
                Número de Unidades: <span className="text-teseo-400">{numUnidades}</span>
              </label>
              <input
                type="range"
                min="1"
                max="100"
                value={numUnidades}
                onChange={(e) => setNumUnidades(parseInt(e.target.value))}
                className="w-full h-2 bg-industrial-700 rounded-lg appearance-none cursor-pointer accent-teseo-500"
              />
              <div className="flex justify-between text-xs text-industrial-400 mt-2">
                <span>1</span>
                <span>30</span>
                <span>60</span>
                <span>100</span>
              </div>
            </div>
          </div>

          {/* Resultado */}
          <div className="bg-gradient-to-r from-teseo-500/20 to-tech-500/20 border border-teseo-500/30 rounded-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-industrial-300 mb-1">Suscripción Mensual</p>
                <p className="text-4xl md:text-5xl font-bold text-white">{precioFormateado}<span className="text-2xl text-industrial-400">/mes</span></p>
                <p className="text-sm text-industrial-400 mt-1">
                  {tipoDesarrollo === 'terrenos' ? 'Terrenos y Casas' : 'Torres y Departamentos'} • {numUnidades} unidades
                </p>
                <p className="text-xs text-teseo-400 mt-2">
                  ≈ {new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN', minimumFractionDigits: 0 }).format(precio * 12)}/año
                </p>
              </div>
              <motion.button
                onClick={onAgendarDemo}
                className="btn-primary py-3 px-6"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Cotizar Ahora
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Tiers Detallados */}
        <div className="grid md:grid-cols-3 gap-6">
          {tiers.map((tier, index) => (
            <motion.div
              key={tier.name}
              className={`relative card-glass-strong p-6 ${tier.popular ? 'ring-2 ring-teseo-500' : ''}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-teseo-500 to-tech-500 px-4 py-1 rounded-full text-white text-sm font-bold">
                  Más Popular
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-2xl font-bold text-white mb-2">{tier.name}</h3>
                <p className="text-teseo-400 font-semibold mb-1">{tier.range}</p>
                <p className="text-sm text-industrial-400">{tier.ideal}</p>
              </div>

              <div className="space-y-4 mb-6">
                <div className="bg-industrial-800/50 rounded-lg p-4">
                  <p className="text-xs text-industrial-400 mb-1">Terrenos/Casas</p>
                  <p className="text-white font-bold">{tier.terrenos.descripcion}</p>
                  <p className="text-xs text-industrial-400 mt-1">/mes</p>
                </div>
                <div className="bg-industrial-800/50 rounded-lg p-4">
                  <p className="text-xs text-industrial-400 mb-1">Torres/Deptos</p>
                  <p className="text-white font-bold">{tier.torres.descripcion}</p>
                  <p className="text-xs text-industrial-400 mt-1">/mes</p>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                {tier.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-2">
                    <Check className="text-success-400 flex-shrink-0 mt-0.5" size={16} />
                    <span className="text-sm text-industrial-300">{feature}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={onAgendarDemo}
                className={`w-full py-3 rounded-lg font-semibold transition-all ${
                  tier.popular
                    ? 'bg-gradient-to-r from-teseo-500 to-tech-500 text-white hover:shadow-lg'
                    : 'bg-industrial-700 text-white hover:bg-industrial-600'
                }`}
              >
                Agendar Demo
              </button>
            </motion.div>
          ))}
        </div>

        {/* Comparativo */}
        <motion.div
          className="mt-12 card-glass p-6 max-w-4xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-3 mb-4">
            <TrendingUp className="text-success-400" size={24} />
            <h4 className="text-xl font-bold text-white">Ahorro vs Consultorías</h4>
          </div>
          <div className="grid md:grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-sm text-industrial-400 mb-1">Consultorías Tradicionales</p>
              <p className="text-2xl font-bold text-red-400">$50K - $300K</p>
              <p className="text-xs text-industrial-500 mt-1">Pago único • 2-3 meses</p>
            </div>
            <div className="flex items-center justify-center">
              <div className="text-4xl font-bold text-success-400">→</div>
            </div>
            <div>
              <p className="text-sm text-industrial-400 mb-1">Datalpine Simulador</p>
              <p className="text-2xl font-bold text-success-400">$20K - $50K<span className="text-lg">/mes</span></p>
              <p className="text-xs text-industrial-500 mt-1">Suscripción • Resultados instantáneos</p>
            </div>
          </div>
          <p className="text-center text-teseo-400 font-bold text-lg mt-4">
            99% más rápido • Acceso continuo
          </p>
        </motion.div>
      </div>

      {/* Background decoration */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-teseo-500/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-20 left-0 w-96 h-96 bg-tech-500/5 rounded-full blur-3xl -z-10" />
    </section>
  )
}
