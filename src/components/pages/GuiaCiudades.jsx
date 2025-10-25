import { useEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import { ArrowLeft, MapPin, TrendingUp, Building2, DollarSign, CheckCircle, AlertTriangle, Target, BarChart3, Calculator } from 'lucide-react'

export default function GuiaCiudades({ onNavigate }) {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <Helmet>
        <title>Mejores Ciudades para Invertir en Terrenos en México 2025 | Guía Completa</title>
        <meta name="description" content="Descubre las 10 mejores ciudades de México para invertir en terrenos en 2025: análisis de plusvalía, ROI, precios promedio y ciudades emergentes con mayor potencial de crecimiento." />
        <meta name="keywords" content="mejores ciudades invertir terrenos México, dónde comprar terreno México 2025, ciudades plusvalía alta México, inversión inmobiliaria terrenos, ROI terrenos México" />
        <link rel="canonical" href="https://datalpine.mx/guia-mejores-ciudades-terrenos" />

        {/* Open Graph */}
        <meta property="og:title" content="Mejores Ciudades para Invertir en Terrenos México 2025" />
        <meta property="og:description" content="Top 10 ciudades con mayor plusvalía y ROI para comprar terrenos en México. Análisis de precios, crecimiento e infraestructura." />
        <meta property="og:type" content="article" />
        <meta property="og:url" content="https://datalpine.mx/guia-mejores-ciudades-terrenos" />

        {/* Article tags */}
        <meta property="article:published_time" content="2025-01-15T00:00:00Z" />
        <meta property="article:modified_time" content="2025-01-15T00:00:00Z" />
        <meta property="article:author" content="Datalpine - Inteligencia Inmobiliaria" />
        <meta property="article:section" content="Inversión Inmobiliaria" />
        <meta property="article:tag" content="Inversión Terrenos" />
        <meta property="article:tag" content="Plusvalía México" />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-br from-industrial-900 via-industrial-800 to-industrial-900 industrial-grid py-12">
        <div className="max-w-4xl mx-auto px-4">
          {/* Header */}
          <button
            onClick={() => onNavigate?.('simulador')}
            className="flex items-center gap-2 text-industrial-400 hover:text-teseo-400 transition-colors mb-6 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Volver al Simulador
          </button>

          {/* Hero */}
          <div className="card-glass-strong border border-industrial-700 rounded-xl p-8 mb-8">
            <div className="flex items-start gap-4 mb-4">
              <div className="p-3 bg-teseo-500/20 rounded-lg">
                <MapPin className="w-8 h-8 text-teseo-400" />
              </div>
              <div className="flex-1">
                <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
                  Mejores Ciudades para Invertir en Terrenos México 2025
                </h1>
                <p className="text-lg text-industrial-300">
                  Top 10 ciudades con mayor plusvalía, ROI y potencial de crecimiento para comprar terrenos
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 text-sm">
              <div className="flex items-center gap-2 text-industrial-400">
                <BarChart3 className="w-4 h-4" />
                <span>Lectura: 9 min</span>
              </div>
              <div className="flex items-center gap-2 text-industrial-400">
                <MapPin className="w-4 h-4" />
                <span>10 ciudades analizadas</span>
              </div>
              <div className="flex items-center gap-2 text-success-400">
                <CheckCircle className="w-4 h-4" />
                <span>Actualizado Enero 2025</span>
              </div>
            </div>
          </div>

          {/* Introducción */}
          <div className="card-glass border border-industrial-700/50 rounded-lg p-6 mb-8">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
              <Target className="w-6 h-6 text-teseo-400" />
              ¿Por qué es importante elegir la ciudad correcta?
            </h2>
            <div className="prose prose-invert max-w-none space-y-4 text-industrial-300">
              <p className="text-lg leading-relaxed">
                Elegir <strong className="text-white">dónde comprar un terreno</strong> es tan importante como cuánto pagas por él. Una ciudad con <strong className="text-white">alto crecimiento poblacional</strong> y desarrollo de infraestructura puede duplicar o triplicar el valor de tu terreno en 5-10 años.
              </p>
              <p className="leading-relaxed">
                En México, ciudades como <strong className="text-white">Querétaro, Mérida y Playa del Carmen</strong> han registrado crecimientos de plusvalía del <strong className="text-teseo-400">8%-12% anual</strong> en los últimos años, superando ampliamente la inflación.
              </p>

              <div className="bg-teseo-500/10 border border-teseo-500/30 rounded-lg p-5 my-6">
                <h3 className="text-lg font-semibold text-teseo-400 mb-3 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  Dato clave 2025
                </h3>
                <p className="text-white mb-0">
                  Según BBVA Research, las ciudades con <strong>mayor inversión en infraestructura</strong> (carreteras, aeropuertos, hospitales) tienen un <strong>ROI promedio de 18% en 5 años</strong> para terrenos residenciales.
                </p>
              </div>
            </div>
          </div>

          {/* Criterios de Evaluación */}
          <div className="card-glass border border-industrial-700/50 rounded-lg p-6 mb-8">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
              <CheckCircle className="w-6 h-6 text-teseo-400" />
              6 Criterios para evaluar una ciudad
            </h2>

            <div className="space-y-4">
              {[
                {
                  icono: TrendingUp,
                  titulo: 'Crecimiento poblacional',
                  descripcion: 'Ciudades con crecimiento >2% anual tienen mayor demanda de vivienda y terrenos. Ejemplo: Cancún (+3.5% anual).',
                  valor: 'Ideal: +2% anual'
                },
                {
                  icono: Building2,
                  titulo: 'Desarrollo de infraestructura',
                  descripcion: 'Nuevas carreteras, aeropuertos, hospitales y escuelas incrementan la plusvalía. Ejemplo: Tren Maya en Península de Yucatán.',
                  valor: 'Clave para plusvalía'
                },
                {
                  icono: DollarSign,
                  titulo: 'Precio promedio del m²',
                  descripcion: 'Ciudades con precio accesible pero alto potencial de crecimiento ofrecen mejor ROI. Ejemplo: Mérida ($8,500/m² vs CDMX $35,000/m²).',
                  valor: '$5,000-$15,000/m²'
                },
                {
                  icono: BarChart3,
                  titulo: 'Plusvalía histórica',
                  descripcion: 'Analiza crecimiento de precios de los últimos 5 años. Plusvalía >6% anual indica ciudad con demanda sostenida.',
                  valor: 'Mínimo: +6% anual'
                },
                {
                  icono: Building2,
                  titulo: 'Sectores económicos fuertes',
                  descripcion: 'Ciudades con industria diversificada (manufactura, turismo, tecnología) son más resilientes. Ejemplo: Querétaro (aeroespacial).',
                  valor: '3+ sectores activos'
                },
                {
                  icono: MapPin,
                  titulo: 'Disponibilidad de servicios',
                  descripcion: 'Agua, luz, drenaje, internet, hospitales y escuelas cercanas incrementan el valor del terreno.',
                  valor: 'Todos los servicios'
                }
              ].map((criterio, idx) => (
                <div key={idx} className="bg-industrial-900/40 border border-industrial-700 rounded-lg p-5">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 p-3 bg-teseo-500/20 rounded-lg">
                      <criterio.icono className="w-6 h-6 text-teseo-400" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-lg font-semibold text-white">{criterio.titulo}</h3>
                        <span className="text-xs text-teseo-400 bg-teseo-500/20 px-3 py-1 rounded-full">{criterio.valor}</span>
                      </div>
                      <p className="text-industrial-300 text-sm">{criterio.descripcion}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Top 10 Ciudades */}
          <div className="card-glass border border-industrial-700/50 rounded-lg p-6 mb-8">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
              <MapPin className="w-6 h-6 text-teseo-400" />
              Top 10 Ciudades para Invertir en Terrenos 2025
            </h2>

            <div className="space-y-6">
              {/* Ciudad 1: Querétaro */}
              <div className="bg-gradient-to-r from-success-500/10 to-transparent border border-success-500/30 rounded-lg p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-3xl font-bold text-success-400">#1</span>
                      <h3 className="text-2xl font-bold text-white">Querétaro</h3>
                    </div>
                    <p className="text-industrial-400 text-sm">Bajío, México</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-industrial-400">Plusvalía anual</p>
                    <p className="text-2xl font-bold text-success-400">+10.5%</p>
                  </div>
                </div>

                <div className="grid sm:grid-cols-3 gap-4 mb-4">
                  <div className="bg-industrial-900/60 rounded-lg p-3">
                    <p className="text-xs text-industrial-400 mb-1">Precio promedio/m²</p>
                    <p className="text-lg font-bold text-white">$12,500</p>
                  </div>
                  <div className="bg-industrial-900/60 rounded-lg p-3">
                    <p className="text-xs text-industrial-400 mb-1">ROI estimado 5 años</p>
                    <p className="text-lg font-bold text-teseo-400">65%</p>
                  </div>
                  <div className="bg-industrial-900/60 rounded-lg p-3">
                    <p className="text-xs text-industrial-400 mb-1">Crecimiento poblacional</p>
                    <p className="text-lg font-bold text-white">+2.8%</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <h4 className="text-sm font-semibold text-white mb-2">✅ Por qué invertir:</h4>
                    <ul className="text-industrial-300 text-sm space-y-1">
                      <li>• Hub aeroespacial y automotriz (BMW, Airbus, Bombardier)</li>
                      <li>• Crecimiento económico sostenido +6% anual</li>
                      <li>• Infraestructura de clase mundial (aeropuerto, carreteras)</li>
                      <li>• Ciudad más segura de México (2023)</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white mb-2">🎯 Zonas recomendadas:</h4>
                    <p className="text-industrial-300 text-sm">El Marqués, Corregidora, Juriquilla, Santa Rosa Jáuregui</p>
                  </div>
                </div>
              </div>

              {/* Ciudad 2: Mérida */}
              <div className="bg-industrial-900/40 border border-industrial-700 rounded-lg p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-3xl font-bold text-teseo-400">#2</span>
                      <h3 className="text-2xl font-bold text-white">Mérida</h3>
                    </div>
                    <p className="text-industrial-400 text-sm">Yucatán, México</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-industrial-400">Plusvalía anual</p>
                    <p className="text-2xl font-bold text-success-400">+9.8%</p>
                  </div>
                </div>

                <div className="grid sm:grid-cols-3 gap-4 mb-4">
                  <div className="bg-industrial-900/60 rounded-lg p-3">
                    <p className="text-xs text-industrial-400 mb-1">Precio promedio/m²</p>
                    <p className="text-lg font-bold text-white">$8,500</p>
                  </div>
                  <div className="bg-industrial-900/60 rounded-lg p-3">
                    <p className="text-xs text-industrial-400 mb-1">ROI estimado 5 años</p>
                    <p className="text-lg font-bold text-teseo-400">58%</p>
                  </div>
                  <div className="bg-industrial-900/60 rounded-lg p-3">
                    <p className="text-xs text-industrial-400 mb-1">Crecimiento poblacional</p>
                    <p className="text-lg font-bold text-white">+2.5%</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <h4 className="text-sm font-semibold text-white mb-2">✅ Por qué invertir:</h4>
                    <ul className="text-industrial-300 text-sm space-y-1">
                      <li>• Tren Maya impulsa desarrollo inmobiliario exponencial</li>
                      <li>• Precios aún accesibles vs otras ciudades</li>
                      <li>• Alta demanda de extranjeros (nómadas digitales, jubilados)</li>
                      <li>• Calidad de vida alta, baja criminalidad</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white mb-2">🎯 Zonas recomendadas:</h4>
                    <p className="text-industrial-300 text-sm">Conkal, Cholul, Temozon Norte, Caucel</p>
                  </div>
                </div>
              </div>

              {/* Ciudad 3: Playa del Carmen */}
              <div className="bg-industrial-900/40 border border-industrial-700 rounded-lg p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-3xl font-bold text-teseo-400">#3</span>
                      <h3 className="text-2xl font-bold text-white">Playa del Carmen</h3>
                    </div>
                    <p className="text-industrial-400 text-sm">Quintana Roo, México</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-industrial-400">Plusvalía anual</p>
                    <p className="text-2xl font-bold text-success-400">+12.2%</p>
                  </div>
                </div>

                <div className="grid sm:grid-cols-3 gap-4 mb-4">
                  <div className="bg-industrial-900/60 rounded-lg p-3">
                    <p className="text-xs text-industrial-400 mb-1">Precio promedio/m²</p>
                    <p className="text-lg font-bold text-white">$18,500</p>
                  </div>
                  <div className="bg-industrial-900/60 rounded-lg p-3">
                    <p className="text-xs text-industrial-400 mb-1">ROI estimado 5 años</p>
                    <p className="text-lg font-bold text-teseo-400">78%</p>
                  </div>
                  <div className="bg-industrial-900/60 rounded-lg p-3">
                    <p className="text-xs text-industrial-400 mb-1">Crecimiento poblacional</p>
                    <p className="text-lg font-bold text-white">+3.5%</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <h4 className="text-sm font-semibold text-white mb-2">✅ Por qué invertir:</h4>
                    <ul className="text-industrial-300 text-sm space-y-1">
                      <li>• Mayor crecimiento turístico de México (+15% anual)</li>
                      <li>• Demanda internacional constante (70% extranjeros)</li>
                      <li>• Tren Maya conecta con toda la península</li>
                      <li>• Rentas vacacionales con ROI 8%-12% anual</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white mb-2">⚠️ Considera:</h4>
                    <p className="text-industrial-300 text-sm">Precios más altos, mayor competencia, verifica permisos de construcción</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white mb-2">🎯 Zonas recomendadas:</h4>
                    <p className="text-industrial-300 text-sm">Playacar, Ejido Sur, Villas del Sol, Colosio</p>
                  </div>
                </div>
              </div>

              {/* Resumen otras 7 ciudades */}
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-industrial-700">
                      <th className="text-left p-3 text-industrial-400 font-semibold">#</th>
                      <th className="text-left p-3 text-industrial-400 font-semibold">Ciudad</th>
                      <th className="text-right p-3 text-industrial-400 font-semibold">Precio/m²</th>
                      <th className="text-right p-3 text-industrial-400 font-semibold">Plusvalía</th>
                      <th className="text-right p-3 text-industrial-400 font-semibold">ROI 5 años</th>
                    </tr>
                  </thead>
                  <tbody className="text-industrial-300">
                    <tr className="border-b border-industrial-800">
                      <td className="p-3 font-bold text-teseo-400">4</td>
                      <td className="p-3">
                        <div>
                          <p className="font-semibold text-white">Guadalajara</p>
                          <p className="text-xs text-industrial-400">Jalisco</p>
                        </div>
                      </td>
                      <td className="text-right p-3 text-white">$14,200</td>
                      <td className="text-right p-3 text-success-400">+8.5%</td>
                      <td className="text-right p-3 text-teseo-400 font-semibold">52%</td>
                    </tr>
                    <tr className="border-b border-industrial-800">
                      <td className="p-3 font-bold text-teseo-400">5</td>
                      <td className="p-3">
                        <div>
                          <p className="font-semibold text-white">Monterrey</p>
                          <p className="text-xs text-industrial-400">Nuevo León</p>
                        </div>
                      </td>
                      <td className="text-right p-3 text-white">$16,800</td>
                      <td className="text-right p-3 text-success-400">+7.8%</td>
                      <td className="text-right p-3 text-teseo-400 font-semibold">48%</td>
                    </tr>
                    <tr className="border-b border-industrial-800">
                      <td className="p-3 font-bold text-teseo-400">6</td>
                      <td className="p-3">
                        <div>
                          <p className="font-semibold text-white">Aguascalientes</p>
                          <p className="text-xs text-industrial-400">Aguascalientes</p>
                        </div>
                      </td>
                      <td className="text-right p-3 text-white">$9,500</td>
                      <td className="text-right p-3 text-success-400">+9.2%</td>
                      <td className="text-right p-3 text-teseo-400 font-semibold">55%</td>
                    </tr>
                    <tr className="border-b border-industrial-800">
                      <td className="p-3 font-bold text-teseo-400">7</td>
                      <td className="p-3">
                        <div>
                          <p className="font-semibold text-white">Cancún</p>
                          <p className="text-xs text-industrial-400">Quintana Roo</p>
                        </div>
                      </td>
                      <td className="text-right p-3 text-white">$22,000</td>
                      <td className="text-right p-3 text-success-400">+11.5%</td>
                      <td className="text-right p-3 text-teseo-400 font-semibold">72%</td>
                    </tr>
                    <tr className="border-b border-industrial-800">
                      <td className="p-3 font-bold text-teseo-400">8</td>
                      <td className="p-3">
                        <div>
                          <p className="font-semibold text-white">San Luis Potosí</p>
                          <p className="text-xs text-industrial-400">San Luis Potosí</p>
                        </div>
                      </td>
                      <td className="text-right p-3 text-white">$8,200</td>
                      <td className="text-right p-3 text-success-400">+7.5%</td>
                      <td className="text-right p-3 text-teseo-400 font-semibold">46%</td>
                    </tr>
                    <tr className="border-b border-industrial-800">
                      <td className="p-3 font-bold text-teseo-400">9</td>
                      <td className="p-3">
                        <div>
                          <p className="font-semibold text-white">León</p>
                          <p className="text-xs text-industrial-400">Guanajuato</p>
                        </div>
                      </td>
                      <td className="text-right p-3 text-white">$10,500</td>
                      <td className="text-right p-3 text-success-400">+8.0%</td>
                      <td className="text-right p-3 text-teseo-400 font-semibold">50%</td>
                    </tr>
                    <tr className="border-b border-industrial-800">
                      <td className="p-3 font-bold text-teseo-400">10</td>
                      <td className="p-3">
                        <div>
                          <p className="font-semibold text-white">Puebla</p>
                          <p className="text-xs text-industrial-400">Puebla</p>
                        </div>
                      </td>
                      <td className="text-right p-3 text-white">$11,800</td>
                      <td className="text-right p-3 text-success-400">+7.2%</td>
                      <td className="text-right p-3 text-teseo-400 font-semibold">44%</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Ciudades Emergentes */}
          <div className="card-glass border border-industrial-700/50 rounded-lg p-6 mb-8">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
              <TrendingUp className="w-6 h-6 text-teseo-400" />
              Ciudades emergentes a considerar (2025-2030)
            </h2>

            <p className="text-industrial-300 mb-6">
              Estas ciudades tienen <strong className="text-white">precios aún bajos</strong> pero muestran señales de crecimiento acelerado por proyectos de infraestructura, nearshoring o turismo:
            </p>

            <div className="grid md:grid-cols-2 gap-4">
              {[
                {
                  ciudad: 'Tulum',
                  estado: 'Quintana Roo',
                  precio: '$15,000/m²',
                  motivo: 'Tren Maya, aeropuerto internacional 2024, boom turístico sustentable',
                  riesgo: 'Alto',
                  potencial: '+15% anual'
                },
                {
                  ciudad: 'Celaya',
                  estado: 'Guanajuato',
                  precio: '$6,500/m²',
                  motivo: 'Nearshoring, corredor industrial Querétaro-León, manufactura automotriz',
                  riesgo: 'Medio',
                  potencial: '+8% anual'
                },
                {
                  ciudad: 'Saltillo',
                  estado: 'Coahuila',
                  precio: '$7,800/m²',
                  motivo: 'Hub automotriz, cercanía con EE.UU., inversión extranjera',
                  riesgo: 'Medio',
                  potencial: '+7.5% anual'
                },
                {
                  ciudad: 'Puerto Vallarta',
                  estado: 'Jalisco',
                  precio: '$19,500/m²',
                  motivo: 'Turismo internacional, jubilados extranjeros, rentas vacacionales',
                  riesgo: 'Medio-Alto',
                  potencial: '+10% anual'
                }
              ].map((ciudad, idx) => (
                <div key={idx} className="bg-industrial-900/40 border border-industrial-700 rounded-lg p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-lg font-bold text-white">{ciudad.ciudad}</h3>
                      <p className="text-sm text-industrial-400">{ciudad.estado}</p>
                    </div>
                    <span className="text-teseo-400 font-bold text-lg">{ciudad.precio}</span>
                  </div>
                  <p className="text-industrial-300 text-sm mb-3">{ciudad.motivo}</p>
                  <div className="flex items-center justify-between text-xs">
                    <span className={`px-2 py-1 rounded ${ciudad.riesgo === 'Alto' ? 'bg-danger-500/20 text-danger-400' : 'bg-warning-500/20 text-warning-400'}`}>
                      Riesgo: {ciudad.riesgo}
                    </span>
                    <span className="text-success-400 font-semibold">{ciudad.potencial}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-warning-500/10 border border-warning-500/30 rounded-lg p-5 mt-6">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-warning-400 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-warning-400 mb-2">Ciudades emergentes = Mayor riesgo</h4>
                  <p className="text-industrial-300 text-sm">
                    Aunque tienen <strong className="text-white">alto potencial de plusvalía</strong>, también enfrentan riesgos: cambios regulatorios, burbuja inmobiliaria, saturación turística. Investiga antes de invertir.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Errores Comunes */}
          <div className="card-glass border border-industrial-700/50 rounded-lg p-6 mb-8">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
              <AlertTriangle className="w-6 h-6 text-danger-400" />
              5 Errores al elegir ciudad para invertir
            </h2>

            <div className="space-y-4">
              {[
                {
                  error: 'Comprar solo porque "es barato"',
                  explicacion: 'Un terreno de $3,000/m² en una ciudad sin crecimiento poblacional o económico NO es una ganga. Busca ciudades con fundamentos económicos sólidos.',
                  solucion: 'Prioriza crecimiento económico y poblacional sobre precio bajo'
                },
                {
                  error: 'Ignorar proyectos de infraestructura',
                  explicacion: 'No investigar si hay carreteras, aeropuertos, hospitales o parques industriales en desarrollo cerca del terreno.',
                  solucion: 'Consulta planes de desarrollo urbano municipales y estatales'
                },
                {
                  error: 'No verificar uso de suelo',
                  explicacion: 'Comprar terreno habitacional en ciudad con economía puramente industrial (y viceversa) limita tu mercado potencial.',
                  solucion: 'Alinea tipo de terreno con demanda económica de la ciudad'
                },
                {
                  error: 'Sobreestimar la plusvalía turística',
                  explicacion: 'Ciudades turísticas (Tulum, Cancún) tienen alta volatilidad. Un cambio regulatorio o crisis puede afectar 30%-50% del valor.',
                  solucion: 'Diversifica: combina ciudades turísticas con industriales/residenciales'
                },
                {
                  error: 'No considerar liquidez del mercado',
                  explicacion: 'Ciudades pequeñas pueden tener terrenos baratos, pero tardarás años en vender. Ciudades grandes tienen mercado activo.',
                  solucion: 'Evalúa tiempo promedio de venta en la zona (idealmente <12 meses)'
                }
              ].map((item, idx) => (
                <div key={idx} className="bg-industrial-900/40 border border-danger-500/30 rounded-lg p-5">
                  <h3 className="font-semibold text-danger-400 mb-2 flex items-center gap-2">
                    <span className="text-xl">❌</span>
                    {item.error}
                  </h3>
                  <p className="text-industrial-300 text-sm mb-3">{item.explicacion}</p>
                  <div className="bg-success-500/10 border-l-4 border-success-500 pl-4 py-2">
                    <p className="text-success-400 text-xs font-semibold mb-1">✅ Solución:</p>
                    <p className="text-industrial-300 text-sm">{item.solucion}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Cómo Evaluar Plusvalía */}
          <div className="card-glass border border-industrial-700/50 rounded-lg p-6 mb-8">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
              <BarChart3 className="w-6 h-6 text-teseo-400" />
              Cómo evaluar la plusvalía de una zona
            </h2>

            <div className="space-y-4">
              <p className="text-industrial-300">
                Antes de comprar, realiza este <strong className="text-white">checklist de 5 pasos</strong>:
              </p>

              <div className="space-y-3">
                {[
                  {
                    paso: '1. Consulta precios históricos',
                    accion: 'Usa portales como Propiedades.com, Inmuebles24 o Vivanuncios para ver precios de terrenos en esa zona hace 2, 5 y 10 años. Calcula crecimiento anual promedio.'
                  },
                  {
                    paso: '2. Revisa plan de desarrollo urbano',
                    accion: 'En el sitio web del municipio, busca planes municipales o estatales. Identifica proyectos de infraestructura cerca (escuelas, hospitales, parques, carreteras).'
                  },
                  {
                    paso: '3. Analiza censo poblacional',
                    accion: 'Consulta INEGI para ver crecimiento poblacional de la ciudad en los últimos 10 años. Busca ciudades con +2% anual sostenido.'
                  },
                  {
                    paso: '4. Verifica inversión empresarial',
                    accion: 'Investiga qué empresas grandes han abierto operaciones en la ciudad en los últimos 5 años. Más empresas = más empleos = más demanda de vivienda.'
                  },
                  {
                    paso: '5. Camina la zona',
                    accion: 'Visita el terreno y zonas aledañas. Observa: ¿hay construcciones nuevas? ¿Servicios completos? ¿Vialidades pavimentadas? ¿Comercios cercanos?'
                  }
                ].map((item, idx) => (
                  <div key={idx} className="bg-industrial-900/40 border border-industrial-700 rounded-lg p-4">
                    <h4 className="font-semibold text-white mb-2">{item.paso}</h4>
                    <p className="text-industrial-300 text-sm">{item.accion}</p>
                  </div>
                ))}
              </div>

              <div className="bg-teseo-500/10 border border-teseo-500/30 rounded-lg p-5 mt-6">
                <h4 className="font-semibold text-teseo-400 mb-2">💡 Herramienta recomendada:</h4>
                <p className="text-industrial-300 text-sm">
                  Usa <strong className="text-white">Google Earth Pro</strong> (gratis) para ver evolución de la zona en los últimos 10-20 años con imágenes satelitales históricas.
                </p>
              </div>
            </div>
          </div>

          {/* CTA al Simulador */}
          <div className="card-glass-strong border-2 border-teseo-500/50 rounded-xl p-8 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-teseo-500/20 rounded-full mb-4">
              <Calculator className="w-8 h-8 text-teseo-400" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-3">
              Simula tu inversión en cualquier ciudad
            </h2>
            <p className="text-industrial-300 mb-6 max-w-2xl mx-auto">
              Calcula cuánto pagarías de mensualidad, enganche, DTI y ROI proyectado para un terreno en la ciudad que elijas. <strong className="text-white">100% gratis</strong>.
            </p>
            <button
              onClick={() => onNavigate?.('simulador')}
              className="px-8 py-3 bg-gradient-to-r from-teseo-500 to-teseo-600 text-white font-semibold rounded-lg hover:from-teseo-600 hover:to-teseo-700 transition-all duration-200 shadow-lg hover:shadow-teseo-500/50"
            >
              Ir al Simulador Financiero →
            </button>
            <p className="text-industrial-400 text-xs mt-4">
              Compara ciudades y toma decisiones basadas en datos
            </p>
          </div>

          {/* Enlaces Relacionados */}
          <div className="mt-12 pt-8 border-t border-industrial-700">
            <h3 className="text-lg font-semibold text-white mb-4">📚 Guías relacionadas:</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { titulo: 'Cómo Calcular TIR', view: 'guia-tir' },
                { titulo: 'Cómo Calcular VAN', view: 'guia-van' },
                { titulo: 'Qué es el DTI', view: 'guia-dti' },
                { titulo: 'Enganche Terreno', view: 'guia-enganche-terreno' },
                { titulo: 'Crédito FOVISSSTE', view: 'guia-fovissste-terreno' }
              ].map((guia, idx) => (
                <button
                  key={idx}
                  onClick={() => onNavigate?.(guia.view)}
                  className="text-left px-4 py-3 bg-industrial-900/40 border border-industrial-700 rounded-lg hover:border-teseo-500/50 hover:bg-industrial-900/60 transition-all duration-200 group"
                >
                  <span className="text-teseo-400 group-hover:text-teseo-300">→</span>
                  <span className="text-industrial-300 group-hover:text-white ml-2">{guia.titulo}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
