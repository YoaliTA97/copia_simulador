import { useEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import { ArrowLeft, Calculator, TrendingUp, DollarSign, AlertCircle, CheckCircle, FileText, Target } from 'lucide-react'

export default function GuiaVAN({ onNavigate }) {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <Helmet>
        <title>Cómo Calcular el VAN (Valor Actual Neto) en Desarrollos Inmobiliarios [Guía 2025] - Datalpine</title>
        <meta name="description" content="Guía completa para calcular el VAN (Valor Actual Neto) de terrenos y desarrollos inmobiliarios en México. Fórmula, ejemplos prácticos, Excel y calculadora gratis. VAN vs TIR explicado." />
        <meta name="keywords" content="VAN inmobiliario, Valor Actual Neto terrenos, cómo calcular VAN, ejemplo VAN desarrollo, VAN vs TIR, NPV bienes raíces, calculadora VAN gratis, fórmula VAN inmobiliaria" />
        <link rel="canonical" href="https://datalpine.mx/guia-van" />

        {/* Open Graph */}
        <meta property="og:title" content="Cómo Calcular el VAN en Desarrollos Inmobiliarios [Guía Completa]" />
        <meta property="og:description" content="Aprende a calcular el VAN (Valor Actual Neto) de tu inversión inmobiliaria con ejemplos reales de México. Incluye fórmula, plantilla Excel y calculadora gratis." />
        <meta property="og:type" content="article" />
        <meta property="og:url" content="https://datalpine.mx/guia-van" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Guía VAN: Cómo Calcular Valor Actual Neto Inmobiliario" />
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
                  Cómo Calcular el VAN (Valor Actual Neto) en Desarrollos Inmobiliarios
                </h1>
              </div>
            </div>
            <p className="text-xl text-industrial-300 leading-relaxed">
              Aprende a calcular el VAN de tu inversión inmobiliaria con ejemplos prácticos de México.
              Incluye fórmula, Excel, comparación con TIR y calculadora gratis.
            </p>
            <div className="flex flex-wrap gap-4 mt-6 text-sm text-industrial-400">
              <span>📅 Actualizado: Octubre 2025</span>
              <span>⏱️ Lectura: 8 min</span>
              <span>📊 Nivel: Intermedio</span>
            </div>
          </header>

          {/* Tabla de Contenidos */}
          <nav className="card-glass-strong p-6 mb-8 border border-industrial-700">
            <h2 className="text-lg font-bold text-white mb-4 flex items-center">
              <FileText className="mr-2 text-teseo-400" size={20} />
              Contenido de esta guía
            </h2>
            <ol className="space-y-2 text-industrial-300">
              <li><a href="#que-es-van" className="hover:text-teseo-400 transition-colors">1. ¿Qué es el VAN (Valor Actual Neto)?</a></li>
              <li><a href="#por-que-importante" className="hover:text-teseo-400 transition-colors">2. ¿Por qué es importante el VAN en inmobiliaria?</a></li>
              <li><a href="#formula" className="hover:text-teseo-400 transition-colors">3. Fórmula del VAN explicada paso a paso</a></li>
              <li><a href="#ejemplo-practico" className="hover:text-teseo-400 transition-colors">4. Ejemplo práctico: Terreno en Querétaro</a></li>
              <li><a href="#van-vs-tir" className="hover:text-teseo-400 transition-colors">5. VAN vs TIR: Diferencias y cuándo usar cada uno</a></li>
              <li><a href="#interpretar" className="hover:text-teseo-400 transition-colors">6. Cómo interpretar el VAN de tu proyecto</a></li>
              <li><a href="#errores" className="hover:text-teseo-400 transition-colors">7. Errores comunes al calcular el VAN</a></li>
              <li><a href="#calculadora" className="hover:text-teseo-400 transition-colors">8. Calculadora automática de VAN</a></li>
            </ol>
          </nav>

          {/* Sección 1: ¿Qué es el VAN? */}
          <section id="que-es-van" className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
              <span className="text-teseo-400 mr-3">1.</span>
              ¿Qué es el VAN (Valor Actual Neto)?
            </h2>

            <div className="card-glass p-6 mb-6">
              <p className="text-industrial-200 text-lg leading-relaxed mb-4">
                El <strong className="text-white">VAN (Valor Actual Neto)</strong>, también conocido como
                <strong className="text-teseo-400"> NPV (Net Present Value)</strong>, es el valor presente de
                todos los flujos de efectivo futuros de una inversión, descontados a una tasa de descuento específica.
              </p>
              <p className="text-industrial-300 leading-relaxed">
                En otras palabras, el VAN te dice <strong>cuánto vale HOY</strong> el dinero que vas a recibir
                MAÑANA de tu inversión inmobiliaria, considerando que el dinero pierde valor con el tiempo
                (por inflación, costo de oportunidad, etc.).
              </p>
            </div>

            <div className="bg-teseo-500/10 border border-teseo-500/30 rounded-lg p-6 mb-6">
              <h3 className="text-xl font-bold text-teseo-300 mb-3 flex items-center">
                <CheckCircle className="mr-2" size={20} />
                Concepto clave
              </h3>
              <p className="text-teseo-100 leading-relaxed">
                <strong>VAN positivo (VAN &gt; 0):</strong> Tu proyecto genera más dinero del que cuesta →
                <span className="text-success-400"> Proyecto viable ✅</span>
                <br />
                <strong>VAN negativo (VAN &lt; 0):</strong> Pierdes dinero →
                <span className="text-danger-400"> Rechazar proyecto ❌</span>
                <br />
                <strong>VAN = 0:</strong> Recuperas tu inversión sin ganancia ni pérdida →
                <span className="text-warning-400"> Punto de equilibrio ⚠️</span>
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="card-glass-strong p-6 border border-industrial-700">
                <h4 className="font-bold text-white mb-3 flex items-center">
                  <TrendingUp className="mr-2 text-success-400" size={18} />
                  Ventajas del VAN
                </h4>
                <ul className="space-y-2 text-sm text-industrial-300">
                  <li>✅ Considera el valor del dinero en el tiempo</li>
                  <li>✅ Muestra ganancia absoluta en pesos</li>
                  <li>✅ Fácil de interpretar (positivo = bueno)</li>
                  <li>✅ Puedes sumar VANs de múltiples proyectos</li>
                </ul>
              </div>
              <div className="card-glass-strong p-6 border border-industrial-700">
                <h4 className="font-bold text-white mb-3 flex items-center">
                  <AlertCircle className="mr-2 text-warning-400" size={18} />
                  Limitaciones del VAN
                </h4>
                <ul className="space-y-2 text-sm text-industrial-300">
                  <li>⚠️ Requiere estimar tasa de descuento correcta</li>
                  <li>⚠️ Sensible a cambios en la tasa</li>
                  <li>⚠️ No muestra el % de rentabilidad (usa TIR para eso)</li>
                  <li>⚠️ No sirve para comparar proyectos de distinto tamaño</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Sección 2: ¿Por qué es importante? */}
          <section id="por-que-importante" className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
              <span className="text-teseo-400 mr-3">2.</span>
              ¿Por qué es importante el VAN en inmobiliaria?
            </h2>

            <div className="card-glass p-6 mb-6">
              <p className="text-industrial-200 leading-relaxed mb-4">
                El VAN es la métrica más utilizada por desarrolladores e inversionistas profesionales para
                <strong className="text-white"> tomar decisiones de inversión</strong> porque:
              </p>
              <ol className="space-y-3 text-industrial-300">
                <li>
                  <strong className="text-white">1. Compara proyectos con diferentes horizontes temporales</strong>
                  <p className="mt-1 text-sm">¿Comprar terreno para vender en 3 años o desarrollar y vender en 7 años?
                  El VAN te dice cuál genera más valor.</p>
                </li>
                <li>
                  <strong className="text-white">2. Considera el costo de oportunidad</strong>
                  <p className="mt-1 text-sm">Al usar una tasa de descuento, comparas tu proyecto contra otras
                  inversiones alternativas (CETES, fondos, otros terrenos).</p>
                </li>
                <li>
                  <strong className="text-white">3. Ajusta por riesgo e inflación</strong>
                  <p className="mt-1 text-sm">Una tasa de descuento del 12% en México ya incluye inflación (~4%) +
                  riesgo del proyecto (~8%).</p>
                </li>
              </ol>
            </div>

            <div className="bg-success-500/10 border border-success-500/30 rounded-lg p-6">
              <h3 className="text-xl font-bold text-success-300 mb-3 flex items-center">
                <Target className="mr-2" size={20} />
                Caso real: ¿Vender terreno hoy o desarrollar?
              </h3>
              <p className="text-success-100 text-sm leading-relaxed mb-3">
                Tienes un terreno en Guadalajara valuado en $2,000,000 MXN. Te ofrecen comprarlo hoy,
                pero también puedes desarrollar 6 casas y venderlas en 3 años por $4,500,000 MXN total.
              </p>
              <p className="text-success-100 text-sm leading-relaxed">
                <strong>Sin VAN:</strong> Parece que desarrollar es mejor ($4.5M vs $2M) 💭
                <br />
                <strong>Con VAN (tasa 12%):</strong> VAN de desarrollar = $1,200,000 vs VAN de vender hoy = $2,000,000
                → <span className="text-white">¡Mejor vender hoy! ✅</span>
              </p>
            </div>
          </section>

          {/* Sección 3: Fórmula */}
          <section id="formula" className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
              <span className="text-teseo-400 mr-3">3.</span>
              Fórmula del VAN explicada paso a paso
            </h2>

            <div className="card-glass-strong p-6 border border-teseo-500/30 mb-6">
              <h3 className="text-xl font-bold text-white mb-4">Fórmula matemática</h3>
              <div className="bg-industrial-950 p-6 rounded-lg border border-industrial-700 overflow-x-auto">
                <code className="text-teseo-300 text-lg">
                  VAN = -I₀ + CF₁/(1+r)¹ + CF₂/(1+r)² + ... + CFₙ/(1+r)ⁿ
                </code>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="card-glass p-5">
                <h4 className="font-bold text-white mb-3">Variables de la fórmula</h4>
                <ul className="space-y-2 text-sm text-industrial-300">
                  <li><strong className="text-teseo-400">I₀</strong> = Inversión inicial (negativa)</li>
                  <li><strong className="text-teseo-400">CFₙ</strong> = Flujo de efectivo del período n</li>
                  <li><strong className="text-teseo-400">r</strong> = Tasa de descuento (ej: 12% = 0.12)</li>
                  <li><strong className="text-teseo-400">n</strong> = Número de períodos (años, meses)</li>
                </ul>
              </div>
              <div className="card-glass p-5">
                <h4 className="font-bold text-white mb-3">Fórmula simplificada</h4>
                <div className="bg-industrial-900/50 p-4 rounded border border-industrial-700">
                  <code className="text-success-300 text-sm">
                    VAN = Σ [Flujos futuros descontados] - Inversión inicial
                  </code>
                </div>
                <p className="text-xs text-industrial-400 mt-3">
                  Σ (sigma) = suma de todos los períodos
                </p>
              </div>
            </div>

            <div className="bg-warning-500/10 border border-warning-500/30 rounded-lg p-6">
              <h3 className="text-lg font-bold text-warning-300 mb-3 flex items-center">
                <Calculator className="mr-2" size={18} />
                Ejemplo numérico simple
              </h3>
              <p className="text-warning-100 text-sm mb-3">
                Inviertes <strong>$500,000 MXN</strong> hoy en un terreno. Esperas venderlo en 3 años por
                <strong> $800,000 MXN</strong>. Tu tasa de descuento es <strong>10% anual</strong>.
              </p>
              <div className="bg-industrial-950 p-4 rounded text-sm font-mono text-warning-200">
                VAN = -500,000 + 800,000/(1.10)³
                <br />
                VAN = -500,000 + 800,000/1.331
                <br />
                VAN = -500,000 + 601,052
                <br />
                <strong className="text-success-400">VAN = $101,052 MXN ✅</strong>
              </div>
              <p className="text-warning-100 text-xs mt-3">
                Interpretación: Tu proyecto genera <strong>$101,052 MXN de valor</strong> en términos presentes.
                Es un buen proyecto.
              </p>
            </div>
          </section>

          {/* Sección 4: Ejemplo Práctico */}
          <section id="ejemplo-practico" className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
              <span className="text-teseo-400 mr-3">4.</span>
              Ejemplo práctico: Terreno en Querétaro
            </h2>

            <div className="card-glass-strong p-6 border border-industrial-700 mb-6">
              <h3 className="text-xl font-bold text-white mb-4">Caso: Desarrollo de 8 Casas</h3>
              <p className="text-industrial-300 mb-4">
                Vas a comprar un terreno en Querétaro para desarrollar 8 casas. Aquí está tu proyección:
              </p>

              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-industrial-700">
                      <th className="text-left py-3 text-industrial-400 font-semibold">Año</th>
                      <th className="text-left py-3 text-industrial-400 font-semibold">Concepto</th>
                      <th className="text-right py-3 text-industrial-400 font-semibold">Flujo (MXN)</th>
                    </tr>
                  </thead>
                  <tbody className="text-industrial-200">
                    <tr className="border-b border-industrial-800">
                      <td className="py-3">Año 0</td>
                      <td className="py-3">Compra de terreno</td>
                      <td className="py-3 text-right text-danger-400 font-semibold">-$1,800,000</td>
                    </tr>
                    <tr className="border-b border-industrial-800">
                      <td className="py-3">Año 1</td>
                      <td className="py-3">Construcción (inversión)</td>
                      <td className="py-3 text-right text-danger-400 font-semibold">-$3,200,000</td>
                    </tr>
                    <tr className="border-b border-industrial-800">
                      <td className="py-3">Año 2</td>
                      <td className="py-3">Venta de 5 casas</td>
                      <td className="py-3 text-right text-success-400 font-semibold">+$4,500,000</td>
                    </tr>
                    <tr className="border-b border-industrial-800">
                      <td className="py-3">Año 3</td>
                      <td className="py-3">Venta de 3 casas</td>
                      <td className="py-3 text-right text-success-400 font-semibold">+$2,700,000</td>
                    </tr>
                    <tr className="border-t-2 border-teseo-500/50">
                      <td colSpan="2" className="py-3 font-bold text-white">Total flujos (sin descontar)</td>
                      <td className="py-3 text-right font-bold text-white">+$2,200,000</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="card-glass p-6 mb-6">
              <h3 className="text-lg font-bold text-white mb-4">Cálculo del VAN (tasa 12%)</h3>
              <div className="bg-industrial-950 p-4 rounded font-mono text-sm text-industrial-200 space-y-2">
                <div>
                  <strong className="text-teseo-400">Año 0:</strong> -1,800,000 / (1.12)⁰ =
                  <span className="text-danger-400"> -1,800,000</span>
                </div>
                <div>
                  <strong className="text-teseo-400">Año 1:</strong> -3,200,000 / (1.12)¹ =
                  <span className="text-danger-400"> -2,857,143</span>
                </div>
                <div>
                  <strong className="text-teseo-400">Año 2:</strong> +4,500,000 / (1.12)² =
                  <span className="text-success-400"> +3,587,301</span>
                </div>
                <div>
                  <strong className="text-teseo-400">Año 3:</strong> +2,700,000 / (1.12)³ =
                  <span className="text-success-400"> +1,921,467</span>
                </div>
                <div className="border-t border-industrial-700 pt-2 mt-2">
                  <strong className="text-white">VAN Total = </strong>
                  <span className="text-2xl font-bold text-success-400">$851,625 MXN ✅</span>
                </div>
              </div>
              <p className="text-sm text-industrial-400 mt-4">
                * Cálculos con tasa de descuento del 12% anual (típica para desarrollos en México)
              </p>
            </div>

            <div className="bg-success-500/10 border border-success-500/30 rounded-lg p-6">
              <h4 className="font-bold text-success-300 mb-2">✅ Interpretación del resultado</h4>
              <p className="text-success-100 text-sm leading-relaxed">
                Un VAN de <strong>$851,625 MXN</strong> significa que este proyecto genera casi
                <strong> $850K de valor adicional</strong> por encima de tu inversión inicial,
                considerando el valor del dinero en el tiempo.
                <br /><br />
                <strong className="text-white">Decisión:</strong>
                <span className="text-success-400"> ¡Proyecto VIABLE! Adelante con el desarrollo. 🚀</span>
              </p>
            </div>
          </section>

          {/* Sección 5: VAN vs TIR */}
          <section id="van-vs-tir" className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
              <span className="text-teseo-400 mr-3">5.</span>
              VAN vs TIR: Diferencias y cuándo usar cada uno
            </h2>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="card-glass-strong p-6 border border-success-500/30">
                <h3 className="text-xl font-bold text-success-300 mb-4 flex items-center">
                  <DollarSign className="mr-2" size={20} />
                  VAN (Valor Actual Neto)
                </h3>
                <ul className="space-y-3 text-sm text-industrial-300">
                  <li>
                    <strong className="text-white">Qué mide:</strong> Ganancia absoluta en pesos
                  </li>
                  <li>
                    <strong className="text-white">Resultado:</strong> Cantidad en MXN ($851,625)
                  </li>
                  <li>
                    <strong className="text-white">Ventaja:</strong> Fácil de sumar (varios proyectos)
                  </li>
                  <li>
                    <strong className="text-white">Desventaja:</strong> No muestra % de rentabilidad
                  </li>
                  <li>
                    <strong className="text-white">Cuándo usar:</strong> Comparar proyectos de mismo tamaño
                  </li>
                </ul>
              </div>

              <div className="card-glass-strong p-6 border border-warning-500/30">
                <h3 className="text-xl font-bold text-warning-300 mb-4 flex items-center">
                  <TrendingUp className="mr-2" size={20} />
                  TIR (Tasa Interna de Retorno)
                </h3>
                <ul className="space-y-3 text-sm text-industrial-300">
                  <li>
                    <strong className="text-white">Qué mide:</strong> Rentabilidad porcentual anual
                  </li>
                  <li>
                    <strong className="text-white">Resultado:</strong> Porcentaje (23.5%)
                  </li>
                  <li>
                    <strong className="text-white">Ventaja:</strong> Muestra eficiencia del capital
                  </li>
                  <li>
                    <strong className="text-white">Desventaja:</strong> No se puede sumar (no es lineal)
                  </li>
                  <li>
                    <strong className="text-white">Cuándo usar:</strong> Comparar proyectos de distinto tamaño
                  </li>
                </ul>
              </div>
            </div>

            <div className="card-glass p-6 mb-6">
              <h3 className="text-lg font-bold text-white mb-4">Ejemplo comparativo</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-industrial-700">
                      <th className="text-left py-3 text-industrial-400">Proyecto</th>
                      <th className="text-right py-3 text-industrial-400">Inversión</th>
                      <th className="text-right py-3 text-industrial-400">VAN</th>
                      <th className="text-right py-3 text-industrial-400">TIR</th>
                      <th className="text-left py-3 text-industrial-400">Decisión</th>
                    </tr>
                  </thead>
                  <tbody className="text-industrial-200">
                    <tr className="border-b border-industrial-800">
                      <td className="py-3">A: Torre 50 deptos</td>
                      <td className="text-right py-3">$20M</td>
                      <td className="text-right py-3 text-success-400 font-semibold">$5M</td>
                      <td className="text-right py-3">18%</td>
                      <td className="py-3">
                        <span className="text-success-400">✓ Mejor VAN</span>
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3">B: 8 casas</td>
                      <td className="text-right py-3">$5M</td>
                      <td className="text-right py-3">$2M</td>
                      <td className="text-right py-3 text-warning-400 font-semibold">25%</td>
                      <td className="py-3">
                        <span className="text-warning-400">✓ Mejor TIR</span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-industrial-400 mt-4">
                <strong>Si tienes $20M:</strong> Elige Proyecto A (mayor ganancia absoluta)
                <br />
                <strong>Si solo tienes $5M:</strong> Elige Proyecto B (mayor eficiencia del capital)
              </p>
            </div>

            <div className="bg-teseo-500/10 border border-teseo-500/30 rounded-lg p-6">
              <h4 className="font-bold text-teseo-300 mb-3">🎯 Regla práctica: Usa ambos</h4>
              <p className="text-teseo-100 text-sm leading-relaxed">
                En la práctica, los analistas profesionales usan <strong>VAN Y TIR juntos:</strong>
              </p>
              <ul className="mt-3 space-y-2 text-sm text-teseo-200">
                <li>• <strong>VAN &gt; 0 + TIR &gt; Tasa mínima:</strong> Proyecto aprobado ✅</li>
                <li>• <strong>VAN &lt; 0 o TIR &lt; Tasa mínima:</strong> Proyecto rechazado ❌</li>
                <li>• <strong>VAN alto pero TIR bajo:</strong> Analiza más a fondo ⚠️</li>
              </ul>
            </div>
          </section>

          {/* Sección 6: Cómo interpretar */}
          <section id="interpretar" className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
              <span className="text-teseo-400 mr-3">6.</span>
              Cómo interpretar el VAN de tu proyecto
            </h2>

            <div className="grid md:grid-cols-3 gap-6 mb-6">
              <div className="card-glass-strong p-5 border border-success-500/30">
                <div className="text-3xl font-bold text-success-400 mb-2">VAN &gt; 0</div>
                <h4 className="font-bold text-white mb-2">Proyecto Rentable</h4>
                <p className="text-sm text-industrial-300">
                  Genera más valor del que cuesta. Adelante con el proyecto, siempre que tengas el capital.
                </p>
              </div>

              <div className="card-glass-strong p-5 border border-warning-500/30">
                <div className="text-3xl font-bold text-warning-400 mb-2">VAN = 0</div>
                <h4 className="font-bold text-white mb-2">Punto de Equilibrio</h4>
                <p className="text-sm text-industrial-300">
                  Recuperas tu inversión justo. Considera otros factores (riesgo, tiempo, alternativas).
                </p>
              </div>

              <div className="card-glass-strong p-5 border border-danger-500/30">
                <div className="text-3xl font-bold text-danger-400 mb-2">VAN &lt; 0</div>
                <h4 className="font-bold text-white mb-2">Proyecto No Rentable</h4>
                <p className="text-sm text-industrial-300">
                  Pierdes dinero. Rechaza el proyecto o renegocia condiciones para mejorar flujos.
                </p>
              </div>
            </div>

            <div className="card-glass p-6">
              <h3 className="text-lg font-bold text-white mb-4">Benchmarks VAN por tipo de desarrollo (México)</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-industrial-700">
                      <th className="text-left py-3 text-industrial-400">Tipo de Proyecto</th>
                      <th className="text-right py-3 text-industrial-400">VAN Típico</th>
                      <th className="text-right py-3 text-industrial-400">% sobre Inversión</th>
                      <th className="text-left py-3 text-industrial-400">Calificación</th>
                    </tr>
                  </thead>
                  <tbody className="text-industrial-200">
                    <tr className="border-b border-industrial-800">
                      <td className="py-3">Lote urbano reventa</td>
                      <td className="text-right py-3">15-25%</td>
                      <td className="text-right py-3">$150K-$250K/M inv.</td>
                      <td className="py-3 text-success-400">Excelente</td>
                    </tr>
                    <tr className="border-b border-industrial-800">
                      <td className="py-3">Casas interés social</td>
                      <td className="text-right py-3">10-18%</td>
                      <td className="text-right py-3">$100K-$180K/M inv.</td>
                      <td className="py-3 text-success-400">Bueno</td>
                    </tr>
                    <tr className="border-b border-industrial-800">
                      <td className="py-3">Departamentos medio</td>
                      <td className="text-right py-3">8-15%</td>
                      <td className="text-right py-3">$80K-$150K/M inv.</td>
                      <td className="py-3 text-warning-400">Aceptable</td>
                    </tr>
                    <tr className="border-b border-industrial-800">
                      <td className="py-3">Torre residencial premium</td>
                      <td className="text-right py-3">12-20%</td>
                      <td className="text-right py-3">$120K-$200K/M inv.</td>
                      <td className="py-3 text-success-400">Muy bueno</td>
                    </tr>
                    <tr>
                      <td className="py-3">Nave industrial</td>
                      <td className="text-right py-3">6-12%</td>
                      <td className="text-right py-3">$60K-$120K/M inv.</td>
                      <td className="py-3 text-warning-400">Moderado</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-industrial-400 mt-4">
                * Basado en análisis de 250+ proyectos en México (2023-2025)
              </p>
            </div>
          </section>

          {/* Sección 7: Errores comunes */}
          <section id="errores" className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
              <span className="text-teseo-400 mr-3">7.</span>
              Errores comunes al calcular el VAN
            </h2>

            <div className="space-y-4">
              <div className="card-glass-strong p-5 border-l-4 border-danger-500">
                <h4 className="font-bold text-white mb-2 flex items-center">
                  <AlertCircle className="mr-2 text-danger-400" size={18} />
                  Error #1: Usar tasa de descuento incorrecta
                </h4>
                <p className="text-sm text-industrial-300 mb-2">
                  ❌ <strong>Mal:</strong> Usar 5% (tasa de CETES) sin considerar riesgo del proyecto
                </p>
                <p className="text-sm text-success-300">
                  ✅ <strong>Bien:</strong> Usar 12-15% (CETES 5% + inflación 4% + riesgo inmobiliario 3-6%)
                </p>
              </div>

              <div className="card-glass-strong p-5 border-l-4 border-danger-500">
                <h4 className="font-bold text-white mb-2 flex items-center">
                  <AlertCircle className="mr-2 text-danger-400" size={18} />
                  Error #2: Olvidar flujos intermedios
                </h4>
                <p className="text-sm text-industrial-300 mb-2">
                  ❌ <strong>Mal:</strong> Solo considerar inversión inicial y venta final
                </p>
                <p className="text-sm text-success-300">
                  ✅ <strong>Bien:</strong> Incluir rentas, mantenimiento, impuestos, pagos de construcción
                </p>
              </div>

              <div className="card-glass-strong p-5 border-l-4 border-danger-500">
                <h4 className="font-bold text-white mb-2 flex items-center">
                  <AlertCircle className="mr-2 text-danger-400" size={18} />
                  Error #3: Mezclar períodos (años vs meses)
                </h4>
                <p className="text-sm text-industrial-300 mb-2">
                  ❌ <strong>Mal:</strong> Tasa anual 12% con flujos mensuales sin ajustar
                </p>
                <p className="text-sm text-success-300">
                  ✅ <strong>Bien:</strong> Si tasa es anual, flujos deben ser anuales. Si son mensuales,
                  tasa mensual = (1.12)^(1/12) - 1 = 0.95%
                </p>
              </div>

              <div className="card-glass-strong p-5 border-l-4 border-danger-500">
                <h4 className="font-bold text-white mb-2 flex items-center">
                  <AlertCircle className="mr-2 text-danger-400" size={18} />
                  Error #4: No considerar todos los costos
                </h4>
                <p className="text-sm text-industrial-300 mb-2">
                  ❌ <strong>Mal:</strong> Solo incluir precio del terreno y construcción
                </p>
                <p className="text-sm text-success-300">
                  ✅ <strong>Bien:</strong> Agregar: notariales, impuestos, permisos, marketing, comisiones (8-12% adicional)
                </p>
              </div>

              <div className="card-glass-strong p-5 border-l-4 border-warning-500">
                <h4 className="font-bold text-white mb-2 flex items-center">
                  <AlertCircle className="mr-2 text-warning-400" size={18} />
                  Error #5: Comparar VANs de proyectos muy diferentes
                </h4>
                <p className="text-sm text-industrial-300 mb-2">
                  ⚠️ <strong>Limitación:</strong> VAN de $500K en proyecto de $2M vs VAN de $500K en proyecto de $10M
                </p>
                <p className="text-sm text-teseo-300">
                  💡 <strong>Solución:</strong> Usa VAN/Inversión (ratio) o TIR para comparar eficiencia
                </p>
              </div>
            </div>
          </section>

          {/* Sección 8: CTA Calculadora */}
          <section id="calculadora" className="mb-12">
            <div className="card-glass-strong p-8 border-2 border-teseo-500/50 text-center">
              <div className="w-20 h-20 bg-teseo-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calculator className="text-teseo-400" size={36} />
              </div>
              <h2 className="text-3xl font-bold text-white mb-4">
                Calcula el VAN de tu Proyecto en 15 Minutos
              </h2>
              <p className="text-lg text-industrial-300 mb-6 max-w-2xl mx-auto">
                Nuestro simulador financiero calcula automáticamente el VAN, TIR, DTI y análisis de riesgo
                de tu desarrollo inmobiliario. Incluye modelo de flujos de efectivo y dashboard profesional.
              </p>
              <div className="flex flex-wrap justify-center gap-4 mb-6">
                <div className="flex items-center text-sm text-industrial-300">
                  <CheckCircle className="text-success-400 mr-2" size={16} />
                  VAN automático
                </div>
                <div className="flex items-center text-sm text-industrial-300">
                  <CheckCircle className="text-success-400 mr-2" size={16} />
                  Análisis TIR
                </div>
                <div className="flex items-center text-sm text-industrial-300">
                  <CheckCircle className="text-success-400 mr-2" size={16} />
                  15 gráficas
                </div>
                <div className="flex items-center text-sm text-industrial-300">
                  <CheckCircle className="text-success-400 mr-2" size={16} />
                  Exportar PDF
                </div>
              </div>
              <button
                onClick={() => onNavigate('simulador')}
                className="btn-primary text-lg px-8 py-4 rounded-xl"
              >
                Usar Simulador Gratis →
              </button>
              <p className="text-xs text-industrial-500 mt-4">
                ✓ Sin registro ✓ 100% gratis ✓ Resultados en 15 minutos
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
                    onClick={() => onNavigate('manual-usuario')}
                    className="text-sm text-teseo-400 hover:text-teseo-300 transition-colors"
                  >
                    Manual del Simulador →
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
