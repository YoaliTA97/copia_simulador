import { useEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import { ArrowLeft, Calculator, DollarSign, Percent, AlertCircle, CheckCircle, FileText, Target, TrendingUp } from 'lucide-react'

export default function GuiaEnganche({ onNavigate }) {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <Helmet>
        <title>Enganche para Comprar Terreno: Cuánto Pagar y Cómo Calcularlo en México 2025</title>
        <meta name="description" content="Guía completa sobre el enganche para comprar terreno en México. Aprende cuánto debes dar (10%, 20%, 30%), ventajas y desventajas, cómo conseguirlo y tips para ahorrar. Incluye calculadora gratis." />
        <meta name="keywords" content="enganche terreno México, cuánto dar de enganche terreno, enganche INFONAVIT, enganche 10%, calculadora enganche, cómo ahorrar enganche, enganche hipotecario terreno" />
        <link rel="canonical" href="https://datalpine.mx/guia-enganche-terreno" />

        {/* Open Graph */}
        <meta property="og:title" content="Enganche para Comprar Terreno: Cuánto Pagar y Cómo Calcularlo" />
        <meta property="og:description" content="Descubre cuánto debes dar de enganche para comprar terreno en México, ventajas de dar más del mínimo y cómo ahorrar para tu enganche. Calculadora gratis incluida." />
        <meta property="og:type" content="article" />
        <meta property="og:url" content="https://datalpine.mx/guia-enganche-terreno" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Enganche Terreno México: Cuánto Pagar [Guía 2025]" />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-br from-industrial-900 via-industrial-800 to-industrial-900 industrial-grid py-12">
        <div className="max-w-4xl mx-auto px-4">
          {/* Breadcrumb */}
          <button
            onClick={() => onNavigate('simulador')}
            className="flex items-center text-industrial-400 hover:text-teseo-400 mb-6 transition-colors"
          >
            <ArrowLeft size={20} className="mr-2" />
            Volver al Simulador
          </button>

          {/* Header */}
          <header className="mb-12">
            <div className="flex items-center mb-4">
              <div className="w-16 h-16 bg-success-500/20 rounded-xl flex items-center justify-center mr-4">
                <DollarSign className="text-success-400" size={32} />
              </div>
              <div>
                <span className="text-teseo-400 text-sm font-semibold">GUÍA FINANCIERA</span>
                <h1 className="text-4xl md:text-5xl font-bold text-white mt-1">
                  Enganche para Comprar Terreno: Cuánto Pagar
                </h1>
              </div>
            </div>
            <p className="text-xl text-industrial-300 leading-relaxed">
              Guía completa sobre el enganche para comprar terreno en México. Descubre cuánto debes dar (10%, 20%, 30%),
              ventajas de cada opción, cómo conseguir el dinero y estrategias para ahorrar más rápido.
            </p>
            <div className="flex flex-wrap gap-4 mt-6 text-sm text-industrial-400">
              <span>📅 Actualizado: Octubre 2025</span>
              <span>⏱️ Lectura: 8 min</span>
              <span>📊 Nivel: Básico</span>
            </div>
          </header>

          {/* Tabla de Contenidos */}
          <nav className="card-glass-strong p-6 mb-8 border border-industrial-700">
            <h2 className="text-lg font-bold text-white mb-4 flex items-center">
              <FileText className="mr-2 text-teseo-400" size={20} />
              Contenido de esta guía
            </h2>
            <ol className="space-y-2 text-industrial-300">
              <li><a href="#que-es" className="hover:text-teseo-400 transition-colors">1. ¿Qué es el enganche de un terreno?</a></li>
              <li><a href="#cuanto-dar" className="hover:text-teseo-400 transition-colors">2. ¿Cuánto debes dar de enganche? (10%, 20%, 30%)</a></li>
              <li><a href="#por-institucion" className="hover:text-teseo-400 transition-colors">3. Enganche mínimo por institución en México</a></li>
              <li><a href="#ventajas-desventajas" className="hover:text-teseo-400 transition-colors">4. Ventajas y desventajas de dar más enganche</a></li>
              <li><a href="#como-calcular" className="hover:text-teseo-400 transition-colors">5. Cómo calcular tu enganche (fórmula + ejemplos)</a></li>
              <li><a href="#como-conseguir" className="hover:text-teseo-400 transition-colors">6. Cómo conseguir el dinero del enganche</a></li>
              <li><a href="#como-ahorrar" className="hover:text-teseo-400 transition-colors">7. Estrategias para ahorrar tu enganche más rápido</a></li>
              <li><a href="#errores-comunes" className="hover:text-teseo-400 transition-colors">8. Errores comunes al planear tu enganche</a></li>
              <li><a href="#calculadora" className="hover:text-teseo-400 transition-colors">9. Calculadora de enganche gratis</a></li>
            </ol>
          </nav>

          {/* Sección 1: ¿Qué es? */}
          <section id="que-es" className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
              <span className="text-teseo-400 mr-3">1.</span>
              ¿Qué es el enganche de un terreno?
            </h2>

            <div className="card-glass p-6 mb-6">
              <p className="text-industrial-200 text-lg leading-relaxed mb-4">
                El <strong className="text-white">enganche</strong> (o <strong className="text-teseo-400">anticipo</strong>)
                es el dinero que pagas de contado al momento de comprar un terreno, antes de que el banco te preste el resto.
              </p>
              <p className="text-industrial-300 leading-relaxed">
                Es tu <strong>aportación inicial</strong> a la compra, y generalmente se expresa como un porcentaje
                del precio total del terreno (10%, 20%, 30%, etc.).
              </p>
            </div>

            <div className="bg-teseo-500/10 border border-teseo-500/30 rounded-lg p-6 mb-6">
              <h3 className="text-xl font-bold text-teseo-300 mb-3 flex items-center">
                <Calculator className="mr-2" size={20} />
                Ejemplo simple
              </h3>
              <div className="bg-industrial-950 p-4 rounded border border-industrial-700">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-industrial-300">
                    <span>Precio del terreno:</span>
                    <span className="text-white font-semibold">$800,000</span>
                  </div>
                  <div className="flex justify-between text-industrial-300">
                    <span>Enganche (20%):</span>
                    <span className="text-success-400 font-semibold">$160,000</span>
                  </div>
                  <div className="flex justify-between text-industrial-300">
                    <span>Préstamo bancario (80%):</span>
                    <span className="text-warning-400 font-semibold">$640,000</span>
                  </div>
                  <div className="border-t border-industrial-700 pt-2 mt-2">
                    <p className="text-teseo-300 text-xs">
                      💡 Tú pones $160K de tu bolsillo, el banco te presta $640K.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="card-glass-strong p-6 border border-industrial-700">
                <h4 className="font-bold text-white mb-3 flex items-center">
                  <CheckCircle className="mr-2 text-success-400" size={18} />
                  ¿De dónde sale el enganche?
                </h4>
                <ul className="space-y-2 text-sm text-industrial-300">
                  <li>✅ Ahorros personales (lo más común)</li>
                  <li>✅ Venta de otro inmueble</li>
                  <li>✅ Subcuenta de vivienda (INFONAVIT/FOVISSSTE)</li>
                  <li>✅ Apoyo familiar (donación o préstamo)</li>
                  <li>✅ Liquidación, finiquito, aguinaldo</li>
                </ul>
              </div>
              <div className="card-glass-strong p-6 border border-industrial-700">
                <h4 className="font-bold text-white mb-3 flex items-center">
                  <AlertCircle className="mr-2 text-warning-400" size={18} />
                  ¿Qué NO cuenta como enganche?
                </h4>
                <ul className="space-y-2 text-sm text-industrial-300">
                  <li>❌ Préstamo personal (el banco lo detecta)</li>
                  <li>❌ Saldo de tarjeta de crédito</li>
                  <li>❌ Dinero que no puedas comprobar</li>
                  <li>❌ Ahorros de menos de 3 meses</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Sección 2: Cuánto dar */}
          <section id="cuanto-dar" className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
              <span className="text-teseo-400 mr-3">2.</span>
              ¿Cuánto debes dar de enganche? (10%, 20%, 30%)
            </h2>

            <div className="card-glass p-6 mb-6">
              <p className="text-industrial-200 leading-relaxed mb-4">
                No hay una respuesta única. Depende de <strong className="text-white">tu situación financiera</strong> y
                el tipo de crédito. Aquí está el análisis de cada opción:
              </p>
            </div>

            <div className="space-y-4">
              <div className="card-glass-strong p-6 border-l-4 border-danger-500">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-bold text-white">Enganche 10%</h3>
                  <span className="bg-danger-500/20 text-danger-400 px-3 py-1 rounded-full text-sm font-bold">Mínimo</span>
                </div>
                <p className="text-sm text-industrial-300 mb-4">
                  El enganche más bajo disponible. Solo ofrecido por algunos bancos con condiciones especiales.
                </p>
                <div className="grid md:grid-cols-2 gap-4 text-xs">
                  <div>
                    <strong className="text-success-400">✅ Ventajas:</strong>
                    <ul className="mt-2 space-y-1 text-industrial-300">
                      <li>• Entras más rápido a tu terreno</li>
                      <li>• Menos tiempo ahorrando</li>
                      <li>• Conservas liquidez</li>
                    </ul>
                  </div>
                  <div>
                    <strong className="text-danger-400">❌ Desventajas:</strong>
                    <ul className="mt-2 space-y-1 text-industrial-300">
                      <li>• Mensualidad MUY alta</li>
                      <li>• Intereses totales altísimos</li>
                      <li>• Requiere excelente score crediticio</li>
                      <li>• Seguro de hipoteca obligatorio (+$1,500/mes)</li>
                    </ul>
                  </div>
                </div>
                <div className="bg-danger-500/10 border border-danger-500/30 rounded p-3 mt-4">
                  <p className="text-xs text-danger-300">
                    <strong>⚠️ No recomendado:</strong> Solo si tienes ingresos muy altos y necesitas entrar YA.
                  </p>
                </div>
              </div>

              <div className="card-glass-strong p-6 border-l-4 border-success-500">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-bold text-white">Enganche 20%</h3>
                  <span className="bg-success-500/20 text-success-400 px-3 py-1 rounded-full text-sm font-bold">Recomendado</span>
                </div>
                <p className="text-sm text-industrial-300 mb-4">
                  El estándar de la industria. Balance óptimo entre ahorro inicial y mensualidad manejable.
                </p>
                <div className="grid md:grid-cols-2 gap-4 text-xs">
                  <div>
                    <strong className="text-success-400">✅ Ventajas:</strong>
                    <ul className="mt-2 space-y-1 text-industrial-300">
                      <li>• Mensualidad razonable</li>
                      <li>• Tasas de interés competitivas</li>
                      <li>• SIN seguro hipotecario</li>
                      <li>• Aprobación más fácil</li>
                    </ul>
                  </div>
                  <div>
                    <strong className="text-warning-400">⚠️ Consideraciones:</strong>
                    <ul className="mt-2 space-y-1 text-industrial-300">
                      <li>• Necesitas tiempo para ahorrar</li>
                      <li>• Aún pagas interés considerable</li>
                      <li>• DTI debe ser &lt;40%</li>
                    </ul>
                  </div>
                </div>
                <div className="bg-success-500/10 border border-success-500/30 rounded p-3 mt-4">
                  <p className="text-xs text-success-300">
                    <strong>✅ Mejor opción para la mayoría:</strong> Equilibrio entre accesibilidad y costos.
                  </p>
                </div>
              </div>

              <div className="card-glass-strong p-6 border-l-4 border-primary-500">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-bold text-white">Enganche 30%+</h3>
                  <span className="bg-primary-500/20 text-primary-400 px-3 py-1 rounded-full text-sm font-bold">Óptimo</span>
                </div>
                <p className="text-sm text-industrial-300 mb-4">
                  Para quienes tienen liquidez y quieren minimizar costos financieros a largo plazo.
                </p>
                <div className="grid md:grid-cols-2 gap-4 text-xs">
                  <div>
                    <strong className="text-success-400">✅ Ventajas:</strong>
                    <ul className="mt-2 space-y-1 text-industrial-300">
                      <li>• Mensualidad muy baja</li>
                      <li>• Intereses totales MUCHO menores</li>
                      <li>• Mejores tasas de interés</li>
                      <li>• Mayor equity desde el día 1</li>
                      <li>• DTI muy saludable</li>
                    </ul>
                  </div>
                  <div>
                    <strong className="text-warning-400">⚠️ Consideraciones:</strong>
                    <ul className="mt-2 space-y-1 text-industrial-300">
                      <li>• Requiere mucho capital inicial</li>
                      <li>• Pierdes liquidez</li>
                      <li>• Costo de oportunidad (inversiones)</li>
                    </ul>
                  </div>
                </div>
                <div className="bg-primary-500/10 border border-primary-500/30 rounded p-3 mt-4">
                  <p className="text-xs text-primary-300">
                    <strong>💡 Ideal si:</strong> Tienes el capital y buscas ahorro máximo en intereses (20-30% menos).
                  </p>
                </div>
              </div>
            </div>

            <div className="card-glass p-6 mt-6">
              <h3 className="text-lg font-bold text-white mb-4">Comparación: Terreno de $800,000</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-industrial-700">
                      <th className="text-left py-3 text-industrial-400 font-semibold">Enganche</th>
                      <th className="text-right py-3 text-industrial-400 font-semibold">Pones</th>
                      <th className="text-right py-3 text-industrial-400 font-semibold">Préstamo</th>
                      <th className="text-right py-3 text-industrial-400 font-semibold">Mensualidad*</th>
                      <th className="text-right py-3 text-industrial-400 font-semibold">Total Intereses</th>
                    </tr>
                  </thead>
                  <tbody className="text-industrial-200">
                    <tr className="border-b border-industrial-800">
                      <td className="py-3 font-semibold">10%</td>
                      <td className="py-3 text-right text-success-400">$80,000</td>
                      <td className="py-3 text-right">$720,000</td>
                      <td className="py-3 text-right text-danger-400 font-bold">$8,270</td>
                      <td className="py-3 text-right text-danger-400">$768,800</td>
                    </tr>
                    <tr className="border-b border-industrial-800 bg-success-500/5">
                      <td className="py-3 font-semibold">20% ⭐</td>
                      <td className="py-3 text-right text-success-400">$160,000</td>
                      <td className="py-3 text-right">$640,000</td>
                      <td className="py-3 text-right font-bold">$7,351</td>
                      <td className="py-3 text-right">$683,180</td>
                    </tr>
                    <tr className="border-b border-industrial-800">
                      <td className="py-3 font-semibold">30%</td>
                      <td className="py-3 text-right text-success-400">$240,000</td>
                      <td className="py-3 text-right">$560,000</td>
                      <td className="py-3 text-right text-success-400 font-bold">$6,432</td>
                      <td className="py-3 text-right text-success-400">$597,760</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-industrial-500 mt-4">
                * Plazo: 15 años, Tasa: 11.5% anual (promedio México 2025)
              </p>
              <div className="bg-teseo-500/10 border border-teseo-500/30 rounded p-3 mt-4">
                <p className="text-xs text-teseo-300">
                  <strong>📊 Análisis:</strong> Dar 30% vs 10% de enganche te ahorra <strong>$171,040 en intereses</strong> y
                  reduce tu mensualidad en <strong>$1,838</strong>. Pero requieres $160K más de capital inicial.
                </p>
              </div>
            </div>
          </section>

          {/* Sección 3: Por institución */}
          <section id="por-institucion" className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
              <span className="text-teseo-400 mr-3">3.</span>
              Enganche mínimo por institución en México
            </h2>

            <div className="card-glass p-6">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-industrial-700">
                      <th className="text-left py-3 text-industrial-400 font-semibold">Institución</th>
                      <th className="text-center py-3 text-industrial-400 font-semibold">Enganche Mínimo</th>
                      <th className="text-left py-3 text-industrial-400 font-semibold">Notas</th>
                    </tr>
                  </thead>
                  <tbody className="text-industrial-200">
                    <tr className="border-b border-industrial-800">
                      <td className="py-3 font-semibold">INFONAVIT</td>
                      <td className="py-3 text-center">
                        <span className="bg-success-500/20 text-success-400 px-3 py-1 rounded-full font-bold">10-20%</span>
                      </td>
                      <td className="py-3 text-xs">Usa tu subcuenta de vivienda como parte del enganche</td>
                    </tr>
                    <tr className="border-b border-industrial-800">
                      <td className="py-3 font-semibold">FOVISSSTE</td>
                      <td className="py-3 text-center">
                        <span className="bg-success-500/20 text-success-400 px-3 py-1 rounded-full font-bold">10%</span>
                      </td>
                      <td className="py-3 text-xs">Subcuenta + ahorros pueden cubrir enganche</td>
                    </tr>
                    <tr className="border-b border-industrial-800">
                      <td className="py-3 font-semibold">BBVA / Santander</td>
                      <td className="py-3 text-center">
                        <span className="bg-warning-500/20 text-warning-400 px-3 py-1 rounded-full font-bold">20%</span>
                      </td>
                      <td className="py-3 text-xs">Estándar para crédito tradicional</td>
                    </tr>
                    <tr className="border-b border-industrial-800">
                      <td className="py-3 font-semibold">HSBC / Scotiabank</td>
                      <td className="py-3 text-center">
                        <span className="bg-warning-500/20 text-warning-400 px-3 py-1 rounded-full font-bold">20-25%</span>
                      </td>
                      <td className="py-3 text-xs">Más conservadores, mejor score crediticio requerido</td>
                    </tr>
                    <tr className="border-b border-industrial-800">
                      <td className="py-3 font-semibold">Banorte</td>
                      <td className="py-3 text-center">
                        <span className="bg-warning-500/20 text-warning-400 px-3 py-1 rounded-full font-bold">15-20%</span>
                      </td>
                      <td className="py-3 text-xs">Opciones flexibles según perfil</td>
                    </tr>
                    <tr>
                      <td className="py-3 font-semibold">Desarrollador directo</td>
                      <td className="py-3 text-center">
                        <span className="bg-primary-500/20 text-primary-400 px-3 py-1 rounded-full font-bold">5-10%</span>
                      </td>
                      <td className="py-3 text-xs">Planes de pago propios, pero con interés MUY alto (18-25%)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="bg-warning-500/10 border border-warning-500/30 rounded-lg p-6 mt-6">
              <h4 className="font-bold text-warning-300 mb-2">⚠️ Importante: Gastos adicionales al enganche</h4>
              <p className="text-warning-100 text-sm leading-relaxed mb-3">
                Además del enganche, debes considerar <strong>gastos de cierre</strong> que suman 5-8% del precio:
              </p>
              <ul className="text-warning-100 text-sm space-y-1">
                <li>• Avalúo: $5,000 - $8,000</li>
                <li>• Notaría (escrituras): 3-4% del precio ($24K-$32K en terreno de $800K)</li>
                <li>• Registro público: $3,000 - $5,000</li>
                <li>• Seguro de vida: primer pago (~$800)</li>
                <li>• Comisión por apertura: 0.5-1% ($4K-$8K)</li>
              </ul>
              <p className="text-warning-200 text-sm mt-3">
                <strong>Total extra:</strong> $40K-$55K en un terreno de $800K. Planea tener 25-28% del precio total disponible.
              </p>
            </div>
          </section>

          {/* Sección 4: Ventajas y desventajas */}
          <section id="ventajas-desventajas" className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
              <span className="text-teseo-400 mr-3">4.</span>
              Ventajas y desventajas de dar más enganche
            </h2>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="card-glass-strong p-6 border border-success-500/30">
                <h3 className="text-lg font-bold text-success-300 mb-4 flex items-center">
                  <CheckCircle className="mr-2" size={20} />
                  Ventajas de dar MÁS enganche (&gt;20%)
                </h3>
                <ul className="space-y-3 text-sm">
                  <li className="flex items-start gap-2">
                    <TrendingUp className="text-success-400 flex-shrink-0 mt-0.5" size={16} />
                    <div>
                      <strong className="text-white">Mensualidad más baja</strong>
                      <p className="text-industrial-300 text-xs">Financias menos, pagas menos cada mes</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <DollarSign className="text-success-400 flex-shrink-0 mt-0.5" size={16} />
                    <div>
                      <strong className="text-white">Ahorro enorme en intereses</strong>
                      <p className="text-industrial-300 text-xs">30% enganche vs 10% = ahorras $170K+ en 15 años</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <Percent className="text-success-400 flex-shrink-0 mt-0.5" size={16} />
                    <div>
                      <strong className="text-white">Mejor tasa de interés</strong>
                      <p className="text-industrial-300 text-xs">Bancos premian con -0.5% a -1% de tasa</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="text-success-400 flex-shrink-0 mt-0.5" size={16} />
                    <div>
                      <strong className="text-white">Sin seguro hipotecario</strong>
                      <p className="text-industrial-300 text-xs">Ahorras $1,200-$1,800/mes en seguros adicionales</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <Target className="text-success-400 flex-shrink-0 mt-0.5" size={16} />
                    <div>
                      <strong className="text-white">Mayor equity desde el inicio</strong>
                      <p className="text-industrial-300 text-xs">Más fácil refinanciar o vender en el futuro</p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="card-glass-strong p-6 border border-danger-500/30">
                <h3 className="text-lg font-bold text-danger-300 mb-4 flex items-center">
                  <AlertCircle className="mr-2" size={20} />
                  Desventajas de dar MÁS enganche
                </h3>
                <ul className="space-y-3 text-sm">
                  <li className="flex items-start gap-2">
                    <AlertCircle className="text-danger-400 flex-shrink-0 mt-0.5" size={16} />
                    <div>
                      <strong className="text-white">Pérdida de liquidez</strong>
                      <p className="text-industrial-300 text-xs">Ese dinero queda "atrapado" en el terreno</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <AlertCircle className="text-danger-400 flex-shrink-0 mt-0.5" size={16} />
                    <div>
                      <strong className="text-white">Costo de oportunidad</strong>
                      <p className="text-industrial-300 text-xs">Ese $240K en inversiones podría darte 12-15% anual</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <AlertCircle className="text-danger-400 flex-shrink-0 mt-0.5" size={16} />
                    <div>
                      <strong className="text-white">Tiempo de ahorro más largo</strong>
                      <p className="text-industrial-300 text-xs">Ahorrar $240K vs $160K puede tomar 2-3 años más</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <AlertCircle className="text-danger-400 flex-shrink-0 mt-0.5" size={16} />
                    <div>
                      <strong className="text-white">Sin fondo de emergencia</strong>
                      <p className="text-industrial-300 text-xs">Peligroso si no te quedan ahorros adicionales</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-teseo-500/10 border border-teseo-500/30 rounded-lg p-6 mt-6">
              <h4 className="font-bold text-teseo-300 mb-3">🎯 Regla de oro del enganche</h4>
              <p className="text-teseo-100 text-sm leading-relaxed">
                <strong className="text-white">NUNCA uses TODO tu dinero en el enganche.</strong> Después de pagar enganche + gastos de cierre,
                debes conservar un fondo de emergencia de <strong>6 meses de gastos</strong> (mínimo $60K-$100K).
                <br /><br />
                <strong className="text-teseo-300">Fórmula segura:</strong> Enganche + Gastos cierre + Fondo emergencia = Capital total disponible
              </p>
            </div>
          </section>

          {/* Sección 5: Cómo calcular */}
          <section id="como-calcular" className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
              <span className="text-teseo-400 mr-3">5.</span>
              Cómo calcular tu enganche (fórmula + ejemplos)
            </h2>

            <div className="card-glass-strong p-6 border border-teseo-500/30 mb-6">
              <h3 className="text-xl font-bold text-white mb-4">Fórmula simple</h3>
              <div className="bg-industrial-950 p-6 rounded-lg border border-industrial-700">
                <code className="text-teseo-300 text-lg block text-center">
                  Enganche = Precio del terreno × Porcentaje de enganche
                </code>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <div className="card-glass p-5">
                <h4 className="font-bold text-white mb-3 text-sm">Ejemplo 1: Terreno $500K</h4>
                <div className="bg-industrial-900/50 p-3 rounded text-xs space-y-1">
                  <div className="flex justify-between">
                    <span className="text-industrial-400">Precio:</span>
                    <span className="text-white">$500,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-industrial-400">Enganche 20%:</span>
                    <span className="text-success-400 font-bold">$100,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-industrial-400">Préstamo:</span>
                    <span className="text-warning-400">$400,000</span>
                  </div>
                </div>
              </div>

              <div className="card-glass p-5">
                <h4 className="font-bold text-white mb-3 text-sm">Ejemplo 2: Terreno $1.2M</h4>
                <div className="bg-industrial-900/50 p-3 rounded text-xs space-y-1">
                  <div className="flex justify-between">
                    <span className="text-industrial-400">Precio:</span>
                    <span className="text-white">$1,200,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-industrial-400">Enganche 25%:</span>
                    <span className="text-success-400 font-bold">$300,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-industrial-400">Préstamo:</span>
                    <span className="text-warning-400">$900,000</span>
                  </div>
                </div>
              </div>

              <div className="card-glass p-5">
                <h4 className="font-bold text-white mb-3 text-sm">Ejemplo 3: Terreno $350K</h4>
                <div className="bg-industrial-900/50 p-3 rounded text-xs space-y-1">
                  <div className="flex justify-between">
                    <span className="text-industrial-400">Precio:</span>
                    <span className="text-white">$350,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-industrial-400">Enganche 15%:</span>
                    <span className="text-success-400 font-bold">$52,500</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-industrial-400">Préstamo:</span>
                    <span className="text-warning-400">$297,500</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="card-glass p-6">
              <h3 className="text-lg font-bold text-white mb-4">Cálculo completo (con gastos de cierre)</h3>
              <p className="text-industrial-300 text-sm mb-4">
                Para saber el <strong>total de capital inicial</strong> que necesitas:
              </p>
              <div className="bg-industrial-900/50 p-4 rounded mb-4">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-industrial-300">
                    <span>Precio terreno:</span>
                    <span className="text-white">$800,000</span>
                  </div>
                  <div className="flex justify-between text-industrial-300">
                    <span>Enganche 20%:</span>
                    <span className="text-success-400">$160,000</span>
                  </div>
                  <div className="flex justify-between text-industrial-300">
                    <span>+ Gastos de cierre (6%):</span>
                    <span className="text-warning-400">$48,000</span>
                  </div>
                  <div className="flex justify-between text-industrial-300">
                    <span>+ Fondo de emergencia (mínimo):</span>
                    <span className="text-primary-400">$80,000</span>
                  </div>
                  <div className="flex justify-between border-t border-industrial-700 pt-2 mt-2">
                    <span className="font-bold text-white">Capital total necesario:</span>
                    <span className="font-bold text-teseo-400 text-lg">$288,000</span>
                  </div>
                </div>
              </div>
              <p className="text-xs text-industrial-500">
                💡 Necesitas ahorrar el 36% del precio del terreno para hacerlo de forma segura.
              </p>
            </div>
          </section>

          {/* Sección 6: Cómo conseguir */}
          <section id="como-conseguir" className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
              <span className="text-teseo-400 mr-3">6.</span>
              Cómo conseguir el dinero del enganche (7 fuentes)
            </h2>

            <div className="space-y-4">
              <div className="card-glass-strong p-5 border-l-4 border-success-500">
                <h4 className="font-bold text-white mb-2">1. Ahorros programados (método 50/30/20)</h4>
                <p className="text-sm text-industrial-300 mb-2">
                  Destina 20% de tu ingreso mensual solo para el enganche. Con ingresos de $30K, ahorras $6K/mes = $72K al año.
                </p>
                <div className="bg-industrial-900/50 p-3 rounded text-xs text-success-300">
                  <strong>Tiempo estimado:</strong> $160K en 27 meses (~2.2 años)
                </div>
              </div>

              <div className="card-glass-strong p-5 border-l-4 border-success-500">
                <h4 className="font-bold text-white mb-2">2. Subcuenta de vivienda (INFONAVIT/FOVISSSTE)</h4>
                <p className="text-sm text-industrial-300 mb-2">
                  Si trabajas formalmente, tu patrón aporta 5% de tu salario a subcuenta. En 5 años acumulas $60K-$100K.
                </p>
                <div className="bg-industrial-900/50 p-3 rounded text-xs text-success-300">
                  <strong>Disponibilidad:</strong> Solo si eres derechohabiente INFONAVIT o FOVISSSTE
                </div>
              </div>

              <div className="card-glass-strong p-5 border-l-4 border-warning-500">
                <h4 className="font-bold text-white mb-2">3. Venta de activos (auto, terreno heredado, acciones)</h4>
                <p className="text-sm text-industrial-300 mb-2">
                  Vender un auto que vale $180K te da el enganche completo para un terreno de $800K (20%).
                </p>
                <div className="bg-industrial-900/50 p-3 rounded text-xs text-warning-300">
                  <strong>Consideración:</strong> Asegúrate de que no necesites ese activo a corto plazo
                </div>
              </div>

              <div className="card-glass-strong p-5 border-l-4 border-warning-500">
                <h4 className="font-bold text-white mb-2">4. Apoyo familiar (donación o préstamo sin interés)</h4>
                <p className="text-sm text-industrial-300 mb-2">
                  Padres o familiares pueden donarte parte del enganche. El banco lo acepta si está documentado.
                </p>
                <div className="bg-industrial-900/50 p-3 rounded text-xs text-warning-300">
                  <strong>Requisito:</strong> Carta notariada de donación (no préstamo, porque suma a tu DTI)
                </div>
              </div>

              <div className="card-glass-strong p-5 border-l-4 border-teseo-500">
                <h4 className="font-bold text-white mb-2">5. Liquidación, finiquito o aguinaldo</h4>
                <p className="text-sm text-industrial-300 mb-2">
                  Cambio de trabajo con liquidación de $120K + aguinaldo $40K = $160K de enganche inmediato.
                </p>
                <div className="bg-industrial-900/50 p-3 rounded text-xs text-teseo-300">
                  <strong>Timing:</strong> Planea tu compra 3-6 meses después para que el dinero esté "maduro"
                </div>
              </div>

              <div className="card-glass-strong p-5 border-l-4 border-teseo-500">
                <h4 className="font-bold text-white mb-2">6. Venta de vivienda anterior (upgrade)</h4>
                <p className="text-sm text-industrial-300 mb-2">
                  Si ya tienes casa/depa, véndelo y usa el equity como enganche del nuevo terreno.
                </p>
                <div className="bg-industrial-900/50 p-3 rounded text-xs text-teseo-300">
                  <strong>Ventaja:</strong> Equity acumulado puede ser 30-50% del valor actual
                </div>
              </div>

              <div className="card-glass-strong p-5 border-l-4 border-danger-500">
                <h4 className="font-bold text-white mb-2">7. Co-inversionista (socio en la compra)</h4>
                <p className="text-sm text-industrial-300 mb-2">
                  Dividir el enganche con un socio: $160K/2 = $80K cada uno. Ambos son dueños (propiedad compartida).
                </p>
                <div className="bg-industrial-900/50 p-3 rounded text-xs text-danger-300">
                  <strong>⚠️ Riesgo:</strong> Requiere contrato LEGAL muy claro. Consulta abogado inmobiliario.
                </div>
              </div>
            </div>
          </section>

          {/* Sección 7: Cómo ahorrar */}
          <section id="como-ahorrar" className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
              <span className="text-teseo-400 mr-3">7.</span>
              Estrategias para ahorrar tu enganche más rápido (6 tips)
            </h2>

            <div className="space-y-4">
              <div className="card-glass-strong p-5 border-l-4 border-success-500">
                <h4 className="font-bold text-white mb-2">1. Cuenta separada "intocable" para el enganche</h4>
                <p className="text-sm text-industrial-300">
                  Abre una cuenta de ahorro SOLO para el enganche. Transfieres automáticamente $6K-$8K/mes el día que te pagan.
                  Mentalidad: "Ese dinero NO existe para gastos".
                </p>
              </div>

              <div className="card-glass-strong p-5 border-l-4 border-success-500">
                <h4 className="font-bold text-white mb-2">2. Automatiza el ahorro (descuento nómina)</h4>
                <p className="text-sm text-industrial-300">
                  Si tu empresa lo permite, pide que depositen 20% de tu sueldo a tu cuenta de enganche directo.
                  Lo que no ves, no lo gastas.
                </p>
              </div>

              <div className="card-glass-strong p-5 border-l-4 border-warning-500">
                <h4 className="font-bold text-white mb-2">3. Invierte el ahorro en CETES/Pagares (5-10% anual)</h4>
                <p className="text-sm text-industrial-300">
                  No dejes los $100K en cuenta corriente (0% interés). Invierte en CETES a 28 días (10% anual) =
                  ganas $10K extra al año solo en intereses.
                </p>
              </div>

              <div className="card-glass-strong p-5 border-l-4 border-warning-500">
                <h4 className="font-bold text-white mb-2">4. Challenge de ahorro (reto 52 semanas)</h4>
                <p className="text-sm text-industrial-300">
                  Semana 1: Ahorra $100, Semana 2: $200... Semana 52: $5,200. Al final del año: $137,800 ahorrados.
                </p>
              </div>

              <div className="card-glass-strong p-5 border-l-4 border-teseo-500">
                <h4 className="font-bold text-white mb-2">5. Ingreso extra dedicado 100% al enganche</h4>
                <p className="text-sm text-industrial-300">
                  Freelance, Uber weekends, venta online. Todo el dinero "extra" va directo al enganche.
                  $4K/mes extra = $48K al año adicional.
                </p>
              </div>

              <div className="card-glass-strong p-5 border-l-4 border-teseo-500">
                <h4 className="font-bold text-white mb-2">6. Corte de gastos "temporales" (2 años)</h4>
                <p className="text-sm text-industrial-300">
                  Cancela Netflix/Spotify ($500/mes), come en casa (ahorra $2K/mes), no vacaciones grandes.
                  Solo por 2 años = ahorras $60K adicionales.
                </p>
              </div>
            </div>
          </section>

          {/* Sección 8: Errores comunes */}
          <section id="errores-comunes" className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
              <span className="text-teseo-400 mr-3">8.</span>
              Errores comunes al planear tu enganche
            </h2>

            <div className="space-y-4">
              <div className="card-glass-strong p-5 border-l-4 border-danger-500">
                <h4 className="font-bold text-white mb-2 flex items-center">
                  <AlertCircle className="mr-2 text-danger-400" size={18} />
                  Error #1: Usar TODO tu ahorro en el enganche
                </h4>
                <p className="text-sm text-industrial-300 mb-2">
                  ❌ <strong>Mal:</strong> Tienes $180K ahorrados, usas $160K en enganche. Te quedan $20K.
                </p>
                <p className="text-sm text-success-300">
                  ✅ <strong>Bien:</strong> Conserva mínimo 6 meses de gastos ($80K-$100K) DESPUÉS del enganche.
                </p>
              </div>

              <div className="card-glass-strong p-5 border-l-4 border-danger-500">
                <h4 className="font-bold text-white mb-2 flex items-center">
                  <AlertCircle className="mr-2 text-danger-400" size={18} />
                  Error #2: Olvidar los gastos de cierre
                </h4>
                <p className="text-sm text-industrial-300 mb-2">
                  ❌ <strong>Mal:</strong> "Tengo $160K, listo para el enganche de 20%"
                </p>
                <p className="text-sm text-success-300">
                  ✅ <strong>Bien:</strong> Necesitas enganche ($160K) + gastos cierre ($48K) = $208K mínimo.
                </p>
              </div>

              <div className="card-glass-strong p-5 border-l-4 border-warning-500">
                <h4 className="font-bold text-white mb-2 flex items-center">
                  <AlertCircle className="mr-2 text-warning-400" size={18} />
                  Error #3: Pedir prestado el enganche (tarjetas, préstamo personal)
                </h4>
                <p className="text-sm text-industrial-300 mb-2">
                  ⚠️ <strong>Problema:</strong> Los bancos lo detectan y RECHAZAN tu crédito
                </p>
                <p className="text-sm text-teseo-300">
                  💡 <strong>Alternativa:</strong> Pide donación documentada de familiar o espera más tiempo ahorrando.
                </p>
              </div>
            </div>
          </section>

          {/* Sección 9: CTA Calculadora */}
          <section id="calculadora" className="mb-12">
            <div className="card-glass-strong p-8 border-2 border-teseo-500/50 text-center">
              <div className="w-20 h-20 bg-teseo-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calculator className="text-teseo-400" size={36} />
              </div>
              <h2 className="text-3xl font-bold text-white mb-4">
                Calcula tu Enganche Ideal en 30 Segundos
              </h2>
              <p className="text-lg text-industrial-300 mb-6 max-w-2xl mx-auto">
                Nuestro simulador financiero calcula automáticamente tu enganche óptimo según precio del terreno,
                tu capacidad de pago y objetivos. Incluye análisis TIR, VAN, DTI y tabla de amortización completa.
              </p>
              <div className="flex flex-wrap justify-center gap-4 mb-6">
                <div className="flex items-center text-sm text-industrial-300">
                  <CheckCircle className="text-success-400 mr-2" size={16} />
                  Calcula enganche óptimo
                </div>
                <div className="flex items-center text-sm text-industrial-300">
                  <CheckCircle className="text-success-400 mr-2" size={16} />
                  Compara escenarios
                </div>
                <div className="flex items-center text-sm text-industrial-300">
                  <CheckCircle className="text-success-400 mr-2" size={16} />
                  Plan de ahorro personalizado
                </div>
                <div className="flex items-center text-sm text-industrial-300">
                  <CheckCircle className="text-success-400 mr-2" size={16} />
                  Exporta a PDF/Excel
                </div>
              </div>
              <button
                onClick={() => onNavigate('simulador')}
                className="btn-primary text-lg px-8 py-4 rounded-xl"
              >
                Calcular mi Enganche Gratis →
              </button>
              <p className="text-xs text-industrial-500 mt-4">
                ✓ Sin registro ✓ 100% gratis ✓ Resultados instantáneos
              </p>
            </div>
          </section>

          {/* Footer de artículo */}
          <footer className="card-glass p-6 border-t-2 border-teseo-500/30">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-sm text-industrial-400 mb-1">📚 Más guías financieras:</p>
                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={() => onNavigate('guia-tir')}
                    className="text-sm text-teseo-400 hover:text-teseo-300 transition-colors"
                  >
                    Cómo Calcular TIR →
                  </button>
                  <button
                    onClick={() => onNavigate('guia-van')}
                    className="text-sm text-teseo-400 hover:text-teseo-300 transition-colors"
                  >
                    Cómo Calcular VAN →
                  </button>
                  <button
                    onClick={() => onNavigate('guia-dti')}
                    className="text-sm text-teseo-400 hover:text-teseo-300 transition-colors"
                  >
                    Qué es el DTI →
                  </button>
                  <button
                    onClick={() => onNavigate('guia-tabla-amortizacion')}
                    className="text-sm text-teseo-400 hover:text-teseo-300 transition-colors"
                  >
                    Tabla de Amortización →
                  </button>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-industrial-500">Última actualización: Octubre 2025</p>
                <p className="text-xs text-industrial-500">Datalpine by Teseo Data Lab</p>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </>
  )
}
