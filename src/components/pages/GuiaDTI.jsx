import { useEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import { ArrowLeft, Calculator, TrendingDown, AlertTriangle, CheckCircle, FileText, Target, DollarSign } from 'lucide-react'

export default function GuiaDTI({ onNavigate }) {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <Helmet>
        <title>DTI (Debt-to-Income): Qué es y Cómo Calcularlo en Créditos Hipotecarios México 2025</title>
        <meta name="description" content="Guía completa del DTI (Debt-to-Income Ratio) para créditos hipotecarios en México. Aprende a calcular tu ratio de endeudamiento, límites INFONAVIT/FOVISSSTE y cómo mejorarlo." />
        <meta name="keywords" content="DTI crédito hipotecario, debt to income ratio México, ratio endeudamiento, DTI INFONAVIT, calculadora DTI, qué es DTI inmobiliario, límite endeudamiento México" />
        <link rel="canonical" href="https://datalpine.mx/guia-dti" />

        {/* Open Graph */}
        <meta property="og:title" content="DTI (Debt-to-Income): Guía Completa para Créditos Hipotecarios México" />
        <meta property="og:description" content="Aprende qué es el DTI, cómo calcularlo y los límites para INFONAVIT, FOVISSSTE y bancos en México. Incluye calculadora gratis y tips para mejorar tu ratio." />
        <meta property="og:type" content="article" />
        <meta property="og:url" content="https://datalpine.mx/guia-dti" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="DTI (Debt-to-Income): Guía Créditos Hipotecarios México" />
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
              <div className="w-16 h-16 bg-warning-500/20 rounded-xl flex items-center justify-center mr-4">
                <TrendingDown className="text-warning-400" size={32} />
              </div>
              <div>
                <span className="text-teseo-400 text-sm font-semibold">GUÍA FINANCIERA</span>
                <h1 className="text-4xl md:text-5xl font-bold text-white mt-1">
                  DTI (Debt-to-Income): Qué es y Cómo Calcularlo
                </h1>
              </div>
            </div>
            <p className="text-xl text-industrial-300 leading-relaxed">
              Aprende a calcular tu ratio de endeudamiento (DTI) para créditos hipotecarios en México.
              Incluye límites de INFONAVIT, FOVISSSTE, bancos y consejos para mejorar tu DTI.
            </p>
            <div className="flex flex-wrap gap-4 mt-6 text-sm text-industrial-400">
              <span>📅 Actualizado: Octubre 2025</span>
              <span>⏱️ Lectura: 7 min</span>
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
              <li><a href="#que-es-dti" className="hover:text-teseo-400 transition-colors">1. ¿Qué es el DTI (Debt-to-Income Ratio)?</a></li>
              <li><a href="#por-que-importante" className="hover:text-teseo-400 transition-colors">2. ¿Por qué es importante el DTI para tu crédito?</a></li>
              <li><a href="#como-calcular" className="hover:text-teseo-400 transition-colors">3. Cómo calcular tu DTI paso a paso</a></li>
              <li><a href="#limites-mexico" className="hover:text-teseo-400 transition-colors">4. Límites de DTI en México (INFONAVIT, FOVISSSTE, Bancos)</a></li>
              <li><a href="#ejemplo-practico" className="hover:text-teseo-400 transition-colors">5. Ejemplo práctico: Cálculo de DTI</a></li>
              <li><a href="#como-mejorar" className="hover:text-teseo-400 transition-colors">6. Cómo mejorar tu DTI</a></li>
              <li><a href="#errores-comunes" className="hover:text-teseo-400 transition-colors">7. Errores comunes al calcular el DTI</a></li>
              <li><a href="#calculadora" className="hover:text-teseo-400 transition-colors">8. Calculadora automática de DTI</a></li>
            </ol>
          </nav>

          {/* Sección 1: ¿Qué es el DTI? */}
          <section id="que-es-dti" className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
              <span className="text-teseo-400 mr-3">1.</span>
              ¿Qué es el DTI (Debt-to-Income Ratio)?
            </h2>

            <div className="card-glass p-6 mb-6">
              <p className="text-industrial-200 text-lg leading-relaxed mb-4">
                El <strong className="text-white">DTI (Debt-to-Income Ratio)</strong> o
                <strong className="text-teseo-400"> Ratio de Endeudamiento</strong> es el porcentaje de tus ingresos
                mensuales que destinas al pago de deudas.
              </p>
              <p className="text-industrial-300 leading-relaxed">
                Es una de las métricas más importantes que usan bancos, INFONAVIT y FOVISSSTE para decidir
                <strong> si te aprueban o no un crédito hipotecario</strong>, y por cuánto.
              </p>
            </div>

            <div className="bg-teseo-500/10 border border-teseo-500/30 rounded-lg p-6 mb-6">
              <h3 className="text-xl font-bold text-teseo-300 mb-3 flex items-center">
                <Calculator className="mr-2" size={20} />
                Fórmula del DTI
              </h3>
              <div className="bg-industrial-950 p-4 rounded-lg border border-industrial-700">
                <code className="text-teseo-300 text-lg block text-center">
                  DTI = (Total Deudas Mensuales / Ingresos Mensuales Brutos) × 100
                </code>
              </div>
              <p className="text-teseo-100 text-sm mt-4 leading-relaxed">
                <strong>Ejemplo:</strong> Si ganas $20,000/mes y pagas $8,000 en deudas (tarjetas, auto, etc.),
                tu DTI es: ($8,000 / $20,000) × 100 = <strong className="text-white">40%</strong>
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="card-glass-strong p-6 border border-industrial-700">
                <h4 className="font-bold text-white mb-3 flex items-center">
                  <CheckCircle className="mr-2 text-success-400" size={18} />
                  Incluye en el cálculo
                </h4>
                <ul className="space-y-2 text-sm text-industrial-300">
                  <li>✅ Pago mensual de crédito hipotecario (nuevo o actual)</li>
                  <li>✅ Pago mensual de crédito automotriz</li>
                  <li>✅ Pago mínimo de tarjetas de crédito</li>
                  <li>✅ Préstamos personales o nómina</li>
                  <li>✅ Pensión alimenticia (si aplica)</li>
                </ul>
              </div>
              <div className="card-glass-strong p-6 border border-industrial-700">
                <h4 className="font-bold text-white mb-3 flex items-center">
                  <AlertTriangle className="mr-2 text-danger-400" size={18} />
                  NO incluye
                </h4>
                <ul className="space-y-2 text-sm text-industrial-300">
                  <li>❌ Gastos de comida y supermercado</li>
                  <li>❌ Servicios (luz, agua, gas, internet)</li>
                  <li>❌ Gasolina o transporte</li>
                  <li>❌ Entretenimiento o suscripciones</li>
                  <li>❌ Ahorros o inversiones</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Sección 2: ¿Por qué es importante? */}
          <section id="por-que-importante" className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
              <span className="text-teseo-400 mr-3">2.</span>
              ¿Por qué es importante el DTI para tu crédito?
            </h2>

            <div className="card-glass p-6 mb-6">
              <p className="text-industrial-200 leading-relaxed mb-4">
                El DTI es <strong className="text-white">el factor #1 que determina si te aprueban un crédito</strong> y
                por cuánto. Incluso más importante que tu historial crediticio en algunos casos.
              </p>
              <p className="text-industrial-300 leading-relaxed">
                <strong className="text-white">¿Por qué?</strong> Porque el DTI mide tu <strong>capacidad real de pago</strong>.
                Un banco no te prestará si ya destinas el 50% de tus ingresos a otras deudas, aunque tengas excelente historial.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <div className="card-glass-strong p-5 border-l-4 border-success-500">
                <div className="text-2xl font-bold text-success-400 mb-2">DTI &lt; 30%</div>
                <h4 className="font-bold text-white mb-2">Excelente</h4>
                <p className="text-sm text-industrial-300">
                  Tienes alta capacidad de pago. Bancos te ofrecerán tasas preferenciales y montos mayores.
                </p>
              </div>

              <div className="card-glass-strong p-5 border-l-4 border-warning-500">
                <div className="text-2xl font-bold text-warning-400 mb-2">DTI 30-43%</div>
                <h4 className="font-bold text-white mb-2">Aceptable</h4>
                <p className="text-sm text-industrial-300">
                  Puedes obtener crédito, pero con restricciones. Límite máximo de la mayoría de bancos.
                </p>
              </div>

              <div className="card-glass-strong p-5 border-l-4 border-danger-500">
                <div className="text-2xl font-bold text-danger-400 mb-2">DTI &gt; 43%</div>
                <h4 className="font-bold text-white mb-2">Riesgoso</h4>
                <p className="text-sm text-industrial-300">
                  Difícil obtener crédito. Necesitas reducir deudas o aumentar ingresos antes de aplicar.
                </p>
              </div>
            </div>
          </section>

          {/* Sección 3: Cómo calcular */}
          <section id="como-calcular" className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
              <span className="text-teseo-400 mr-3">3.</span>
              Cómo calcular tu DTI paso a paso
            </h2>

            <div className="space-y-4 mb-6">
              <div className="card-glass p-5 border-l-4 border-teseo-500">
                <h4 className="font-bold text-white mb-2 flex items-center">
                  <span className="bg-teseo-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm mr-2">1</span>
                  Suma todos tus ingresos mensuales BRUTOS
                </h4>
                <p className="text-industrial-300 text-sm mb-2">
                  Incluye salario, bonos, comisiones, rentas (si eres dueño de propiedades), pensiones.
                  Usa el monto ANTES de impuestos.
                </p>
                <div className="bg-industrial-900/50 p-3 rounded text-sm">
                  <strong className="text-teseo-400">Ejemplo:</strong>
                  <br />• Salario mensual: $25,000
                  <br />• Bono trimestral promedio: $2,000/mes
                  <br />• <strong className="text-white">Total ingresos: $27,000/mes</strong>
                </div>
              </div>

              <div className="card-glass p-5 border-l-4 border-teseo-500">
                <h4 className="font-bold text-white mb-2 flex items-center">
                  <span className="bg-teseo-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm mr-2">2</span>
                  Suma todos tus pagos mensuales de deudas
                </h4>
                <p className="text-industrial-300 text-sm mb-2">
                  Solo incluye deudas recurrentes: créditos, tarjetas, préstamos. NO gastos como comida o servicios.
                </p>
                <div className="bg-industrial-900/50 p-3 rounded text-sm">
                  <strong className="text-teseo-400">Ejemplo:</strong>
                  <br />• Tarjeta de crédito (pago mínimo): $2,500
                  <br />• Crédito automotriz: $4,200
                  <br />• Préstamo personal: $1,800
                  <br />• Nuevo crédito hipotecario (estimado): $6,500
                  <br />• <strong className="text-white">Total deudas: $15,000/mes</strong>
                </div>
              </div>

              <div className="card-glass p-5 border-l-4 border-teseo-500">
                <h4 className="font-bold text-white mb-2 flex items-center">
                  <span className="bg-teseo-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm mr-2">3</span>
                  Divide y multiplica por 100
                </h4>
                <p className="text-industrial-300 text-sm mb-2">
                  Usa la fórmula: (Total Deudas / Total Ingresos) × 100
                </p>
                <div className="bg-industrial-900/50 p-3 rounded text-sm">
                  <strong className="text-teseo-400">Ejemplo:</strong>
                  <br />($15,000 / $27,000) × 100 = <strong className="text-warning-400">55.56%</strong>
                  <br /><br />
                  <span className="text-danger-400">⚠️ Este DTI es ALTO. Difícilmente te aprobarán el crédito.</span>
                </div>
              </div>
            </div>

            <div className="bg-warning-500/10 border border-warning-500/30 rounded-lg p-6">
              <h4 className="font-bold text-warning-300 mb-2">💡 Tip importante</h4>
              <p className="text-warning-100 text-sm leading-relaxed">
                Los bancos calculan tu DTI <strong>incluyendo la mensualidad del nuevo crédito que estás solicitando</strong>.
                Por eso, aunque hoy tengas DTI de 30%, al agregar el pago hipotecario puede subir a 45% y rechazarte.
              </p>
            </div>
          </section>

          {/* Sección 4: Límites en México */}
          <section id="limites-mexico" className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
              <span className="text-teseo-400 mr-3">4.</span>
              Límites de DTI en México (2025)
            </h2>

            <div className="card-glass p-6 mb-6">
              <h3 className="text-lg font-bold text-white mb-4">Máximos permitidos por institución</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-industrial-700">
                      <th className="text-left py-3 text-industrial-400 font-semibold">Institución</th>
                      <th className="text-center py-3 text-industrial-400 font-semibold">DTI Máximo</th>
                      <th className="text-left py-3 text-industrial-400 font-semibold">Notas</th>
                    </tr>
                  </thead>
                  <tbody className="text-industrial-200">
                    <tr className="border-b border-industrial-800">
                      <td className="py-3 font-semibold">INFONAVIT</td>
                      <td className="py-3 text-center">
                        <span className="bg-success-500/20 text-success-400 px-3 py-1 rounded-full font-bold">35%</span>
                      </td>
                      <td className="py-3 text-xs">Solo considera el pago hipotecario, no otras deudas</td>
                    </tr>
                    <tr className="border-b border-industrial-800">
                      <td className="py-3 font-semibold">FOVISSSTE</td>
                      <td className="py-3 text-center">
                        <span className="bg-success-500/20 text-success-400 px-3 py-1 rounded-full font-bold">40%</span>
                      </td>
                      <td className="py-3 text-xs">Incluye descuentos de nómina + otras deudas</td>
                    </tr>
                    <tr className="border-b border-industrial-800">
                      <td className="py-3 font-semibold">Bancos (BBVA, Santander, Banorte)</td>
                      <td className="py-3 text-center">
                        <span className="bg-warning-500/20 text-warning-400 px-3 py-1 rounded-full font-bold">43%</span>
                      </td>
                      <td className="py-3 text-xs">Incluye TODAS las deudas recurrentes</td>
                    </tr>
                    <tr className="border-b border-industrial-800">
                      <td className="py-3 font-semibold">HSBC / Scotiabank</td>
                      <td className="py-3 text-center">
                        <span className="bg-warning-500/20 text-warning-400 px-3 py-1 rounded-full font-bold">40%</span>
                      </td>
                      <td className="py-3 text-xs">Más conservadores que otros bancos</td>
                    </tr>
                    <tr>
                      <td className="py-3 font-semibold">Sofomes (No reguladas)</td>
                      <td className="py-3 text-center">
                        <span className="bg-danger-500/20 text-danger-400 px-3 py-1 rounded-full font-bold">50%+</span>
                      </td>
                      <td className="py-3 text-xs">Mayor flexibilidad pero tasas MUY altas (18-25%)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="bg-teseo-500/10 border border-teseo-500/30 rounded-lg p-6">
              <h4 className="font-bold text-teseo-300 mb-3">🎯 Recomendación de expertos</h4>
              <p className="text-teseo-100 text-sm leading-relaxed">
                Aunque el límite bancario es 43%, los asesores financieros recomiendan NO superar el
                <strong className="text-white"> 35% de DTI</strong> para tener margen de maniobra ante imprevistos
                (pérdida de empleo, emergencias médicas, reparaciones del hogar).
              </p>
            </div>
          </section>

          {/* Sección 5: Ejemplo práctico */}
          <section id="ejemplo-practico" className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
              <span className="text-teseo-400 mr-3">5.</span>
              Ejemplo práctico: Cálculo de DTI
            </h2>

            <div className="card-glass-strong p-6 border border-industrial-700 mb-6">
              <h3 className="text-xl font-bold text-white mb-4">Caso: María quiere comprar una casa</h3>
              <p className="text-industrial-300 mb-4 text-sm">
                María tiene 32 años, trabaja en CDMX y quiere comprar una casa de $2,500,000 MXN.
                Veamos si califica para un crédito hipotecario según su DTI.
              </p>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <h4 className="font-semibold text-white mb-3 text-sm">📊 Ingresos mensuales</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between text-industrial-300">
                      <span>Salario bruto</span>
                      <span className="text-white font-semibold">$32,000</span>
                    </div>
                    <div className="flex justify-between text-industrial-300">
                      <span>Comisiones promedio</span>
                      <span className="text-white font-semibold">$5,000</span>
                    </div>
                    <div className="flex justify-between border-t border-industrial-700 pt-2 mt-2">
                      <span className="font-bold text-white">Total ingresos</span>
                      <span className="font-bold text-success-400">$37,000</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-white mb-3 text-sm">💳 Deudas mensuales actuales</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between text-industrial-300">
                      <span>Tarjeta BBVA (pago mínimo)</span>
                      <span className="text-danger-400 font-semibold">$2,800</span>
                    </div>
                    <div className="flex justify-between text-industrial-300">
                      <span>Crédito auto</span>
                      <span className="text-danger-400 font-semibold">$5,200</span>
                    </div>
                    <div className="flex justify-between text-industrial-300">
                      <span>Préstamo personal</span>
                      <span className="text-danger-400 font-semibold">$0</span>
                    </div>
                    <div className="flex justify-between border-t border-industrial-700 pt-2 mt-2">
                      <span className="font-bold text-white">Deudas actuales</span>
                      <span className="font-bold text-danger-400">$8,000</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-industrial-900/50 p-4 rounded border border-industrial-700 mb-4">
                <h4 className="font-semibold text-white mb-2 text-sm">🏠 Estimación del crédito hipotecario</h4>
                <div className="space-y-1 text-sm text-industrial-300">
                  <div className="flex justify-between">
                    <span>Precio casa:</span>
                    <span>$2,500,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Enganche (20%):</span>
                    <span>$500,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Monto a financiar:</span>
                    <span>$2,000,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Plazo:</span>
                    <span>20 años</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tasa promedio:</span>
                    <span>11.5%</span>
                  </div>
                  <div className="flex justify-between border-t border-industrial-700 pt-1 mt-1 font-semibold text-white">
                    <span>Pago mensual estimado:</span>
                    <span className="text-warning-400">$10,850</span>
                  </div>
                </div>
              </div>

              <div className="bg-teseo-500/10 border border-teseo-500/30 rounded-lg p-4">
                <h4 className="font-bold text-teseo-300 mb-3 text-sm">📊 Cálculo del DTI</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-teseo-100">
                    <span>Deudas actuales:</span>
                    <span>$8,000</span>
                  </div>
                  <div className="flex justify-between text-teseo-100">
                    <span>+ Nueva hipoteca:</span>
                    <span>$10,850</span>
                  </div>
                  <div className="flex justify-between border-t border-teseo-500/30 pt-2">
                    <span className="font-bold text-white">Total deudas:</span>
                    <span className="font-bold text-white">$18,850</span>
                  </div>
                  <div className="flex justify-between mt-3 text-teseo-100">
                    <span>Ingresos mensuales:</span>
                    <span>$37,000</span>
                  </div>
                  <div className="flex justify-between border-t-2 border-teseo-500 pt-2 mt-2">
                    <span className="font-bold text-white text-base">DTI final:</span>
                    <span className="font-bold text-warning-400 text-xl">50.95%</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-danger-500/10 border border-danger-500/30 rounded-lg p-6">
              <h4 className="font-bold text-danger-300 mb-2">❌ Resultado: Solicitud rechazada</h4>
              <p className="text-danger-100 text-sm leading-relaxed mb-3">
                Con un DTI de <strong>50.95%</strong>, María supera el límite máximo de bancos (43%).
                Es muy probable que rechacen su solicitud de crédito.
              </p>
              <p className="text-danger-100 text-sm leading-relaxed">
                <strong className="text-white">Opciones para María:</strong>
                <br />• Liquidar la tarjeta de crédito (-$2,800) → DTI bajaría a 43.4% ✅
                <br />• Buscar casa más barata ($2M) → Pago $8,680 → DTI 42.1% ✅
                <br />• Aumentar enganche a 30% → Pago $9,450 → DTI 47.2% ❌ (aún alto)
              </p>
            </div>
          </section>

          {/* Sección 6: Cómo mejorar DTI */}
          <section id="como-mejorar" className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
              <span className="text-teseo-400 mr-3">6.</span>
              Cómo mejorar tu DTI (6 estrategias probadas)
            </h2>

            <div className="space-y-4">
              <div className="card-glass-strong p-5 border-l-4 border-success-500">
                <h4 className="font-bold text-white mb-2 flex items-center">
                  <span className="bg-success-500 text-white w-7 h-7 rounded-full flex items-center justify-center text-sm mr-3">1</span>
                  Liquidar deudas pequeñas (método "bola de nieve")
                </h4>
                <p className="text-sm text-industrial-300 mb-2">
                  Paga primero las deudas más pequeñas para eliminarlas del cálculo DTI rápidamente.
                </p>
                <div className="bg-industrial-900/50 p-3 rounded text-xs text-success-300">
                  <strong>Impacto:</strong> Alto. Reducir $3,000 en deudas baja tu DTI ~8 puntos porcentuales.
                </div>
              </div>

              <div className="card-glass-strong p-5 border-l-4 border-success-500">
                <h4 className="font-bold text-white mb-2 flex items-center">
                  <span className="bg-success-500 text-white w-7 h-7 rounded-full flex items-center justify-center text-sm mr-3">2</span>
                  Transferir saldos a tarjeta sin intereses (12-18 meses)
                </h4>
                <p className="text-sm text-industrial-300 mb-2">
                  Reduce el pago mínimo mensual al transferir saldo a tarjetas con 0% de interés promocional.
                </p>
                <div className="bg-industrial-900/50 p-3 rounded text-xs text-success-300">
                  <strong>Impacto:</strong> Medio. Pago mínimo baja de $2,500 a $800 → DTI baja 4.5 puntos.
                </div>
              </div>

              <div className="card-glass-strong p-5 border-l-4 border-success-500">
                <h4 className="font-bold text-white mb-2 flex items-center">
                  <span className="bg-success-500 text-white w-7 h-7 rounded-full flex items-center justify-center text-sm mr-3">3</span>
                  Aumentar tus ingresos (trabajo extra, freelance)
                </h4>
                <p className="text-sm text-industrial-300 mb-2">
                  Agregar $5,000/mes de ingresos comprobables reduce tu DTI significativamente.
                </p>
                <div className="bg-industrial-900/50 p-3 rounded text-xs text-success-300">
                  <strong>Impacto:</strong> Alto. Pasar de $30K a $35K en ingresos baja DTI de 40% a 34%.
                </div>
              </div>

              <div className="card-glass-strong p-5 border-l-4 border-warning-500">
                <h4 className="font-bold text-white mb-2 flex items-center">
                  <span className="bg-warning-500 text-white w-7 h-7 rounded-full flex items-center justify-center text-sm mr-3">4</span>
                  Refinanciar créditos existentes a menor tasa
                </h4>
                <p className="text-sm text-industrial-300 mb-2">
                  Refinancia tu crédito auto de 18% a 10% para reducir pago mensual.
                </p>
                <div className="bg-industrial-900/50 p-3 rounded text-xs text-warning-300">
                  <strong>Impacto:</strong> Medio. Pago de auto baja de $5,200 a $4,500 → DTI baja 1.9 puntos.
                </div>
              </div>

              <div className="card-glass-strong p-5 border-l-4 border-warning-500">
                <h4 className="font-bold text-white mb-2 flex items-center">
                  <span className="bg-warning-500 text-white w-7 h-7 rounded-full flex items-center justify-center text-sm mr-3">5</span>
                  Agregar co-acreditado (cónyuge o familiar)
                </h4>
                <p className="text-sm text-industrial-300 mb-2">
                  Si tu pareja trabaja, sumen ingresos para reducir el DTI conjunto.
                </p>
                <div className="bg-industrial-900/50 p-3 rounded text-xs text-warning-300">
                  <strong>Impacto:</strong> Muy alto. Pasar de $30K a $50K en ingresos baja DTI de 50% a 30%.
                </div>
              </div>

              <div className="card-glass-strong p-5 border-l-4 border-teseo-500">
                <h4 className="font-bold text-white mb-2 flex items-center">
                  <span className="bg-teseo-500 text-white w-7 h-7 rounded-full flex items-center justify-center text-sm mr-3">6</span>
                  Esperar 6-12 meses antes de solicitar el crédito
                </h4>
                <p className="text-sm text-industrial-300 mb-2">
                  Usa ese tiempo para pagar deudas agresivamente y mejorar tu perfil crediticio.
                </p>
                <div className="bg-industrial-900/50 p-3 rounded text-xs text-teseo-300">
                  <strong>Impacto:</strong> Máximo. 12 meses de pagos agresivos pueden bajar DTI de 50% a 28%.
                </div>
              </div>
            </div>
          </section>

          {/* Sección 7: Errores comunes */}
          <section id="errores-comunes" className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
              <span className="text-teseo-400 mr-3">7.</span>
              Errores comunes al calcular el DTI
            </h2>

            <div className="space-y-4">
              <div className="card-glass-strong p-5 border-l-4 border-danger-500">
                <h4 className="font-bold text-white mb-2 flex items-center">
                  <AlertTriangle className="mr-2 text-danger-400" size={18} />
                  Error #1: Usar ingresos NETOS en vez de BRUTOS
                </h4>
                <p className="text-sm text-industrial-300 mb-2">
                  ❌ <strong>Mal:</strong> Usar $20,000 (después de impuestos)
                </p>
                <p className="text-sm text-success-300">
                  ✅ <strong>Bien:</strong> Usar $28,000 (salario bruto antes de descuentos)
                </p>
              </div>

              <div className="card-glass-strong p-5 border-l-4 border-danger-500">
                <h4 className="font-bold text-white mb-2 flex items-center">
                  <AlertTriangle className="mr-2 text-danger-400" size={18} />
                  Error #2: NO incluir el nuevo pago hipotecario
                </h4>
                <p className="text-sm text-industrial-300 mb-2">
                  ❌ <strong>Mal:</strong> Solo calcular DTI con deudas actuales
                </p>
                <p className="text-sm text-success-300">
                  ✅ <strong>Bien:</strong> Agregar la mensualidad estimada del crédito que solicitas
                </p>
              </div>

              <div className="card-glass-strong p-5 border-l-4 border-danger-500">
                <h4 className="font-bold text-white mb-2 flex items-center">
                  <AlertTriangle className="mr-2 text-danger-400" size={18} />
                  Error #3: Incluir gastos de servicios (luz, agua, gas)
                </h4>
                <p className="text-sm text-industrial-300 mb-2">
                  ❌ <strong>Mal:</strong> Sumar $3,000 de luz + agua + internet a deudas
                </p>
                <p className="text-sm text-success-300">
                  ✅ <strong>Bien:</strong> Solo incluir deudas recurrentes con contrato (créditos, préstamos)
                </p>
              </div>

              <div className="card-glass-strong p-5 border-l-4 border-warning-500">
                <h4 className="font-bold text-white mb-2 flex items-center">
                  <AlertTriangle className="mr-2 text-warning-400" size={18} />
                  Error #4: No considerar ingresos variables
                </h4>
                <p className="text-sm text-industrial-300 mb-2">
                  ⚠️ <strong>Problema:</strong> Tienes comisiones de $10K/mes pero no las incluyes
                </p>
                <p className="text-sm text-teseo-300">
                  💡 <strong>Solución:</strong> Bancos aceptan promedio de últimos 6-12 meses (comprobables)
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
                Calcula tu DTI Automáticamente en 2 Minutos
              </h2>
              <p className="text-lg text-industrial-300 mb-6 max-w-2xl mx-auto">
                Nuestro simulador financiero calcula tu DTI, TIR, VAN y analiza tu capacidad de pago
                con modelo de riesgo profesional. Incluye recomendaciones personalizadas para mejorar tu perfil.
              </p>
              <div className="flex flex-wrap justify-center gap-4 mb-6">
                <div className="flex items-center text-sm text-industrial-300">
                  <CheckCircle className="text-success-400 mr-2" size={16} />
                  Cálculo DTI automático
                </div>
                <div className="flex items-center text-sm text-industrial-300">
                  <CheckCircle className="text-success-400 mr-2" size={16} />
                  Análisis de riesgo
                </div>
                <div className="flex items-center text-sm text-industrial-300">
                  <CheckCircle className="text-success-400 mr-2" size={16} />
                  Dashboard profesional
                </div>
                <div className="flex items-center text-sm text-industrial-300">
                  <CheckCircle className="text-success-400 mr-2" size={16} />
                  PDF descargable
                </div>
              </div>
              <button
                onClick={() => onNavigate('simulador')}
                className="btn-primary text-lg px-8 py-4 rounded-xl"
              >
                Calcular mi DTI Gratis →
              </button>
              <p className="text-xs text-industrial-500 mt-4">
                ✓ Sin registro ✓ 100% gratis ✓ Resultados en 2 minutos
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
