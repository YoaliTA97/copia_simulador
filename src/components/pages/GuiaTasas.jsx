import { useEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import { ArrowLeft, Percent, TrendingDown, Calculator, DollarSign, CheckCircle, AlertTriangle, Target, BarChart3, Shield } from 'lucide-react'

export default function GuiaTasas({ onNavigate }) {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <Helmet>
        <title>Mejor Tasa de Interés para Crédito de Terreno México 2025 | Comparativa y Negociación</title>
        <meta name="description" content="Descubre las mejores tasas de interés para crédito de terreno en México 2025. Comparativa FOVISSSTE, INFONAVIT y bancos + cómo negociar y ahorrar miles de pesos." />
        <meta name="keywords" content="mejor tasa interés terreno, comparar tasas hipotecarias México, tasa crédito terreno 2025, FOVISSSTE vs banco tasa, cómo negociar tasa hipotecaria" />
        <link rel="canonical" href="https://datalpine.mx/guia-tasas-interes-terreno" />

        {/* Open Graph */}
        <meta property="og:title" content="Mejor Tasa de Interés Crédito Terreno México 2025" />
        <meta property="og:description" content="Comparativa de tasas FOVISSSTE, INFONAVIT y bancos. Aprende a negociar y ahorra miles de pesos en tu crédito." />
        <meta property="og:type" content="article" />
        <meta property="og:url" content="https://datalpine.mx/guia-tasas-interes-terreno" />

        {/* Article tags */}
        <meta property="article:published_time" content="2025-01-15T00:00:00Z" />
        <meta property="article:modified_time" content="2025-01-15T00:00:00Z" />
        <meta property="article:author" content="Datalpine - Inteligencia Inmobiliaria" />
        <meta property="article:section" content="Créditos Hipotecarios" />
        <meta property="article:tag" content="Tasas de Interés" />
        <meta property="article:tag" content="Crédito Terreno" />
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
                <Percent className="w-8 h-8 text-teseo-400" />
              </div>
              <div className="flex-1">
                <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
                  Mejor Tasa de Interés para Crédito de Terreno 2025
                </h1>
                <p className="text-lg text-industrial-300">
                  Comparativa completa, cómo negociar y ahorrar miles de pesos en tu crédito
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 text-sm">
              <div className="flex items-center gap-2 text-industrial-400">
                <BarChart3 className="w-4 h-4" />
                <span>Lectura: 8 min</span>
              </div>
              <div className="flex items-center gap-2 text-industrial-400">
                <Shield className="w-4 h-4" />
                <span>15+ instituciones comparadas</span>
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
              <Percent className="w-6 h-6 text-teseo-400" />
              ¿Por qué la tasa de interés es TAN importante?
            </h2>
            <div className="prose prose-invert max-w-none space-y-4 text-industrial-300">
              <p className="text-lg leading-relaxed">
                La <strong className="text-white">tasa de interés</strong> determina cuánto pagarás de más por tu terreno. Una diferencia de <strong className="text-teseo-400">solo 1%</strong> puede significar <strong className="text-white">$100,000 - $200,000 MXN</strong> de diferencia en un crédito a 20 años.
              </p>

              <div className="bg-danger-500/10 border border-danger-500/30 rounded-lg p-5 my-6">
                <h3 className="text-lg font-semibold text-danger-400 mb-3 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5" />
                  Ejemplo real: Impacto de 1% de diferencia
                </h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-danger-500/30">
                        <th className="text-left p-2 text-industrial-400">Tasa</th>
                        <th className="text-right p-2 text-industrial-400">Mensualidad</th>
                        <th className="text-right p-2 text-industrial-400">Total a Pagar</th>
                        <th className="text-right p-2 text-industrial-400">Diferencia</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-industrial-800">
                        <td className="p-2 text-success-400 font-semibold">9.5%</td>
                        <td className="text-right p-2 text-white">$4,207</td>
                        <td className="text-right p-2 text-white">$1,009,680</td>
                        <td className="text-right p-2 text-success-400">Base</td>
                      </tr>
                      <tr className="border-b border-industrial-800">
                        <td className="p-2 text-warning-400 font-semibold">10.5%</td>
                        <td className="text-right p-2 text-white">$4,575</td>
                        <td className="text-right p-2 text-white">$1,098,000</td>
                        <td className="text-right p-2 text-warning-400">+$88,320</td>
                      </tr>
                      <tr className="border-b border-industrial-800">
                        <td className="p-2 text-danger-400 font-semibold">12.5%</td>
                        <td className="text-right p-2 text-white">$5,327</td>
                        <td className="text-right p-2 text-white">$1,278,480</td>
                        <td className="text-right p-2 text-danger-400 font-bold">+$268,800</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p className="text-industrial-400 text-xs mt-3">
                  *Crédito de $500,000 MXN a 20 años. 3% de diferencia = $268,800 MXN más.
                </p>
              </div>

              <p className="leading-relaxed">
                Por eso, <strong className="text-white">comparar tasas</strong> y <strong className="text-white">negociar</strong> puede ahorrarte el equivalente a años de pagos.
              </p>
            </div>
          </div>

          {/* Tasas Promedio 2025 */}
          <div className="card-glass border border-industrial-700/50 rounded-lg p-6 mb-8">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
              <BarChart3 className="w-6 h-6 text-teseo-400" />
              Tasas promedio en México 2025
            </h2>

            <div className="space-y-6">
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-industrial-700">
                      <th className="text-left p-3 text-industrial-400 font-semibold">Institución</th>
                      <th className="text-center p-3 text-industrial-400 font-semibold">Tasa Mínima</th>
                      <th className="text-center p-3 text-industrial-400 font-semibold">Tasa Máxima</th>
                      <th className="text-center p-3 text-industrial-400 font-semibold">Promedio</th>
                    </tr>
                  </thead>
                  <tbody className="text-industrial-300">
                    <tr className="border-b border-industrial-800 bg-success-500/5">
                      <td className="p-3 font-semibold text-white">FOVISSSTE</td>
                      <td className="text-center p-3 text-success-400 font-bold">8.5%</td>
                      <td className="text-center p-3">10.5%</td>
                      <td className="text-center p-3 font-semibold text-teseo-400">9.5%</td>
                    </tr>
                    <tr className="border-b border-industrial-800">
                      <td className="p-3 font-semibold text-white">INFONAVIT</td>
                      <td className="text-center p-3 text-success-400">10.0%</td>
                      <td className="text-center p-3">11.5%</td>
                      <td className="text-center p-3 font-semibold text-teseo-400">10.75%</td>
                    </tr>
                    <tr className="border-b border-industrial-800">
                      <td className="p-3 font-semibold text-white">HSBC</td>
                      <td className="text-center p-3">10.5%</td>
                      <td className="text-center p-3">12.9%</td>
                      <td className="text-center p-3 font-semibold text-white">11.7%</td>
                    </tr>
                    <tr className="border-b border-industrial-800">
                      <td className="p-3 font-semibold text-white">Santander</td>
                      <td className="text-center p-3">10.9%</td>
                      <td className="text-center p-3 text-danger-400">13.5%</td>
                      <td className="text-center p-3 font-semibold text-white">12.2%</td>
                    </tr>
                    <tr className="border-b border-industrial-800">
                      <td className="p-3 font-semibold text-white">BBVA</td>
                      <td className="text-center p-3">11.2%</td>
                      <td className="text-center p-3 text-danger-400">13.8%</td>
                      <td className="text-center p-3 font-semibold text-white">12.5%</td>
                    </tr>
                    <tr className="border-b border-industrial-800">
                      <td className="p-3 font-semibold text-white">Banorte</td>
                      <td className="text-center p-3">11.5%</td>
                      <td className="text-center p-3 text-danger-400">14.2%</td>
                      <td className="text-center p-3 font-semibold text-white">12.85%</td>
                    </tr>
                    <tr className="border-b border-industrial-800">
                      <td className="p-3 font-semibold text-white">Scotiabank</td>
                      <td className="text-center p-3">11.0%</td>
                      <td className="text-center p-3">13.0%</td>
                      <td className="text-center p-3 font-semibold text-white">12.0%</td>
                    </tr>
                    <tr className="border-b border-industrial-800">
                      <td className="p-3 font-semibold text-white">Afirme</td>
                      <td className="text-center p-3">12.0%</td>
                      <td className="text-center p-3 text-danger-400">14.5%</td>
                      <td className="text-center p-3 font-semibold text-danger-400">13.25%</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-success-500/10 border border-success-500/30 rounded-lg p-4">
                  <h4 className="font-semibold text-success-400 mb-2">🏆 Mejores tasas:</h4>
                  <p className="text-white text-lg mb-1">FOVISSSTE: 8.5%-10.5%</p>
                  <p className="text-industrial-400 text-xs">Para empleados públicos</p>
                </div>
                <div className="bg-primary-500/10 border border-primary-500/30 rounded-lg p-4">
                  <h4 className="font-semibold text-primary-400 mb-2">💼 Bancos competitivos:</h4>
                  <p className="text-white text-lg mb-1">HSBC: 10.5%-12.9%</p>
                  <p className="text-industrial-400 text-xs">Mejor banco comercial</p>
                </div>
                <div className="bg-warning-500/10 border border-warning-500/30 rounded-lg p-4">
                  <h4 className="font-semibold text-warning-400 mb-2">⚠️ Evitar:</h4>
                  <p className="text-white text-lg mb-1">Tasas >13.5%</p>
                  <p className="text-industrial-400 text-xs">Pagarás hasta 40% más</p>
                </div>
              </div>

              <div className="bg-teseo-500/10 border border-teseo-500/30 rounded-lg p-5">
                <h4 className="font-semibold text-teseo-400 mb-2">💡 Tip clave:</h4>
                <p className="text-industrial-300 text-sm">
                  Las tasas <strong className="text-white">varían según tu perfil crediticio</strong>. Buen historial, ingresos altos y enganche >20% te dan acceso a tasas mínimas. Mal historial o enganche bajo = tasas máximas.
                </p>
              </div>
            </div>
          </div>

          {/* Factores que Afectan tu Tasa */}
          <div className="card-glass border border-industrial-700/50 rounded-lg p-6 mb-8">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
              <Target className="w-6 h-6 text-teseo-400" />
              7 Factores que afectan tu tasa de interés
            </h2>

            <div className="space-y-4">
              {[
                {
                  factor: 'Historial crediticio (Buró)',
                  impacto: 'Alto',
                  explicacion: 'Score >700 = tasas bajas. Score <650 = tasas altas o rechazo. Tu historial es el factor #1.',
                  mejora: 'Paga todas tus deudas a tiempo 6-12 meses antes de solicitar'
                },
                {
                  factor: 'Monto del enganche',
                  impacto: 'Alto',
                  explicacion: 'Enganche >30% reduce tasa 0.5%-1.5%. Enganche <15% aumenta tasa. Más enganche = menos riesgo para el banco.',
                  mejora: 'Ahorra para dar al menos 20%-30% de enganche'
                },
                {
                  factor: 'Relación DTI (Deuda/Ingreso)',
                  impacto: 'Medio-Alto',
                  explicacion: 'DTI <30% = mejor tasa. DTI >40% = tasa alta o rechazo. Bancos prefieren que tus deudas no excedan 35% del ingreso.',
                  mejora: 'Paga deudas antes de solicitar crédito hipotecario'
                },
                {
                  factor: 'Ingresos mensuales',
                  impacto: 'Medio',
                  explicacion: 'Ingresos >$25,000/mes = acceso a tasas preferenciales. Ingresos <$12,000/mes = tasas altas.',
                  mejora: 'Considera agregar co-acreditado (pareja, familiar)'
                },
                {
                  factor: 'Plazo del crédito',
                  impacto: 'Medio',
                  explicacion: 'Plazos más cortos (10-15 años) tienen tasas 0.5%-1% menores que plazos largos (25-30 años).',
                  mejora: 'Si puedes pagar mensualidad alta, elige plazo corto'
                },
                {
                  factor: 'Tipo de tasa (fija vs variable)',
                  impacto: 'Medio',
                  explicacion: 'Tasa variable inicial puede ser 1%-2% menor, pero sube con el tiempo. Tasa fija es constante pero más alta al inicio.',
                  mejora: 'Tasa fija si planeas quedarte 10+ años. Variable si refinanciarás pronto'
                },
                {
                  factor: 'Relación previa con el banco',
                  impacto: 'Bajo-Medio',
                  explicacion: 'Clientes existentes (nómina, inversiones) pueden obtener descuento de 0.25%-0.5% en tasa.',
                  mejora: 'Pregunta si tu banco ofrece tasa preferencial por ser cliente'
                }
              ].map((item, idx) => (
                <div key={idx} className="bg-industrial-900/40 border border-industrial-700 rounded-lg p-5">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-lg font-semibold text-white flex-1">{item.factor}</h3>
                    <span className={`text-xs px-3 py-1 rounded-full ${
                      item.impacto === 'Alto' ? 'bg-danger-500/20 text-danger-400' :
                      item.impacto === 'Medio-Alto' ? 'bg-warning-500/20 text-warning-400' :
                      item.impacto === 'Medio' ? 'bg-primary-500/20 text-primary-400' :
                      'bg-industrial-700 text-industrial-300'
                    }`}>
                      Impacto: {item.impacto}
                    </span>
                  </div>
                  <p className="text-industrial-300 text-sm mb-3">{item.explicacion}</p>
                  <div className="bg-teseo-500/10 border-l-4 border-teseo-500 pl-4 py-2">
                    <p className="text-teseo-400 text-xs font-semibold mb-1">✅ Cómo mejorar:</p>
                    <p className="text-industrial-300 text-sm">{item.mejora}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Cómo Negociar Mejor Tasa */}
          <div className="card-glass border border-industrial-700/50 rounded-lg p-6 mb-8">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
              <TrendingDown className="w-6 h-6 text-teseo-400" />
              Cómo negociar una mejor tasa (paso a paso)
            </h2>

            <div className="space-y-6">
              <p className="text-industrial-300">
                Sí, <strong className="text-white">puedes negociar</strong> tu tasa de interés con el banco. Estos son los pasos comprobados:
              </p>

              <div className="space-y-4">
                {[
                  {
                    paso: '1. Cotiza con 3-5 bancos diferentes',
                    detalle: 'No te quedes con el primer banco. Pide cotizaciones ESCRITAS de al menos 3 instituciones. Usa la mejor oferta como palanca de negociación.',
                    tiempo: '1-2 semanas'
                  },
                  {
                    paso: '2. Mejora tu perfil crediticio ANTES de aplicar',
                    detalle: 'Paga deudas, corrige errores en Buró, incrementa enganche. Cada mejora te da más poder de negociación.',
                    tiempo: '3-6 meses antes'
                  },
                  {
                    paso: '3. Solicita pre-autorización con varios bancos',
                    detalle: 'La pre-autorización NO afecta tu score (consulta suave). Te da montos y tasas reales para comparar.',
                    tiempo: '2-3 semanas'
                  },
                  {
                    paso: '4. Usa ofertas competidoras para negociar',
                    detalle: 'Muestra al banco A que el banco B te ofrece 11.5% cuando A ofrece 12%. Pide que igualen o superen la oferta. Funciona 7 de cada 10 veces.',
                    tiempo: '3-5 días'
                  },
                  {
                    paso: '5. Negocia comisiones Y tasa',
                    detalle: 'Si no pueden bajar tasa, pide eliminar comisión por apertura (1%-3%), avalúo, o gastos administrativos. Ahorras $5,000-$15,000 MXN.',
                    tiempo: '1-2 días'
                  },
                  {
                    paso: '6. Considera contratar productos adicionales',
                    detalle: 'Algunos bancos bajan tasa 0.25%-0.5% si contratas nómina, seguros o inversiones con ellos. Calcula si vale la pena.',
                    tiempo: '1 día'
                  }
                ].map((item, idx) => (
                  <div key={idx} className="bg-industrial-900/40 border border-industrial-700 rounded-lg p-5">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-10 h-10 bg-teseo-500/20 rounded-full flex items-center justify-center">
                        <span className="text-teseo-400 font-bold text-lg">{idx + 1}</span>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="text-lg font-semibold text-white">{item.paso.replace(/^\d+\.\s/, '')}</h3>
                          <span className="text-xs text-industrial-400 bg-industrial-800 px-2 py-1 rounded">{item.tiempo}</span>
                        </div>
                        <p className="text-industrial-300 text-sm">{item.detalle}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-success-500/10 border border-success-500/30 rounded-lg p-5">
                <h4 className="font-semibold text-success-400 mb-2">✅ Resultado típico de negociación:</h4>
                <p className="text-white mb-3">
                  Reducción de <strong>0.5% - 1.5%</strong> en tasa de interés
                </p>
                <p className="text-industrial-300 text-sm">
                  En un crédito de $600,000 a 20 años, reducir 1% la tasa = <strong className="text-success-400">ahorro de $105,000 MXN</strong> en intereses totales. Vale la pena el esfuerzo.
                </p>
              </div>
            </div>
          </div>

          {/* Errores Comunes */}
          <div className="card-glass border border-industrial-700/50 rounded-lg p-6 mb-8">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
              <AlertTriangle className="w-6 h-6 text-danger-400" />
              5 Errores al comparar tasas de interés
            </h2>

            <div className="space-y-4">
              {[
                {
                  error: 'Comparar solo la mensualidad (no la tasa)',
                  explicacion: 'Un banco puede ofrecer mensualidad más baja extendiendo el plazo de 20 a 30 años, pero pagarás el doble de intereses.',
                  correccion: 'Compara tasa, plazo Y total a pagar. Usa CAT (Costo Anual Total) para ver costo real'
                },
                {
                  error: 'Ignorar el CAT (Costo Anual Total)',
                  explicacion: 'El CAT incluye tasa + comisiones + seguros. Un banco con tasa 11% puede tener CAT 13% por comisiones altas.',
                  correccion: 'SIEMPRE compara CAT, no solo tasa nominal. Elige el CAT más bajo'
                },
                {
                  error: 'No leer el contrato antes de firmar',
                  explicacion: 'Algunos bancos ofrecen "tasa promocional" los primeros 12 meses que sube drásticamente después.',
                  correccion: 'Lee el contrato COMPLETO. Pregunta qué pasa con la tasa después del primer año'
                },
                {
                  error: 'Elegir tasa variable sin entender el riesgo',
                  explicacion: 'Tasa variable puede iniciar en 9% pero subir a 14% si suben tasas de referencia (Banxico). Tu mensualidad podría aumentar 30%-40%.',
                  correccion: 'Tasa variable solo si planeas refinanciar en 3-5 años. Tasa fija para estabilidad'
                },
                {
                  error: 'No considerar penalizaciones por pago anticipado',
                  explicacion: 'Algunos bancos cobran hasta 5% del saldo si liquidas antes de tiempo, cancelando tu ahorro de intereses.',
                  correccion: 'Verifica que NO haya penalización por pago anticipado (es ilegal en algunos casos)'
                }
              ].map((item, idx) => (
                <div key={idx} className="bg-industrial-900/40 border border-danger-500/30 rounded-lg p-5">
                  <h3 className="font-semibold text-danger-400 mb-2 flex items-center gap-2">
                    <span className="text-xl">❌</span>
                    {item.error}
                  </h3>
                  <p className="text-industrial-300 text-sm mb-3">{item.explicacion}</p>
                  <div className="bg-success-500/10 border-l-4 border-success-500 pl-4 py-2">
                    <p className="text-success-400 text-xs font-semibold mb-1">✅ Corrección:</p>
                    <p className="text-industrial-300 text-sm">{item.correccion}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Calculadora de Impacto */}
          <div className="card-glass border border-industrial-700/50 rounded-lg p-6 mb-8">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
              <Calculator className="w-6 h-6 text-teseo-400" />
              Calculadora: Impacto de cada 1% de tasa
            </h2>

            <p className="text-industrial-300 mb-6">
              ¿Cuánto ahorras por cada <strong className="text-white">1% de reducción</strong> en la tasa? Esta tabla muestra el impacto en diferentes montos:
            </p>

            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="border-b border-industrial-700">
                    <th className="text-left p-3 text-industrial-400 font-semibold">Monto del Crédito</th>
                    <th className="text-right p-3 text-industrial-400 font-semibold">Reducir 1%</th>
                    <th className="text-right p-3 text-industrial-400 font-semibold">Reducir 2%</th>
                    <th className="text-right p-3 text-industrial-400 font-semibold">Reducir 3%</th>
                  </tr>
                </thead>
                <tbody className="text-industrial-300">
                  <tr className="border-b border-industrial-800">
                    <td className="p-3 text-white font-semibold">$300,000</td>
                    <td className="text-right p-3 text-success-400">$52,980</td>
                    <td className="text-right p-3 text-success-400">$103,200</td>
                    <td className="text-right p-3 text-success-400 font-bold">$161,280</td>
                  </tr>
                  <tr className="border-b border-industrial-800">
                    <td className="p-3 text-white font-semibold">$500,000</td>
                    <td className="text-right p-3 text-success-400">$88,300</td>
                    <td className="text-right p-3 text-success-400">$172,000</td>
                    <td className="text-right p-3 text-success-400 font-bold">$268,800</td>
                  </tr>
                  <tr className="border-b border-industrial-800 bg-teseo-500/5">
                    <td className="p-3 text-white font-semibold">$800,000</td>
                    <td className="text-right p-3 text-teseo-400">$141,280</td>
                    <td className="text-right p-3 text-teseo-400">$275,200</td>
                    <td className="text-right p-3 text-teseo-400 font-bold">$430,080</td>
                  </tr>
                  <tr className="border-b border-industrial-800">
                    <td className="p-3 text-white font-semibold">$1,000,000</td>
                    <td className="text-right p-3 text-success-400">$176,600</td>
                    <td className="text-right p-3 text-success-400">$344,000</td>
                    <td className="text-right p-3 text-success-400 font-bold">$537,600</td>
                  </tr>
                  <tr className="border-b border-industrial-800">
                    <td className="p-3 text-white font-semibold">$1,500,000</td>
                    <td className="text-right p-3 text-success-400">$264,900</td>
                    <td className="text-right p-3 text-success-400">$516,000</td>
                    <td className="text-right p-3 text-success-400 font-bold">$806,400</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="text-industrial-400 text-xs mt-4">
              *Cálculos basados en crédito a 20 años. Ahorro = diferencia en total de intereses pagados.
            </p>

            <div className="bg-teseo-500/10 border border-teseo-500/30 rounded-lg p-5 mt-6">
              <h4 className="font-semibold text-teseo-400 mb-2">💡 Conclusión:</h4>
              <p className="text-white mb-2">
                Reducir <strong>solo 1%</strong> tu tasa puede ahorrarte <strong>$88,000 - $264,000 MXN</strong> (según monto).
              </p>
              <p className="text-industrial-300 text-sm">
                Vale la pena invertir 2-3 semanas en cotizar, comparar y negociar. Es literalmente el mejor ROI que puedes obtener.
              </p>
            </div>
          </div>

          {/* CTA al Simulador */}
          <div className="card-glass-strong border-2 border-teseo-500/50 rounded-xl p-8 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-teseo-500/20 rounded-full mb-4">
              <Calculator className="w-8 h-8 text-teseo-400" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-3">
              Compara tasas y calcula tu ahorro
            </h2>
            <p className="text-industrial-300 mb-6 max-w-2xl mx-auto">
              Usa nuestro simulador para comparar diferentes tasas de interés y ver el <strong className="text-white">impacto exacto</strong> en tu mensualidad y total a pagar. <strong className="text-white">100% gratis</strong>.
            </p>
            <button
              onClick={() => onNavigate?.('simulador')}
              className="px-8 py-3 bg-gradient-to-r from-teseo-500 to-teseo-600 text-white font-semibold rounded-lg hover:from-teseo-600 hover:to-teseo-700 transition-all duration-200 shadow-lg hover:shadow-teseo-500/50"
            >
              Ir al Simulador Financiero →
            </button>
            <p className="text-industrial-400 text-xs mt-4">
              Calcula cuánto ahorras con cada punto porcentual de reducción
            </p>
          </div>

          {/* Enlaces Relacionados */}
          <div className="mt-12 pt-8 border-t border-industrial-700">
            <h3 className="text-lg font-semibold text-white mb-4">📚 Guías relacionadas:</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { titulo: 'Qué es el DTI', view: 'guia-dti' },
                { titulo: 'Tabla de Amortización', view: 'guia-tabla-amortizacion' },
                { titulo: 'Enganche Terreno', view: 'guia-enganche-terreno' },
                { titulo: 'Crédito FOVISSSTE', view: 'guia-fovissste-terreno' },
                { titulo: 'Mejores Ciudades', view: 'guia-mejores-ciudades-terrenos' }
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
