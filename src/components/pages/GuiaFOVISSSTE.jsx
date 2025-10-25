import { useEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import { ArrowLeft, Building2, FileCheck, DollarSign, Users, CheckCircle, AlertTriangle, FileText, Calculator, TrendingUp } from 'lucide-react'

export default function GuiaFOVISSSTE({ onNavigate }) {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <Helmet>
        <title>Crédito FOVISSSTE para Terreno 2025: Requisitos, Montos y Proceso Completo</title>
        <meta name="description" content="Guía completa del crédito FOVISSSTE para comprar terreno: requisitos, montos máximos 2025, proceso paso a paso, comparativa con INFONAVIT y bancos. Calcula tu crédito gratis." />
        <meta name="keywords" content="FOVISSSTE terreno, crédito FOVISSSTE compra terreno, requisitos FOVISSSTE terreno, FOVISSSTE vs INFONAVIT, crédito ISSSTE terreno, montos FOVISSSTE 2025" />
        <link rel="canonical" href="https://datalpine.mx/guia-fovissste-terreno" />

        {/* Open Graph */}
        <meta property="og:title" content="Crédito FOVISSSTE para Terreno 2025 | Guía Completa" />
        <meta property="og:description" content="Todo sobre el crédito FOVISSSTE para comprar terreno: requisitos, montos, proceso y comparativa con otras opciones." />
        <meta property="og:type" content="article" />
        <meta property="og:url" content="https://datalpine.mx/guia-fovissste-terreno" />

        {/* Article tags */}
        <meta property="article:published_time" content="2025-01-15T00:00:00Z" />
        <meta property="article:modified_time" content="2025-01-15T00:00:00Z" />
        <meta property="article:author" content="Datalpine - Inteligencia Inmobiliaria" />
        <meta property="article:section" content="Créditos Hipotecarios" />
        <meta property="article:tag" content="FOVISSSTE" />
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
                <Building2 className="w-8 h-8 text-teseo-400" />
              </div>
              <div className="flex-1">
                <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
                  Crédito FOVISSSTE para Terreno 2025
                </h1>
                <p className="text-lg text-industrial-300">
                  Guía completa: requisitos, montos, proceso paso a paso y comparativa con INFONAVIT y bancos
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 text-sm">
              <div className="flex items-center gap-2 text-industrial-400">
                <FileText className="w-4 h-4" />
                <span>Lectura: 8 min</span>
              </div>
              <div className="flex items-center gap-2 text-industrial-400">
                <Users className="w-4 h-4" />
                <span>Para trabajadores ISSSTE</span>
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
              <Building2 className="w-6 h-6 text-teseo-400" />
              ¿Qué es el crédito FOVISSSTE para terreno?
            </h2>
            <div className="prose prose-invert max-w-none space-y-4 text-industrial-300">
              <p className="text-lg leading-relaxed">
                El <strong className="text-white">FOVISSSTE (Fondo de la Vivienda del ISSSTE)</strong> ofrece créditos hipotecarios para que trabajadores del gobierno federal, estatal o municipal puedan comprar <strong className="text-white">terrenos</strong> para construir su vivienda.
              </p>
              <p className="leading-relaxed">
                A diferencia del INFONAVIT (para trabajadores del sector privado), el FOVISSSTE está diseñado específicamente para <strong className="text-white">empleados públicos</strong> que cotizan ante el ISSSTE.
              </p>

              <div className="bg-teseo-500/10 border border-teseo-500/30 rounded-lg p-5 my-6">
                <h3 className="text-lg font-semibold text-teseo-400 mb-3 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5" />
                  Ventaja clave del FOVISSSTE
                </h3>
                <p className="text-white mb-0">
                  Tasas de interés <strong>más competitivas</strong> que los bancos comerciales (entre 8.5% y 10.5% anual vs 11%-14% bancario) y procesos más ágiles para trabajadores del gobierno.
                </p>
              </div>
            </div>
          </div>

          {/* Requisitos */}
          <div className="card-glass border border-industrial-700/50 rounded-lg p-6 mb-8">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
              <FileCheck className="w-6 h-6 text-teseo-400" />
              Requisitos para crédito FOVISSSTE terreno 2025
            </h2>

            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-white mb-3">Requisitos básicos del trabajador:</h3>
                <ul className="space-y-3">
                  {[
                    'Ser trabajador activo del gobierno federal, estatal o municipal',
                    'Contar con al menos 18 meses de cotización continua ante el ISSSTE',
                    'Tener relación laboral vigente (no estar en pre-jubilación)',
                    'Edad máxima: 64 años al momento de la solicitud',
                    'Ingresos mínimos: desde $8,500 MXN mensuales (varía por estado)',
                    'No tener otro crédito FOVISSSTE activo'
                  ].map((req, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-success-400 flex-shrink-0 mt-0.5" />
                      <span className="text-industrial-300">{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-industrial-900/40 border border-industrial-700 rounded-lg p-5">
                <h3 className="text-lg font-semibold text-white mb-3">Requisitos del terreno:</h3>
                <ul className="space-y-3">
                  {[
                    'Ubicado en zona urbana con servicios (agua, luz, drenaje)',
                    'Uso de suelo HABITACIONAL (residencial o mixto)',
                    'Superficie mínima: 90 m² (varía por entidad)',
                    'Sin construcciones previas o en proceso de demolición',
                    'Escrituras públicas registradas a nombre del vendedor',
                    'Libre de gravámenes (sin hipotecas o embargos)',
                    'No estar en zona de riesgo (inundación, derrumbe, etc.)'
                  ].map((req, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <FileCheck className="w-5 h-5 text-teseo-400 flex-shrink-0 mt-0.5" />
                      <span className="text-industrial-300">{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-warning-500/10 border border-warning-500/30 rounded-lg p-5">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-warning-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-warning-400 mb-2">Importante:</h4>
                    <p className="text-industrial-300 text-sm">
                      El FOVISSSTE <strong className="text-white">SÍ acepta terrenos</strong>, pero <strong className="text-white">NO otorga créditos solo para construcción</strong>. Necesitas solicitar un <strong className="text-white">crédito combinado</strong> (terreno + construcción) o comprar el terreno de contado con el crédito y luego solicitar uno de mejora.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Montos y Límites */}
          <div className="card-glass border border-industrial-700/50 rounded-lg p-6 mb-8">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
              <DollarSign className="w-6 h-6 text-teseo-400" />
              Montos y límites FOVISSSTE 2025
            </h2>

            <div className="space-y-6">
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-industrial-700">
                      <th className="text-left p-3 text-industrial-400 font-semibold">Concepto</th>
                      <th className="text-right p-3 text-industrial-400 font-semibold">Monto / Detalle</th>
                    </tr>
                  </thead>
                  <tbody className="text-industrial-300">
                    <tr className="border-b border-industrial-800">
                      <td className="p-3">Monto mínimo</td>
                      <td className="text-right p-3 text-white font-semibold">$150,000 MXN</td>
                    </tr>
                    <tr className="border-b border-industrial-800 bg-success-500/5">
                      <td className="p-3">Monto máximo</td>
                      <td className="text-right p-3 text-success-400 font-bold">$2,500,000 MXN</td>
                    </tr>
                    <tr className="border-b border-industrial-800">
                      <td className="p-3">Enganche mínimo</td>
                      <td className="text-right p-3 text-warning-400 font-semibold">10% - 20%</td>
                    </tr>
                    <tr className="border-b border-industrial-800">
                      <td className="p-3">Plazo máximo</td>
                      <td className="text-right p-3 text-white">30 años (360 meses)</td>
                    </tr>
                    <tr className="border-b border-industrial-800">
                      <td className="p-3">Tasa de interés promedio</td>
                      <td className="text-right p-3 text-teseo-400 font-semibold">8.5% - 10.5% anual</td>
                    </tr>
                    <tr className="border-b border-industrial-800">
                      <td className="p-3">DTI máximo (% ingreso para pago)</td>
                      <td className="text-right p-3 text-white">40%</td>
                    </tr>
                    <tr className="border-b border-industrial-800 bg-industrial-900/40">
                      <td className="p-3">Puntos FOVISSSTE requeridos</td>
                      <td className="text-right p-3 text-white">Mínimo 116 puntos</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="bg-industrial-900/40 border border-industrial-700 rounded-lg p-5">
                <h3 className="text-lg font-semibold text-white mb-3">¿Qué son los puntos FOVISSSTE?</h3>
                <p className="text-industrial-300 mb-4">
                  El FOVISSSTE asigna <strong className="text-white">puntos</strong> basados en:
                </p>
                <ul className="space-y-2 text-industrial-300 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-teseo-400">•</span>
                    <span><strong className="text-white">Edad</strong> (máx 20 puntos)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-teseo-400">•</span>
                    <span><strong className="text-white">Salario</strong> (máx 40 puntos)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-teseo-400">•</span>
                    <span><strong className="text-white">Ahorro en subcuenta de vivienda</strong> (máx 20 puntos)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-teseo-400">•</span>
                    <span><strong className="text-white">Tiempo de cotización</strong> (máx 20 puntos)</span>
                  </li>
                </ul>
                <p className="text-industrial-400 text-xs mt-4">
                  Consulta tu puntaje en <a href="https://www.fovissste.gob.mx" target="_blank" rel="noopener noreferrer" className="text-teseo-400 hover:underline">www.fovissste.gob.mx</a>
                </p>
              </div>
            </div>
          </div>

          {/* Proceso Paso a Paso */}
          <div className="card-glass border border-industrial-700/50 rounded-lg p-6 mb-8">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
              <FileText className="w-6 h-6 text-teseo-400" />
              Proceso para solicitar crédito FOVISSSTE terreno
            </h2>

            <div className="space-y-4">
              {[
                {
                  numero: '1',
                  titulo: 'Verifica tu elegibilidad',
                  descripcion: 'Ingresa a www.fovissste.gob.mx con tu CURP y RFC para consultar tu puntaje y monto pre-autorizado.',
                  tiempo: '10 minutos'
                },
                {
                  numero: '2',
                  titulo: 'Reúne documentación',
                  descripcion: 'Identificación oficial, comprobantes de ingresos (últimos 3 meses), estados de cuenta, comprobante de domicilio, CURP, RFC.',
                  tiempo: '2-3 días'
                },
                {
                  numero: '3',
                  titulo: 'Solicita avalúo del terreno',
                  descripcion: 'El FOVISSSTE asigna un perito valuador certificado. Costo: $3,500-$5,000 MXN (aprox).',
                  tiempo: '7-10 días'
                },
                {
                  numero: '4',
                  titulo: 'Presenta solicitud formal',
                  descripcion: 'En oficinas FOVISSSTE o en línea. Incluye avalúo, escrituras del terreno, y documentos personales.',
                  tiempo: '1 día'
                },
                {
                  numero: '5',
                  titulo: 'Espera dictamen crediticio',
                  descripcion: 'El FOVISSSTE evalúa tu capacidad de pago, historial crediticio y viabilidad del terreno.',
                  tiempo: '15-30 días'
                },
                {
                  numero: '6',
                  titulo: 'Firma de contrato',
                  descripcion: 'Si eres aprobado, firmas el contrato de crédito ante notario público designado por FOVISSSTE.',
                  tiempo: '3-5 días'
                },
                {
                  numero: '7',
                  titulo: 'Recibe dispersión',
                  descripcion: 'El FOVISSSTE deposita el monto directamente al vendedor del terreno. Tú recibes las escrituras.',
                  tiempo: '5-10 días'
                }
              ].map((paso, idx) => (
                <div key={idx} className="bg-industrial-900/40 border border-industrial-700 rounded-lg p-5">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-10 h-10 bg-teseo-500/20 rounded-full flex items-center justify-center">
                      <span className="text-teseo-400 font-bold">{paso.numero}</span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-lg font-semibold text-white">{paso.titulo}</h3>
                        <span className="text-xs text-industrial-400 bg-industrial-800 px-2 py-1 rounded">{paso.tiempo}</span>
                      </div>
                      <p className="text-industrial-300 text-sm">{paso.descripcion}</p>
                    </div>
                  </div>
                </div>
              ))}

              <div className="bg-success-500/10 border border-success-500/30 rounded-lg p-5 mt-6">
                <p className="text-success-400 font-semibold mb-2">⏱️ Tiempo total estimado:</p>
                <p className="text-white text-lg">30-60 días hábiles desde solicitud hasta dispersión</p>
              </div>
            </div>
          </div>

          {/* Comparativa FOVISSSTE vs INFONAVIT vs Banco */}
          <div className="card-glass border border-industrial-700/50 rounded-lg p-6 mb-8">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
              <TrendingUp className="w-6 h-6 text-teseo-400" />
              FOVISSSTE vs INFONAVIT vs Banco: ¿Cuál conviene?
            </h2>

            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="border-b border-industrial-700">
                    <th className="text-left p-3 text-industrial-400 font-semibold">Criterio</th>
                    <th className="text-center p-3 text-industrial-400 font-semibold">FOVISSSTE</th>
                    <th className="text-center p-3 text-industrial-400 font-semibold">INFONAVIT</th>
                    <th className="text-center p-3 text-industrial-400 font-semibold">Banco</th>
                  </tr>
                </thead>
                <tbody className="text-industrial-300">
                  <tr className="border-b border-industrial-800">
                    <td className="p-3 font-semibold">Para quién</td>
                    <td className="p-3 text-center">
                      <span className="bg-teseo-500/20 text-teseo-400 px-2 py-1 rounded text-xs">Empleados públicos</span>
                    </td>
                    <td className="p-3 text-center">
                      <span className="bg-primary-500/20 text-primary-400 px-2 py-1 rounded text-xs">Sector privado</span>
                    </td>
                    <td className="p-3 text-center">
                      <span className="bg-warning-500/20 text-warning-400 px-2 py-1 rounded text-xs">Cualquiera</span>
                    </td>
                  </tr>
                  <tr className="border-b border-industrial-800 bg-success-500/5">
                    <td className="p-3 font-semibold">Tasa de interés</td>
                    <td className="p-3 text-center text-success-400 font-bold">8.5% - 10.5%</td>
                    <td className="p-3 text-center text-white">10% - 11.5%</td>
                    <td className="p-3 text-center text-danger-400">11% - 14%</td>
                  </tr>
                  <tr className="border-b border-industrial-800">
                    <td className="p-3 font-semibold">Enganche mínimo</td>
                    <td className="p-3 text-center">10% - 20%</td>
                    <td className="p-3 text-center">10%</td>
                    <td className="p-3 text-center">20% - 30%</td>
                  </tr>
                  <tr className="border-b border-industrial-800">
                    <td className="p-3 font-semibold">Plazo máximo</td>
                    <td className="p-3 text-center">30 años</td>
                    <td className="p-3 text-center">30 años</td>
                    <td className="p-3 text-center">20-25 años</td>
                  </tr>
                  <tr className="border-b border-industrial-800">
                    <td className="p-3 font-semibold">DTI máximo</td>
                    <td className="p-3 text-center">40%</td>
                    <td className="p-3 text-center">35%</td>
                    <td className="p-3 text-center">43%</td>
                  </tr>
                  <tr className="border-b border-industrial-800">
                    <td className="p-3 font-semibold">Tiempo de aprobación</td>
                    <td className="p-3 text-center">30-60 días</td>
                    <td className="p-3 text-center">20-45 días</td>
                    <td className="p-3 text-center text-success-400">10-20 días</td>
                  </tr>
                  <tr className="border-b border-industrial-800 bg-industrial-900/40">
                    <td className="p-3 font-semibold">Flexibilidad terreno</td>
                    <td className="p-3 text-center">
                      <span className="text-warning-400">Media</span>
                    </td>
                    <td className="p-3 text-center">
                      <span className="text-warning-400">Media</span>
                    </td>
                    <td className="p-3 text-center">
                      <span className="text-success-400">Alta</span>
                    </td>
                  </tr>
                  <tr className="border-b border-industrial-800">
                    <td className="p-3 font-semibold">Comisión por apertura</td>
                    <td className="p-3 text-center text-success-400">0% - 1%</td>
                    <td className="p-3 text-center">0% - 1%</td>
                    <td className="p-3 text-center text-danger-400">1% - 3%</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="mt-6 space-y-4">
              <div className="bg-teseo-500/10 border border-teseo-500/30 rounded-lg p-4">
                <h4 className="font-semibold text-teseo-400 mb-2">✅ Elige FOVISSSTE si:</h4>
                <ul className="text-industrial-300 text-sm space-y-1">
                  <li>• Eres empleado público con buen puntaje FOVISSSTE (116+)</li>
                  <li>• Buscas la tasa de interés más baja del mercado</li>
                  <li>• Puedes esperar 30-60 días para la aprobación</li>
                </ul>
              </div>

              <div className="bg-primary-500/10 border border-primary-500/30 rounded-lg p-4">
                <h4 className="font-semibold text-primary-400 mb-2">✅ Elige INFONAVIT si:</h4>
                <ul className="text-industrial-300 text-sm space-y-1">
                  <li>• Trabajas en sector privado y tienes puntos INFONAVIT</li>
                  <li>• Quieres aprovechar tu subcuenta de vivienda como enganche</li>
                  <li>• Necesitas un proceso más conocido y estandarizado</li>
                </ul>
              </div>

              <div className="bg-warning-500/10 border border-warning-500/30 rounded-lg p-4">
                <h4 className="font-semibold text-warning-400 mb-2">✅ Elige Banco si:</h4>
                <ul className="text-industrial-300 text-sm space-y-1">
                  <li>• No calificas para FOVISSSTE o INFONAVIT</li>
                  <li>• Necesitas aprobación rápida (10-20 días)</li>
                  <li>• El terreno no cumple requisitos de FOVISSSTE/INFONAVIT</li>
                  <li>• Tienes ingresos altos y buen historial crediticio</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Documentos Necesarios */}
          <div className="card-glass border border-industrial-700/50 rounded-lg p-6 mb-8">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
              <FileCheck className="w-6 h-6 text-teseo-400" />
              Documentos necesarios para solicitar
            </h2>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-semibold text-white mb-3">📄 Del solicitante:</h3>
                <ul className="space-y-2 text-industrial-300 text-sm">
                  {[
                    'Identificación oficial vigente (INE)',
                    'CURP',
                    'RFC con homoclave',
                    'Comprobante de domicilio (no mayor a 3 meses)',
                    'Últimos 3 recibos de nómina',
                    'Constancia de empleo y antigüedad',
                    'Estados de cuenta bancarios (últimos 3 meses)',
                    'Número de empleado ISSSTE'
                  ].map((doc, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-success-400 flex-shrink-0 mt-0.5" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-white mb-3">🏞️ Del terreno:</h3>
                <ul className="space-y-2 text-industrial-300 text-sm">
                  {[
                    'Escrituras públicas del terreno',
                    'Certificado de libertad de gravámenes (reciente)',
                    'Boleta predial actualizada',
                    'Certificado de uso de suelo (habitacional)',
                    'Avalúo oficial FOVISSSTE',
                    'Plano catastral o deslinde',
                    'Constancia de no adeudo predial',
                    'Identificación del vendedor'
                  ].map((doc, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <FileText className="w-4 h-4 text-teseo-400 flex-shrink-0 mt-0.5" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bg-warning-500/10 border border-warning-500/30 rounded-lg p-4 mt-6">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-warning-400 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-warning-400 mb-2">Importante:</h4>
                  <p className="text-industrial-300 text-sm">
                    Todos los documentos deben ser <strong className="text-white">originales y copias</strong>. El FOVISSSTE puede solicitar documentación adicional según el caso. Verifica requisitos actualizados en tu delegación.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Ventajas y Desventajas */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="card-glass border border-success-500/30 rounded-lg p-6">
              <h3 className="text-xl font-bold text-success-400 mb-4 flex items-center gap-2">
                <CheckCircle className="w-5 h-5" />
                Ventajas FOVISSSTE
              </h3>
              <ul className="space-y-3 text-industrial-300 text-sm">
                {[
                  'Tasas de interés competitivas (8.5%-10.5%)',
                  'Plazos largos (hasta 30 años)',
                  'Enganche bajo (desde 10%)',
                  'Sin comisiones excesivas',
                  'Proceso transparente y regulado',
                  'Puedes usar subcuenta de vivienda como enganche',
                  'Descuentos vía nómina automáticos'
                ].map((ventaja, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-success-400 font-bold">+</span>
                    <span>{ventaja}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card-glass border border-danger-500/30 rounded-lg p-6">
              <h3 className="text-xl font-bold text-danger-400 mb-4 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5" />
                Desventajas FOVISSSTE
              </h3>
              <ul className="space-y-3 text-industrial-300 text-sm">
                {[
                  'Solo para empleados públicos del ISSSTE',
                  'Requiere mínimo 116 puntos FOVISSSTE',
                  'Proceso puede tardar 30-60 días',
                  'Requisitos estrictos para el terreno',
                  'No todos los terrenos son elegibles',
                  'Avalúo obligatorio con costo ($3,500-$5,000)',
                  'Límite de monto ($2.5 millones MXN)'
                ].map((desventaja, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-danger-400 font-bold">-</span>
                    <span>{desventaja}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Preguntas Frecuentes */}
          <div className="card-glass border border-industrial-700/50 rounded-lg p-6 mb-8">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
              <FileText className="w-6 h-6 text-teseo-400" />
              Preguntas frecuentes FOVISSSTE terreno
            </h2>

            <div className="space-y-4">
              {[
                {
                  pregunta: '¿Puedo usar mi crédito FOVISSSTE solo para comprar un terreno?',
                  respuesta: 'Sí, pero el FOVISSSTE prefiere créditos combinados (terreno + construcción). Si solo compras terreno, debes demostrar que construirás en un plazo razonable (12-24 meses) o solicitar un crédito de mejora posteriormente.'
                },
                {
                  pregunta: '¿Cuánto tiempo tengo para construir después de comprar el terreno?',
                  respuesta: 'El FOVISSSTE no impone un plazo estricto, pero si solicitas un crédito "solo terreno", se espera que inicies construcción en 12-24 meses. De lo contrario, podrías tener problemas para solicitar un crédito de construcción posterior.'
                },
                {
                  pregunta: '¿Qué pasa si mi terreno no tiene todos los servicios?',
                  respuesta: 'El FOVISSSTE requiere que el terreno esté en zona urbana con servicios (agua, luz, drenaje). Si faltan servicios, es probable que rechacen tu solicitud. Verifica antes de solicitar el avalúo.'
                },
                {
                  pregunta: '¿Puedo comprar un terreno en zona rural o ejidal?',
                  respuesta: 'NO. El FOVISSSTE solo acepta terrenos urbanos con escrituras públicas registradas. Los terrenos ejidales o en zonas rurales sin urbanizar no son elegibles.'
                },
                {
                  pregunta: '¿Cuánto cuesta el avalúo FOVISSSTE?',
                  respuesta: 'Entre $3,500 y $5,000 MXN aproximadamente, dependiendo del estado y la ubicación del terreno. Este costo lo pagas tú directamente al perito valuador asignado por FOVISSSTE.'
                },
                {
                  pregunta: '¿Puedo solicitar FOVISSSTE e INFONAVIT al mismo tiempo?',
                  respuesta: 'NO. Si cotizas ante ambos (por ejemplo, trabajo público y privado simultáneos), debes elegir UNO solo. No puedes tener dos créditos hipotecarios gubernamentales activos.'
                }
              ].map((faq, idx) => (
                <div key={idx} className="bg-industrial-900/40 border border-industrial-700 rounded-lg p-5">
                  <h4 className="font-semibold text-white mb-2">{faq.pregunta}</h4>
                  <p className="text-industrial-300 text-sm">{faq.respuesta}</p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA al Simulador */}
          <div className="card-glass-strong border-2 border-teseo-500/50 rounded-xl p-8 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-teseo-500/20 rounded-full mb-4">
              <Calculator className="w-8 h-8 text-teseo-400" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-3">
              Simula tu crédito FOVISSSTE ahora
            </h2>
            <p className="text-industrial-300 mb-6 max-w-2xl mx-auto">
              Calcula tu mensualidad, enganche, DTI y análisis de riesgo completo para tu crédito de terreno. <strong className="text-white">100% gratis</strong> y sin registro.
            </p>
            <button
              onClick={() => onNavigate?.('simulador')}
              className="px-8 py-3 bg-gradient-to-r from-teseo-500 to-teseo-600 text-white font-semibold rounded-lg hover:from-teseo-600 hover:to-teseo-700 transition-all duration-200 shadow-lg hover:shadow-teseo-500/50"
            >
              Ir al Simulador Financiero →
            </button>
            <p className="text-industrial-400 text-xs mt-4">
              Descubre si calificas y cuánto puedes pagar al mes
            </p>
          </div>

          {/* Enlaces Relacionados */}
          <div className="mt-12 pt-8 border-t border-industrial-700">
            <h3 className="text-lg font-semibold text-white mb-4">📚 Guías relacionadas:</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { titulo: 'Cómo Calcular TIR', view: 'guia-tir' },
                { titulo: 'Qué es el DTI', view: 'guia-dti' },
                { titulo: 'Tabla de Amortización', view: 'guia-tabla-amortizacion' },
                { titulo: 'Enganche Terreno', view: 'guia-enganche-terreno' },
                { titulo: 'Cómo Calcular VAN', view: 'guia-van' }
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
