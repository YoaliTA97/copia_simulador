import { useEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import { ArrowLeft, Calculator, Table, Download, AlertCircle, CheckCircle, FileText, Target, TrendingDown } from 'lucide-react'

export default function GuiaAmortizacion({ onNavigate }) {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <Helmet>
        <title>Tabla de Amortización Crédito Hipotecario: Cómo Leerla y Calcularla [+Excel Gratis]</title>
        <meta name="description" content="Guía completa de tabla de amortización para créditos hipotecarios en México. Aprende a leerla, calcularla en Excel, interpretarla y descargar plantilla gratis. Incluye ejemplos INFONAVIT y bancos." />
        <meta name="keywords" content="tabla amortización crédito hipotecario, tabla amortización Excel, plantilla amortización gratis, cómo leer tabla amortización, tabla amortización INFONAVIT, calculadora amortización México" />
        <link rel="canonical" href="https://datalpine.mx/guia-tabla-amortizacion" />

        {/* Open Graph */}
        <meta property="og:title" content="Tabla de Amortización Crédito Hipotecario: Guía Completa + Excel Gratis" />
        <meta property="og:description" content="Aprende a leer, calcular e interpretar tu tabla de amortización de crédito hipotecario en México. Incluye plantilla Excel gratis y ejemplos paso a paso." />
        <meta property="og:type" content="article" />
        <meta property="og:url" content="https://datalpine.mx/guia-tabla-amortizacion" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Tabla de Amortización: Guía Completa + Excel Gratis" />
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
              <div className="w-16 h-16 bg-primary-500/20 rounded-xl flex items-center justify-center mr-4">
                <Table className="text-primary-400" size={32} />
              </div>
              <div>
                <span className="text-teseo-400 text-sm font-semibold">GUÍA FINANCIERA</span>
                <h1 className="text-4xl md:text-5xl font-bold text-white mt-1">
                  Tabla de Amortización: Qué es y Cómo Leerla
                </h1>
              </div>
            </div>
            <p className="text-xl text-industrial-300 leading-relaxed">
              Guía completa para entender, leer y calcular tu tabla de amortización de crédito hipotecario.
              Incluye plantilla Excel gratis, ejemplos México y tips para reducir el total de intereses.
            </p>
            <div className="flex flex-wrap gap-4 mt-6 text-sm text-industrial-400">
              <span>📅 Actualizado: Octubre 2025</span>
              <span>⏱️ Lectura: 9 min</span>
              <span>📊 Nivel: Básico-Intermedio</span>
              <span>📥 Incluye: Plantilla Excel</span>
            </div>
          </header>

          {/* Tabla de Contenidos */}
          <nav className="card-glass-strong p-6 mb-8 border border-industrial-700">
            <h2 className="text-lg font-bold text-white mb-4 flex items-center">
              <FileText className="mr-2 text-teseo-400" size={20} />
              Contenido de esta guía
            </h2>
            <ol className="space-y-2 text-industrial-300">
              <li><a href="#que-es" className="hover:text-teseo-400 transition-colors">1. ¿Qué es una tabla de amortización?</a></li>
              <li><a href="#para-que-sirve" className="hover:text-teseo-400 transition-colors">2. ¿Para qué sirve y por qué es importante?</a></li>
              <li><a href="#como-leerla" className="hover:text-teseo-400 transition-colors">3. Cómo leer una tabla de amortización (columnas)</a></li>
              <li><a href="#ejemplo-practico" className="hover:text-teseo-400 transition-colors">4. Ejemplo práctico: Tabla de crédito $500K</a></li>
              <li><a href="#como-calcularla" className="hover:text-teseo-400 transition-colors">5. Cómo calcular tu propia tabla en Excel</a></li>
              <li><a href="#tipos" className="hover:text-teseo-400 transition-colors">6. Tipos de amortización (Francés vs Alemán)</a></li>
              <li><a href="#como-reducir-intereses" className="hover:text-teseo-400 transition-colors">7. Cómo reducir el total de intereses</a></li>
              <li><a href="#errores-comunes" className="hover:text-teseo-400 transition-colors">8. Errores comunes al interpretar la tabla</a></li>
              <li><a href="#generador" className="hover:text-teseo-400 transition-colors">9. Generador automático + Excel gratis</a></li>
            </ol>
          </nav>

          {/* Sección 1: ¿Qué es? */}
          <section id="que-es" className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
              <span className="text-teseo-400 mr-3">1.</span>
              ¿Qué es una tabla de amortización?
            </h2>

            <div className="card-glass p-6 mb-6">
              <p className="text-industrial-200 text-lg leading-relaxed mb-4">
                Una <strong className="text-white">tabla de amortización</strong> es un documento que muestra el
                <strong className="text-teseo-400"> desglose detallado de cada pago</strong> de tu crédito hipotecario,
                indicando cuánto pagas de capital (principal), cuánto de intereses, y cuánto te queda por pagar.
              </p>
              <p className="text-industrial-300 leading-relaxed">
                Es como un "mapa financiero" que te dice exactamente <strong>a dónde va cada peso</strong> de tus
                mensualidades durante toda la vida del crédito.
              </p>
            </div>

            <div className="bg-teseo-500/10 border border-teseo-500/30 rounded-lg p-6 mb-6">
              <h3 className="text-xl font-bold text-teseo-300 mb-3 flex items-center">
                <CheckCircle className="mr-2" size={20} />
                Ejemplo simple
              </h3>
              <p className="text-teseo-100 text-sm leading-relaxed mb-3">
                Si tu pago mensual es <strong>$8,500</strong>, la tabla te muestra que:
              </p>
              <div className="bg-industrial-950 p-4 rounded border border-industrial-700 text-sm">
                <div className="flex justify-between mb-2">
                  <span className="text-industrial-300">Mes 1:</span>
                  <span className="text-white">$3,200 a capital + $5,300 a intereses = $8,500 total</span>
                </div>
                <div className="flex justify-between mb-2">
                  <span className="text-industrial-300">Mes 120:</span>
                  <span className="text-white">$7,800 a capital + $700 a intereses = $8,500 total</span>
                </div>
                <p className="text-teseo-400 text-xs mt-3">
                  💡 Nota cómo en los primeros meses pagas más intereses, y al final más capital.
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="card-glass-strong p-6 border border-industrial-700">
                <h4 className="font-bold text-white mb-3 flex items-center">
                  <CheckCircle className="mr-2 text-success-400" size={18} />
                  ¿Qué incluye?
                </h4>
                <ul className="space-y-2 text-sm text-industrial-300">
                  <li>✅ Número de pago (1, 2, 3... hasta el final)</li>
                  <li>✅ Pago mensual total</li>
                  <li>✅ Pago a capital (principal)</li>
                  <li>✅ Pago a intereses</li>
                  <li>✅ Saldo insoluto (lo que debes)</li>
                </ul>
              </div>
              <div className="card-glass-strong p-6 border border-industrial-700">
                <h4 className="font-bold text-white mb-3 flex items-center">
                  <AlertCircle className="mr-2 text-warning-400" size={18} />
                  ¿Qué NO incluye?
                </h4>
                <ul className="space-y-2 text-sm text-industrial-300">
                  <li>❌ Seguro de vida/desempleo (se suma aparte)</li>
                  <li>❌ Comisión por administración</li>
                  <li>❌ Gastos notariales (solo al inicio)</li>
                  <li>❌ Impuestos predial</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Sección 2: Para qué sirve */}
          <section id="para-que-sirve" className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
              <span className="text-teseo-400 mr-3">2.</span>
              ¿Para qué sirve y por qué es importante?
            </h2>

            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <div className="card-glass-strong p-5 border-l-4 border-primary-500">
                <div className="text-3xl mb-2">📊</div>
                <h4 className="font-bold text-white mb-2">Transparencia total</h4>
                <p className="text-sm text-industrial-300">
                  Ves exactamente cuánto pagas de intereses vs capital en cada mensualidad.
                </p>
              </div>

              <div className="card-glass-strong p-5 border-l-4 border-success-500">
                <div className="text-3xl mb-2">💰</div>
                <h4 className="font-bold text-white mb-2">Planificación</h4>
                <p className="text-sm text-industrial-300">
                  Planeas abonos a capital para reducir intereses y adelantar el fin del crédito.
                </p>
              </div>

              <div className="card-glass-strong p-5 border-l-4 border-warning-500">
                <div className="text-3xl mb-2">🔍</div>
                <h4 className="font-bold text-white mb-2">Validación</h4>
                <p className="text-sm text-industrial-300">
                  Verificas que el banco te esté cobrando correctamente (errores SÍ ocurren).
                </p>
              </div>
            </div>

            <div className="card-glass p-6">
              <h3 className="text-lg font-bold text-white mb-4">Casos de uso reales:</h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-3">
                  <CheckCircle className="text-success-400 flex-shrink-0 mt-0.5" size={16} />
                  <div>
                    <strong className="text-white">Comparar ofertas de bancos:</strong>
                    <p className="text-industrial-300">Dos créditos de $500K pueden tener diferentes totales de intereses. La tabla te lo muestra.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="text-success-400 flex-shrink-0 mt-0.5" size={16} />
                  <div>
                    <strong className="text-white">Simular abonos extraordinarios:</strong>
                    <p className="text-industrial-300">Ver cuánto ahorras si abonas $50K extra al capital en el mes 24.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="text-success-400 flex-shrink-0 mt-0.5" size={16} />
                  <div>
                    <strong className="text-white">Decidir cuándo refinanciar:</strong>
                    <p className="text-industrial-300">Si ya pagaste más del 50% del capital, tal vez no convenga refinanciar.</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Sección 3: Cómo leerla */}
          <section id="como-leerla" className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
              <span className="text-teseo-400 mr-3">3.</span>
              Cómo leer una tabla de amortización (columnas)
            </h2>

            <div className="card-glass p-6 mb-6">
              <h3 className="text-lg font-bold text-white mb-4">Estructura típica de la tabla:</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="bg-industrial-900/50">
                      <th className="border border-industrial-700 p-3 text-left text-teseo-400 font-semibold">Columna</th>
                      <th className="border border-industrial-700 p-3 text-left text-teseo-400 font-semibold">Qué significa</th>
                      <th className="border border-industrial-700 p-3 text-left text-teseo-400 font-semibold">Ejemplo</th>
                    </tr>
                  </thead>
                  <tbody className="text-industrial-200">
                    <tr>
                      <td className="border border-industrial-800 p-3 font-semibold text-white"># Pago</td>
                      <td className="border border-industrial-800 p-3">Número de mensualidad (1 a 240 si es 20 años)</td>
                      <td className="border border-industrial-800 p-3">1, 2, 3... 240</td>
                    </tr>
                    <tr className="bg-industrial-900/30">
                      <td className="border border-industrial-800 p-3 font-semibold text-white">Pago Total</td>
                      <td className="border border-industrial-800 p-3">Mensualidad fija que pagas al banco</td>
                      <td className="border border-industrial-800 p-3 text-success-400 font-semibold">$8,500</td>
                    </tr>
                    <tr>
                      <td className="border border-industrial-800 p-3 font-semibold text-white">Pago a Capital</td>
                      <td className="border border-industrial-800 p-3">Parte que reduce tu deuda principal</td>
                      <td className="border border-industrial-800 p-3 text-primary-400 font-semibold">$3,200</td>
                    </tr>
                    <tr className="bg-industrial-900/30">
                      <td className="border border-industrial-800 p-3 font-semibold text-white">Pago a Intereses</td>
                      <td className="border border-industrial-800 p-3">Parte que es ganancia del banco</td>
                      <td className="border border-industrial-800 p-3 text-danger-400 font-semibold">$5,300</td>
                    </tr>
                    <tr>
                      <td className="border border-industrial-800 p-3 font-semibold text-white">Saldo Insoluto</td>
                      <td className="border border-industrial-800 p-3">Lo que aún debes después de cada pago</td>
                      <td className="border border-industrial-800 p-3 text-warning-400 font-semibold">$496,800</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="bg-warning-500/10 border border-warning-500/30 rounded-lg p-6">
              <h4 className="font-bold text-warning-300 mb-3 flex items-center">
                <AlertCircle className="mr-2" size={18} />
                Dato clave: Pago a Capital vs Intereses
              </h4>
              <p className="text-warning-100 text-sm leading-relaxed mb-3">
                En un crédito típico a 20 años con sistema francés (mensualidades fijas):
              </p>
              <ul className="text-warning-100 text-sm space-y-2">
                <li>• <strong>Primeros 5 años:</strong> ~70% de tu pago es INTERÉS, solo 30% a capital</li>
                <li>• <strong>Años 5-15:</strong> Se va equilibrando (50%-50%)</li>
                <li>• <strong>Últimos 5 años:</strong> ~70% va a capital, solo 30% a interés</li>
              </ul>
              <p className="text-warning-200 text-sm mt-3">
                Por eso <strong>los abonos a capital en los primeros años son MÁS efectivos</strong> para reducir intereses.
              </p>
            </div>
          </section>

          {/* Sección 4: Ejemplo práctico */}
          <section id="ejemplo-practico" className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
              <span className="text-teseo-400 mr-3">4.</span>
              Ejemplo práctico: Tabla de crédito $500K
            </h2>

            <div className="card-glass-strong p-6 border border-industrial-700 mb-6">
              <h3 className="text-xl font-bold text-white mb-4">Crédito hipotecario BBVA</h3>
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <h4 className="font-semibold text-white mb-3 text-sm">📊 Datos del crédito</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between text-industrial-300">
                      <span>Monto financiado</span>
                      <span className="text-white font-semibold">$500,000</span>
                    </div>
                    <div className="flex justify-between text-industrial-300">
                      <span>Plazo</span>
                      <span className="text-white font-semibold">15 años (180 meses)</span>
                    </div>
                    <div className="flex justify-between text-industrial-300">
                      <span>Tasa anual</span>
                      <span className="text-white font-semibold">11.5%</span>
                    </div>
                    <div className="flex justify-between text-industrial-300">
                      <span>Tasa mensual</span>
                      <span className="text-white font-semibold">0.9583%</span>
                    </div>
                    <div className="flex justify-between border-t border-industrial-700 pt-2 mt-2">
                      <span className="font-bold text-white">Pago mensual</span>
                      <span className="font-bold text-success-400">$5,734</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-white mb-3 text-sm">💰 Totales del crédito</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between text-industrial-300">
                      <span>Total a pagar</span>
                      <span className="text-warning-400 font-semibold">$1,032,120</span>
                    </div>
                    <div className="flex justify-between text-industrial-300">
                      <span>Total de intereses</span>
                      <span className="text-danger-400 font-semibold">$532,120</span>
                    </div>
                    <div className="flex justify-between text-industrial-300">
                      <span>% Interés sobre capital</span>
                      <span className="text-danger-400 font-semibold">106.4%</span>
                    </div>
                  </div>
                  <div className="bg-danger-500/10 border border-danger-500/30 rounded p-3 mt-4">
                    <p className="text-xs text-danger-300">
                      ⚠️ Pagarás más del DOBLE del valor del crédito por los intereses.
                    </p>
                  </div>
                </div>
              </div>

              <h4 className="font-semibold text-white mb-3 text-sm">📋 Primeros 6 meses de la tabla:</h4>
              <div className="overflow-x-auto">
                <table className="w-full text-xs border-collapse">
                  <thead>
                    <tr className="bg-industrial-900">
                      <th className="border border-industrial-700 p-2 text-left text-teseo-400">#</th>
                      <th className="border border-industrial-700 p-2 text-right text-teseo-400">Pago Total</th>
                      <th className="border border-industrial-700 p-2 text-right text-teseo-400">A Capital</th>
                      <th className="border border-industrial-700 p-2 text-right text-teseo-400">A Interés</th>
                      <th className="border border-industrial-700 p-2 text-right text-teseo-400">Saldo</th>
                    </tr>
                  </thead>
                  <tbody className="text-industrial-200">
                    <tr>
                      <td className="border border-industrial-800 p-2">0</td>
                      <td className="border border-industrial-800 p-2 text-right">-</td>
                      <td className="border border-industrial-800 p-2 text-right">-</td>
                      <td className="border border-industrial-800 p-2 text-right">-</td>
                      <td className="border border-industrial-800 p-2 text-right text-warning-400 font-semibold">$500,000</td>
                    </tr>
                    <tr className="bg-industrial-900/30">
                      <td className="border border-industrial-800 p-2 font-semibold">1</td>
                      <td className="border border-industrial-800 p-2 text-right">$5,734</td>
                      <td className="border border-industrial-800 p-2 text-right text-primary-400">$942</td>
                      <td className="border border-industrial-800 p-2 text-right text-danger-400">$4,792</td>
                      <td className="border border-industrial-800 p-2 text-right text-warning-400">$499,058</td>
                    </tr>
                    <tr>
                      <td className="border border-industrial-800 p-2 font-semibold">2</td>
                      <td className="border border-industrial-800 p-2 text-right">$5,734</td>
                      <td className="border border-industrial-800 p-2 text-right text-primary-400">$951</td>
                      <td className="border border-industrial-800 p-2 text-right text-danger-400">$4,783</td>
                      <td className="border border-industrial-800 p-2 text-right text-warning-400">$498,107</td>
                    </tr>
                    <tr className="bg-industrial-900/30">
                      <td className="border border-industrial-800 p-2 font-semibold">3</td>
                      <td className="border border-industrial-800 p-2 text-right">$5,734</td>
                      <td className="border border-industrial-800 p-2 text-right text-primary-400">$960</td>
                      <td className="border border-industrial-800 p-2 text-right text-danger-400">$4,774</td>
                      <td className="border border-industrial-800 p-2 text-right text-warning-400">$497,147</td>
                    </tr>
                    <tr>
                      <td className="border border-industrial-800 p-2 font-semibold">6</td>
                      <td className="border border-industrial-800 p-2 text-right">$5,734</td>
                      <td className="border border-industrial-800 p-2 text-right text-primary-400">$987</td>
                      <td className="border border-industrial-800 p-2 text-right text-danger-400">$4,747</td>
                      <td className="border border-industrial-800 p-2 text-right text-warning-400">$494,289</td>
                    </tr>
                    <tr className="bg-industrial-900/30">
                      <td className="border border-industrial-800 p-2 font-semibold">12</td>
                      <td className="border border-industrial-800 p-2 text-right">$5,734</td>
                      <td className="border border-industrial-800 p-2 text-right text-primary-400">$1,043</td>
                      <td className="border border-industrial-800 p-2 text-right text-danger-400">$4,691</td>
                      <td className="border border-industrial-800 p-2 text-right text-warning-400">$488,100</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="bg-teseo-500/10 border border-teseo-500/30 rounded-lg p-4 mt-4">
                <h5 className="font-bold text-teseo-300 mb-2 text-sm">📊 Análisis del primer año:</h5>
                <div className="text-xs text-teseo-100 space-y-1">
                  <div className="flex justify-between">
                    <span>Total pagado (12 meses):</span>
                    <span>$68,808</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Pago a capital:</span>
                    <span className="text-primary-400">$11,900 (17.3%)</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Pago a intereses:</span>
                    <span className="text-danger-400">$56,908 (82.7%)</span>
                  </div>
                  <p className="text-warning-300 text-xs mt-2">
                    ⚠️ En el primer año, ¡solo el 17% de tu dinero reduce la deuda!
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Sección 5: Cómo calcularla */}
          <section id="como-calcularla" className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
              <span className="text-teseo-400 mr-3">5.</span>
              Cómo calcular tu propia tabla en Excel
            </h2>

            <div className="card-glass p-6 mb-6">
              <h3 className="text-lg font-bold text-white mb-4">Fórmulas de Excel paso a paso:</h3>

              <div className="space-y-4">
                <div className="card-glass-strong p-4 border-l-4 border-teseo-500">
                  <h4 className="font-bold text-white mb-2 flex items-center">
                    <span className="bg-teseo-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm mr-2">1</span>
                    Calcular pago mensual
                  </h4>
                  <div className="bg-industrial-900/50 p-3 rounded text-xs font-mono">
                    <code className="text-success-300">=PAGO(tasa_mensual, plazo_meses, -monto)</code>
                    <br />
                    <code className="text-industrial-400">Ejemplo: =PAGO(11.5%/12, 180, -500000)</code>
                    <br />
                    <code className="text-white">Resultado: $5,734</code>
                  </div>
                </div>

                <div className="card-glass-strong p-4 border-l-4 border-teseo-500">
                  <h4 className="font-bold text-white mb-2 flex items-center">
                    <span className="bg-teseo-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm mr-2">2</span>
                    Pago a intereses del mes
                  </h4>
                  <div className="bg-industrial-900/50 p-3 rounded text-xs font-mono">
                    <code className="text-danger-300">=saldo_anterior * tasa_mensual</code>
                    <br />
                    <code className="text-industrial-400">Ejemplo Mes 1: =500000 * (11.5%/12)</code>
                    <br />
                    <code className="text-white">Resultado: $4,792</code>
                  </div>
                </div>

                <div className="card-glass-strong p-4 border-l-4 border-teseo-500">
                  <h4 className="font-bold text-white mb-2 flex items-center">
                    <span className="bg-teseo-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm mr-2">3</span>
                    Pago a capital del mes
                  </h4>
                  <div className="bg-industrial-900/50 p-3 rounded text-xs font-mono">
                    <code className="text-primary-300">=pago_mensual - pago_interes</code>
                    <br />
                    <code className="text-industrial-400">Ejemplo Mes 1: =5734 - 4792</code>
                    <br />
                    <code className="text-white">Resultado: $942</code>
                  </div>
                </div>

                <div className="card-glass-strong p-4 border-l-4 border-teseo-500">
                  <h4 className="font-bold text-white mb-2 flex items-center">
                    <span className="bg-teseo-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm mr-2">4</span>
                    Nuevo saldo insoluto
                  </h4>
                  <div className="bg-industrial-900/50 p-3 rounded text-xs font-mono">
                    <code className="text-warning-300">=saldo_anterior - pago_capital</code>
                    <br />
                    <code className="text-industrial-400">Ejemplo Mes 1: =500000 - 942</code>
                    <br />
                    <code className="text-white">Resultado: $499,058</code>
                  </div>
                </div>
              </div>

              <div className="mt-6 bg-primary-500/10 border border-primary-500/30 rounded-lg p-4">
                <h5 className="font-bold text-primary-300 mb-2 text-sm flex items-center">
                  <Download className="mr-2" size={16} />
                  Plantilla Excel Gratis
                </h5>
                <p className="text-primary-100 text-xs mb-3">
                  Descarga nuestra plantilla pre-configurada con todas las fórmulas.
                  Solo ingresa: monto, tasa y plazo.
                </p>
                <button
                  onClick={() => onNavigate('simulador')}
                  className="bg-primary-500/20 text-primary-300 px-4 py-2 rounded text-xs font-semibold hover:bg-primary-500/30 transition-colors"
                >
                  Descargar Plantilla Excel →
                </button>
              </div>
            </div>
          </section>

          {/* Sección 6: Tipos de amortización */}
          <section id="tipos" className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
              <span className="text-teseo-400 mr-3">6.</span>
              Tipos de amortización (Francés vs Alemán)
            </h2>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="card-glass-strong p-6 border border-success-500/30">
                <h3 className="text-lg font-bold text-success-300 mb-3">Sistema Francés</h3>
                <p className="text-sm text-industrial-300 mb-4">
                  <strong className="text-white">Mensualidades FIJAS</strong> durante todo el plazo.
                  El más común en México (BBVA, Santander, HSBC).
                </p>
                <div className="space-y-2 text-xs">
                  <div className="flex items-start gap-2">
                    <CheckCircle className="text-success-400 flex-shrink-0 mt-0.5" size={14} />
                    <span className="text-industrial-300">Pago fijo → fácil de presupuestar</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="text-success-400 flex-shrink-0 mt-0.5" size={14} />
                    <span className="text-industrial-300">Al inicio pagas más interés</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="text-success-400 flex-shrink-0 mt-0.5" size={14} />
                    <span className="text-industrial-300">Al final pagas más capital</span>
                  </div>
                </div>
                <div className="bg-industrial-900/50 p-3 rounded mt-4 text-xs">
                  <strong className="text-success-400">Ejemplo:</strong> Crédito $500K a 15 años
                  <br />Pago mensual: <strong className="text-white">$5,734</strong> (siempre igual)
                  <br />Total intereses: $532,120
                </div>
              </div>

              <div className="card-glass-strong p-6 border border-warning-500/30">
                <h3 className="text-lg font-bold text-warning-300 mb-3">Sistema Alemán</h3>
                <p className="text-sm text-industrial-300 mb-4">
                  <strong className="text-white">Capital FIJO</strong> + Intereses decrecientes.
                  Menos común, usado en INFONAVIT y algunos bancos.
                </p>
                <div className="space-y-2 text-xs">
                  <div className="flex items-start gap-2">
                    <CheckCircle className="text-warning-400 flex-shrink-0 mt-0.5" size={14} />
                    <span className="text-industrial-300">Pagas más al inicio, menos al final</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="text-warning-400 flex-shrink-0 mt-0.5" size={14} />
                    <span className="text-industrial-300">Ahorras MÁS en intereses totales</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="text-warning-400 flex-shrink-0 mt-0.5" size={14} />
                    <span className="text-industrial-300">Requiere mayor liquidez inicial</span>
                  </div>
                </div>
                <div className="bg-industrial-900/50 p-3 rounded mt-4 text-xs">
                  <strong className="text-warning-400">Ejemplo:</strong> Mismo crédito $500K
                  <br />Pago mes 1: <strong className="text-white">$7,569</strong> → Mes 180: $2,812
                  <br />Total intereses: $486,250 (ahorro $45,870)
                </div>
              </div>
            </div>

            <div className="bg-teseo-500/10 border border-teseo-500/30 rounded-lg p-6 mt-6">
              <h4 className="font-bold text-teseo-300 mb-2">¿Cuál conviene más?</h4>
              <ul className="text-teseo-100 text-sm space-y-2">
                <li>• <strong>Sistema Francés:</strong> Si prefieres estabilidad en tus pagos mensuales</li>
                <li>• <strong>Sistema Alemán:</strong> Si puedes pagar más al inicio y quieres ahorrar intereses</li>
              </ul>
              <p className="text-teseo-200 text-xs mt-3">
                💡 La mayoría de los bancos en México usan el sistema Francés por default.
              </p>
            </div>
          </section>

          {/* Sección 7: Cómo reducir intereses */}
          <section id="como-reducir-intereses" className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
              <span className="text-teseo-400 mr-3">7.</span>
              Cómo reducir el total de intereses (5 estrategias)
            </h2>

            <div className="space-y-4">
              <div className="card-glass-strong p-5 border-l-4 border-success-500">
                <h4 className="font-bold text-white mb-2 flex items-center">
                  <span className="bg-success-500 text-white w-7 h-7 rounded-full flex items-center justify-center text-sm mr-3">1</span>
                  Abonos a capital en los primeros 5 años
                </h4>
                <p className="text-sm text-industrial-300 mb-3">
                  Un abono de <strong>$50,000 al capital en el año 2</strong> puede ahorrarte más de
                  <strong className="text-success-400"> $120,000 en intereses</strong> y reducir 3-4 años del plazo.
                </p>
                <div className="bg-industrial-900/50 p-3 rounded text-xs text-success-300">
                  <strong>Impacto:</strong> Altísimo. Cada peso que abonas al capital en los primeros años vale 3-4 pesos en ahorro futuro.
                </div>
              </div>

              <div className="card-glass-strong p-5 border-l-4 border-success-500">
                <h4 className="font-bold text-white mb-2 flex items-center">
                  <span className="bg-success-500 text-white w-7 h-7 rounded-full flex items-center justify-center text-sm mr-3">2</span>
                  Reducir plazo en vez de mensualidad
                </h4>
                <p className="text-sm text-industrial-300 mb-3">
                  Cuando haces un abono, pide que <strong>reduzca el plazo</strong> (no la mensualidad).
                  Ahorras MÁS intereses.
                </p>
                <div className="bg-industrial-900/50 p-3 rounded text-xs text-success-300">
                  <strong>Ejemplo:</strong> Abono $30K → Reducción plazo ahorra $85K vs reducción mensualidad $62K.
                </div>
              </div>

              <div className="card-glass-strong p-5 border-l-4 border-warning-500">
                <h4 className="font-bold text-white mb-2 flex items-center">
                  <span className="bg-warning-500 text-white w-7 h-7 rounded-full flex items-center justify-center text-sm mr-3">3</span>
                  Refinanciar si la tasa baja 2+ puntos
                </h4>
                <p className="text-sm text-industrial-300 mb-3">
                  Si tu crédito es de 12% y ahora hay tasas de 9.5%, refinanciar puede valer la pena
                  (considera gastos notariales ~$40K).
                </p>
                <div className="bg-industrial-900/50 p-3 rounded text-xs text-warning-300">
                  <strong>Impacto:</strong> Medio-Alto. Ahorras en mensualidad E intereses totales.
                </div>
              </div>

              <div className="card-glass-strong p-5 border-l-4 border-warning-500">
                <h4 className="font-bold text-white mb-2 flex items-center">
                  <span className="bg-warning-500 text-white w-7 h-7 rounded-full flex items-center justify-center text-sm mr-3">4</span>
                  Pagar quincenalmente (si el banco lo permite)
                </h4>
                <p className="text-sm text-industrial-300 mb-3">
                  En vez de 12 pagos mensuales, haces 26 pagos quincenales. Terminas pagando un mes extra al año
                  sin notarlo.
                </p>
                <div className="bg-industrial-900/50 p-3 rounded text-xs text-warning-300">
                  <strong>Impacto:</strong> Medio. Reduces plazo ~3-4 años y ahorras ~$80K en intereses.
                </div>
              </div>

              <div className="card-glass-strong p-5 border-l-4 border-teseo-500">
                <h4 className="font-bold text-white mb-2 flex items-center">
                  <span className="bg-teseo-500 text-white w-7 h-7 rounded-full flex items-center justify-center text-sm mr-3">5</span>
                  Usar aguinaldo/bonos para abonos anuales
                </h4>
                <p className="text-sm text-industrial-300 mb-3">
                  Destina tu aguinaldo completo ($20K-$40K) cada año a capital. En 10 años ahorras $150K+ en intereses.
                </p>
                <div className="bg-industrial-900/50 p-3 rounded text-xs text-teseo-300">
                  <strong>Impacto:</strong> Alto. Disciplina anual = grandes ahorros acumulados.
                </div>
              </div>
            </div>
          </section>

          {/* Sección 8: Errores comunes */}
          <section id="errores-comunes" className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
              <span className="text-teseo-400 mr-3">8.</span>
              Errores comunes al interpretar la tabla
            </h2>

            <div className="space-y-4">
              <div className="card-glass-strong p-5 border-l-4 border-danger-500">
                <h4 className="font-bold text-white mb-2 flex items-center">
                  <AlertCircle className="mr-2 text-danger-400" size={18} />
                  Error #1: Pensar que ya pagaste el 50% cuando llevas 10 años de 20
                </h4>
                <p className="text-sm text-industrial-300 mb-2">
                  ❌ <strong>Mal:</strong> "Llevo 10 años pagando, ya debo pagar solo la mitad"
                </p>
                <p className="text-sm text-success-300">
                  ✅ <strong>Realidad:</strong> En el año 10 (de 20) solo has pagado ~35% del capital. El resto fue interés.
                </p>
              </div>

              <div className="card-glass-strong p-5 border-l-4 border-danger-500">
                <h4 className="font-bold text-white mb-2 flex items-center">
                  <AlertCircle className="mr-2 text-danger-400" size={18} />
                  Error #2: Hacer abonos a capital en los últimos años
                </h4>
                <p className="text-sm text-industrial-300 mb-2">
                  ❌ <strong>Mal:</strong> Hacer un abono grande cuando solo te quedan 3 años
                </p>
                <p className="text-sm text-success-300">
                  ✅ <strong>Bien:</strong> Los abonos son 10x más efectivos en los primeros 5 años
                </p>
              </div>

              <div className="card-glass-strong p-5 border-l-4 border-warning-500">
                <h4 className="font-bold text-white mb-2 flex items-center">
                  <AlertCircle className="mr-2 text-warning-400" size={18} />
                  Error #3: No revisar que el banco aplicó bien el abono
                </h4>
                <p className="text-sm text-industrial-300 mb-2">
                  ⚠️ <strong>Problema:</strong> Haces un abono de $40K y el banco lo aplica mal (pasa MÁS seguido de lo que crees)
                </p>
                <p className="text-sm text-teseo-300">
                  💡 <strong>Solución:</strong> Pide tabla actualizada después de cada abono y verifica el saldo insoluto
                </p>
              </div>
            </div>
          </section>

          {/* Sección 9: CTA Generador */}
          <section id="generador" className="mb-12">
            <div className="card-glass-strong p-8 border-2 border-teseo-500/50 text-center">
              <div className="w-20 h-20 bg-teseo-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calculator className="text-teseo-400" size={36} />
              </div>
              <h2 className="text-3xl font-bold text-white mb-4">
                Genera tu Tabla de Amortización Automáticamente
              </h2>
              <p className="text-lg text-industrial-300 mb-6 max-w-2xl mx-auto">
                Nuestro simulador financiero genera tu tabla de amortización completa en segundos.
                Incluye análisis TIR, VAN, DTI, riesgo crediticio y descarga en PDF o Excel.
              </p>
              <div className="flex flex-wrap justify-center gap-4 mb-6">
                <div className="flex items-center text-sm text-industrial-300">
                  <CheckCircle className="text-success-400 mr-2" size={16} />
                  Tabla 180-360 meses
                </div>
                <div className="flex items-center text-sm text-industrial-300">
                  <CheckCircle className="text-success-400 mr-2" size={16} />
                  Simula abonos a capital
                </div>
                <div className="flex items-center text-sm text-industrial-300">
                  <CheckCircle className="text-success-400 mr-2" size={16} />
                  Exporta a Excel/PDF
                </div>
                <div className="flex items-center text-sm text-industrial-300">
                  <CheckCircle className="text-success-400 mr-2" size={16} />
                  Gráficas interactivas
                </div>
              </div>
              <button
                onClick={() => onNavigate('simulador')}
                className="btn-primary text-lg px-8 py-4 rounded-xl"
              >
                Generar mi Tabla Gratis →
              </button>
              <p className="text-xs text-industrial-500 mt-4">
                ✓ Sin registro ✓ 100% gratis ✓ Resultados en 15 segundos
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
