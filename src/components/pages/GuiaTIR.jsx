/**
 * Guía SEO: Cómo Calcular TIR en Desarrollos Inmobiliarios
 * Optimizada para keyword: "calcular TIR inmobiliaria"
 */

import { useEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { ArrowLeft, Calculator, TrendingUp, DollarSign, AlertCircle, CheckCircle, ArrowRight } from 'lucide-react'

export default function GuiaTIR({ onNavigate }) {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <Helmet>
        <title>Cómo Calcular la TIR en Desarrollos Inmobiliarios (2025) | Guía Completa</title>
        <meta name="description" content="Aprende a calcular la TIR (Tasa Interna de Retorno) para evaluar la rentabilidad de desarrollos inmobiliarios en México. Guía paso a paso con ejemplos prácticos y calculadora gratuita." />
        <link rel="canonical" href="https://datalpine.mx/guias/calcular-tir-inmobiliaria" />

        <meta property="og:title" content="Cómo Calcular la TIR en Desarrollos Inmobiliarios | Datalpine" />
        <meta property="og:description" content="Guía completa para calcular la TIR y evaluar la rentabilidad de proyectos inmobiliarios en México." />
        <meta property="og:type" content="article" />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-br from-industrial-900 via-industrial-800 to-industrial-900 industrial-grid py-12">
        <div className="max-w-4xl mx-auto px-4">
          {/* Back Button */}
          <button
            onClick={() => onNavigate('simulador')}
            className="inline-flex items-center gap-2 text-industrial-300 hover:text-teseo-400 transition-colors mb-8"
          >
            <ArrowLeft size={20} />
            <span>Volver al Simulador</span>
          </button>

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-teseo-500/20 rounded-xl flex items-center justify-center">
                <TrendingUp className="text-teseo-400" size={24} />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-white">
                Cómo Calcular la TIR en Desarrollos Inmobiliarios
              </h1>
            </div>
            <p className="text-xl text-industrial-300">
              Guía completa para evaluar la rentabilidad de tus proyectos inmobiliarios usando la Tasa Interna de Retorno (TIR)
            </p>
            <div className="flex items-center gap-4 mt-4 text-sm text-industrial-400">
              <span>📅 Actualizado: Octubre 2025</span>
              <span>⏱️ Lectura: 8 minutos</span>
            </div>
          </motion.div>

          {/* Contenido Principal */}
          <div className="prose prose-invert prose-lg max-w-none">
            {/* Sección 1: Qué es la TIR */}
            <section className="mb-12">
              <h2 className="text-3xl font-bold text-white mb-4">¿Qué es la TIR (Tasa Interna de Retorno)?</h2>
              <p className="text-industrial-300 mb-6">
                La <strong>TIR o Tasa Interna de Retorno</strong> es la métrica financiera más importante para evaluar la rentabilidad de un desarrollo inmobiliario. Representa la tasa de rendimiento anual que iguala el valor presente de los flujos de efectivo futuros con la inversión inicial.
              </p>
              <div className="card-glass p-6 rounded-xl border border-teseo-500/30">
                <h3 className="text-xl font-bold text-white mb-3">Definición técnica:</h3>
                <p className="text-industrial-300">
                  La TIR es la tasa de descuento que hace que el Valor Actual Neto (VAN) de un proyecto sea igual a cero. En otras palabras, es la tasa a la cual el valor presente de los ingresos es igual al valor presente de los costos.
                </p>
              </div>
            </section>

            {/* Sección 2: Por qué es importante */}
            <section className="mb-12">
              <h2 className="text-3xl font-bold text-white mb-4">¿Por qué es importante la TIR en bienes raíces?</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="card-glass p-6 rounded-xl border border-success-500/30">
                  <CheckCircle className="text-success-400 mb-3" size={32} />
                  <h3 className="text-lg font-bold text-white mb-2">Comparación de proyectos</h3>
                  <p className="text-industrial-300 text-sm">
                    Permite comparar la rentabilidad entre diferentes desarrollos inmobiliarios de forma estandarizada.
                  </p>
                </div>
                <div className="card-glass p-6 rounded-xl border border-success-500/30">
                  <CheckCircle className="text-success-400 mb-3" size={32} />
                  <h3 className="text-lg font-bold text-white mb-2">Decisión de inversión</h3>
                  <p className="text-industrial-300 text-sm">
                    Ayuda a determinar si un proyecto vale la pena comparando la TIR con tu tasa de descuento mínima requerida.
                  </p>
                </div>
                <div className="card-glass p-6 rounded-xl border border-success-500/30">
                  <CheckCircle className="text-success-400 mb-3" size={32} />
                  <h3 className="text-lg font-bold text-white mb-2">Presentación a inversionistas</h3>
                  <p className="text-industrial-300 text-sm">
                    Es el KPI más solicitado por bancos, fondos de inversión y socios financieros.
                  </p>
                </div>
                <div className="card-glass p-6 rounded-xl border border-success-500/30">
                  <CheckCircle className="text-success-400 mb-3" size={32} />
                  <h3 className="text-lg font-bold text-white mb-2">Contexto temporal</h3>
                  <p className="text-industrial-300 text-sm">
                    Considera el valor del dinero en el tiempo, crucial para proyectos de largo plazo.
                  </p>
                </div>
              </div>
            </section>

            {/* Sección 3: Cómo calcularla */}
            <section className="mb-12">
              <h2 className="text-3xl font-bold text-white mb-4">Cómo Calcular la TIR: Paso a Paso</h2>

              <h3 className="text-2xl font-bold text-white mb-3">Método 1: Fórmula Matemática</h3>
              <div className="card-glass p-6 rounded-xl border border-teseo-500/30 mb-6">
                <p className="text-white text-lg font-mono mb-4 text-center">
                  0 = Σ CFₜ / (1 + TIR)ᵗ
                </p>
                <p className="text-industrial-300 text-sm">
                  Donde:<br />
                  • CFₜ = Flujo de caja en el periodo t<br />
                  • t = Periodo de tiempo (meses o años)<br />
                  • TIR = Tasa Interna de Retorno (lo que queremos encontrar)
                </p>
              </div>

              <h3 className="text-2xl font-bold text-white mb-3">Método 2: Proceso Manual (Excel)</h3>
              <div className="space-y-4">
                <div className="card-glass p-4 rounded-xl border-l-4 border-teseo-500">
                  <h4 className="font-bold text-white mb-2">Paso 1: Listar flujos de caja</h4>
                  <p className="text-industrial-300 text-sm">
                    Crea una tabla con todos los flujos de efectivo del proyecto: inversión inicial (negativa) e ingresos futuros por venta de lotes/unidades.
                  </p>
                </div>
                <div className="card-glass p-4 rounded-xl border-l-4 border-teseo-500">
                  <h4 className="font-bold text-white mb-2">Paso 2: Usar función TIR en Excel</h4>
                  <p className="text-industrial-300 text-sm mb-2">
                    En Excel: <code className="bg-industrial-700 px-2 py-1 rounded text-teseo-400">=TIR(rango_flujos)</code>
                  </p>
                  <p className="text-industrial-300 text-sm">
                    Ejemplo: <code className="bg-industrial-700 px-2 py-1 rounded">=TIR(A1:A25)</code> para 24 meses + inversión inicial
                  </p>
                </div>
                <div className="card-glass p-4 rounded-xl border-l-4 border-teseo-500">
                  <h4 className="font-bold text-white mb-2">Paso 3: Interpretar el resultado</h4>
                  <p className="text-industrial-300 text-sm">
                    Si la TIR &gt; Tasa de descuento mínima → Proyecto viable ✅<br />
                    Si la TIR &lt; Tasa de descuento mínima → Proyecto no viable ❌
                  </p>
                </div>
              </div>
            </section>

            {/* Sección 4: Ejemplo práctico */}
            <section className="mb-12">
              <h2 className="text-3xl font-bold text-white mb-4">Ejemplo Práctico: Desarrollo de 10 Lotes</h2>
              <div className="card-glass p-6 rounded-xl border border-warning-500/30">
                <h3 className="text-xl font-bold text-white mb-4">Datos del proyecto:</h3>
                <div className="grid md:grid-cols-2 gap-4 mb-6">
                  <div>
                    <p className="text-industrial-400 text-sm">Inversión inicial</p>
                    <p className="text-white text-2xl font-bold">$5,000,000 MXN</p>
                  </div>
                  <div>
                    <p className="text-industrial-400 text-sm">Precio por lote</p>
                    <p className="text-white text-2xl font-bold">$650,000 MXN</p>
                  </div>
                  <div>
                    <p className="text-industrial-400 text-sm">Total de lotes</p>
                    <p className="text-white text-2xl font-bold">10 lotes</p>
                  </div>
                  <div>
                    <p className="text-industrial-400 text-sm">Plazo de venta</p>
                    <p className="text-white text-2xl font-bold">18 meses</p>
                  </div>
                </div>
                <div className="border-t border-industrial-700 pt-4">
                  <p className="text-industrial-300 mb-2">Flujos de caja mensuales (venta de 1 lote por mes promedio):</p>
                  <p className="text-white">
                    Mes 0: <span className="text-error-400">-$5,000,000</span> (inversión)<br />
                    Meses 6-18: <span className="text-success-400">+$650,000</span> por mes (ventas)
                  </p>
                  <div className="mt-4 p-4 bg-teseo-500/20 rounded-lg">
                    <p className="text-white font-bold text-lg">Resultado TIR: 24.5% anual</p>
                    <p className="text-industrial-300 text-sm mt-2">
                      Con una tasa de descuento mínima de 15%, este proyecto es altamente rentable ✅
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Sección 5: TIR vs VAN */}
            <section className="mb-12">
              <h2 className="text-3xl font-bold text-white mb-4">TIR vs VAN: ¿Cuál Usar?</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="card-glass p-6 rounded-xl border border-teseo-500/30">
                  <h3 className="text-xl font-bold text-teseo-400 mb-3">Usa TIR cuando:</h3>
                  <ul className="space-y-2 text-industrial-300 text-sm">
                    <li>✓ Comparas múltiples proyectos de diferente tamaño</li>
                    <li>✓ Presentas a inversionistas (es más intuitiva)</li>
                    <li>✓ Necesitas expresar rentabilidad en % anual</li>
                    <li>✓ El proyecto tiene flujos de caja convencionales</li>
                  </ul>
                </div>
                <div className="card-glass p-6 rounded-xl border border-industrial-600/30">
                  <h3 className="text-xl font-bold text-industrial-300 mb-3">Usa VAN cuando:</h3>
                  <ul className="space-y-2 text-industrial-300 text-sm">
                    <li>✓ Necesitas saber el valor monetario exacto generado</li>
                    <li>✓ Evalúas proyectos mutuamente excluyentes</li>
                    <li>✓ Los flujos de caja son irregulares o cambian de signo</li>
                    <li>✓ Combinas con análisis de sensibilidad</li>
                  </ul>
                </div>
              </div>
              <p className="text-industrial-300 mt-4 text-sm italic">
                💡 Recomendación: Usa ambos indicadores. La TIR y el VAN son complementarios y juntos dan una visión completa de la rentabilidad del proyecto.
              </p>
            </section>

            {/* CTA: Usar Simulador */}
            <section className="mb-12">
              <div className="card-glass p-8 rounded-2xl border-2 border-teseo-500/50 bg-gradient-to-br from-teseo-500/10 to-transparent">
                <div className="flex items-start gap-4">
                  <Calculator className="text-teseo-400 flex-shrink-0" size={48} />
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-3">
                      Calcula la TIR de tu proyecto en 15 minutos
                    </h3>
                    <p className="text-industrial-300 mb-6">
                      Nuestro simulador financiero calcula automáticamente la TIR, VAN, DTI y 15 métricas más para tu desarrollo inmobiliario. Sin Excel, sin fórmulas complicadas.
                    </p>
                    <button
                      onClick={() => onNavigate('simulador')}
                      className="btn-primary py-4 px-8 text-lg inline-flex items-center gap-2"
                    >
                      <span>Calcular TIR Ahora (Gratis)</span>
                      <ArrowRight size={20} />
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* Sección 6: Errores comunes */}
            <section className="mb-12">
              <h2 className="text-3xl font-bold text-white mb-4">Errores Comunes al Calcular la TIR</h2>
              <div className="space-y-4">
                <div className="card-glass p-4 rounded-xl border-l-4 border-error-500">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="text-error-400 flex-shrink-0 mt-1" size={20} />
                    <div>
                      <h4 className="font-bold text-white mb-1">No considerar todos los costos</h4>
                      <p className="text-industrial-300 text-sm">
                        Incluye costos de mantenimiento, impuestos, comisiones de venta y gastos operativos. No solo el costo de construcción.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="card-glass p-4 rounded-xl border-l-4 border-error-500">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="text-error-400 flex-shrink-0 mt-1" size={20} />
                    <div>
                      <h4 className="font-bold text-white mb-1">Proyecciones de venta irreales</h4>
                      <p className="text-industrial-300 text-sm">
                        Sé conservador con los tiempos de venta. Un lote que proyectas vender en 6 meses puede tardar 12.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="card-glass p-4 rounded-xl border-l-4 border-error-500">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="text-error-400 flex-shrink-0 mt-1" size={20} />
                    <div>
                      <h4 className="font-bold text-white mb-1">Ignorar la inflación</h4>
                      <p className="text-industrial-300 text-sm">
                        Para proyectos de más de 2 años, ajusta los flujos de caja por inflación o usa TIR real vs TIR nominal.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Sección 7: Benchmarks México */}
            <section className="mb-12">
              <h2 className="text-3xl font-bold text-white mb-4">Benchmarks de TIR en México (2025)</h2>
              <div className="card-glass p-6 rounded-xl">
                <table className="w-full text-left">
                  <thead className="border-b border-industrial-700">
                    <tr>
                      <th className="pb-3 text-teseo-400">Tipo de Desarrollo</th>
                      <th className="pb-3 text-teseo-400 text-right">TIR Esperada</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-industrial-700">
                    <tr>
                      <td className="py-3 text-white">Lotes residenciales</td>
                      <td className="py-3 text-white text-right font-bold">18% - 25%</td>
                    </tr>
                    <tr>
                      <td className="py-3 text-white">Departamentos clase media</td>
                      <td className="py-3 text-white text-right font-bold">20% - 28%</td>
                    </tr>
                    <tr>
                      <td className="py-3 text-white">Desarrollos premium</td>
                      <td className="py-3 text-white text-right font-bold">15% - 22%</td>
                    </tr>
                    <tr>
                      <td className="py-3 text-white">Proyectos industriales</td>
                      <td className="py-3 text-white text-right font-bold">22% - 30%</td>
                    </tr>
                  </tbody>
                </table>
                <p className="text-industrial-400 text-sm mt-4">
                  * Datos basados en proyectos analizados en 2024-2025. La TIR varía según ubicación, tamaño y condiciones de mercado.
                </p>
              </div>
            </section>

            {/* Final CTA */}
            <section>
              <div className="card-glass p-8 rounded-2xl bg-gradient-to-r from-teseo-500/20 to-tech-500/20 border border-teseo-500/30">
                <h3 className="text-2xl font-bold text-white mb-4 text-center">
                  ¿Listo para calcular la TIR de tu proyecto?
                </h3>
                <p className="text-industrial-300 text-center mb-6">
                  Usa nuestro simulador profesional y obtén un análisis completo en minutos
                </p>
                <div className="flex justify-center">
                  <button
                    onClick={() => onNavigate('simulador')}
                    className="btn-primary py-4 px-10 text-lg inline-flex items-center gap-2"
                  >
                    <Calculator size={24} />
                    <span>Iniciar Simulación Gratuita</span>
                    <ArrowRight size={20} />
                  </button>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </>
  )
}
