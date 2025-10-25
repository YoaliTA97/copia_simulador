import { motion } from 'framer-motion'
import { Download, FileText } from 'lucide-react'
import { trackDocumentoDescargado } from '../../lib/analytics'

export default function PDFGenerator({ resultado, formData }) {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  const formatDate = () => {
    return new Date().toLocaleDateString('es-MX', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  // Generar PDF usando window.print() con CSS optimizado
  const generatePDF = () => {
    const printWindow = window.open('', '_blank')

    const htmlContent = `
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Análisis de Crédito - ${formData.nombreCliente || 'Cliente'}</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      line-height: 1.6;
      color: #1e293b;
      padding: 40px;
      background: white;
    }

    .header {
      text-align: center;
      margin-bottom: 40px;
      padding-bottom: 20px;
      border-bottom: 3px solid #8b5cf6;
    }

    .logo {
      font-size: 32px;
      font-weight: bold;
      color: #8b5cf6;
      margin-bottom: 10px;
    }

    .subtitle {
      color: #64748b;
      font-size: 14px;
    }

    .section {
      margin-bottom: 30px;
      page-break-inside: avoid;
    }

    .section-title {
      font-size: 20px;
      font-weight: bold;
      color: #1e293b;
      margin-bottom: 15px;
      padding-bottom: 8px;
      border-bottom: 2px solid #e2e8f0;
    }

    .kpi-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 15px;
      margin-bottom: 20px;
    }

    .kpi-card {
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      padding: 15px;
      background: #f8fafc;
    }

    .kpi-label {
      font-size: 12px;
      color: #64748b;
      margin-bottom: 5px;
    }

    .kpi-value {
      font-size: 24px;
      font-weight: bold;
      color: #1e293b;
    }

    .kpi-value.success {
      color: #10b981;
    }

    .kpi-value.danger {
      color: #ef4444;
    }

    .kpi-value.warning {
      color: #f59e0b;
    }

    .info-row {
      display: flex;
      justify-content: space-between;
      padding: 12px 0;
      border-bottom: 1px solid #e2e8f0;
    }

    .info-label {
      color: #64748b;
      font-weight: 500;
    }

    .info-value {
      color: #1e293b;
      font-weight: 600;
    }

    .highlight-box {
      background: #f0f9ff;
      border-left: 4px solid #3b82f6;
      padding: 15px;
      margin: 20px 0;
    }

    .footer {
      margin-top: 50px;
      padding-top: 20px;
      border-top: 2px solid #e2e8f0;
      text-align: center;
      color: #64748b;
      font-size: 12px;
    }

    .disclaimer {
      background: #fef3c7;
      border: 1px solid #fbbf24;
      border-radius: 8px;
      padding: 15px;
      margin: 20px 0;
      font-size: 12px;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 15px;
    }

    th, td {
      padding: 10px;
      text-align: left;
      border-bottom: 1px solid #e2e8f0;
    }

    th {
      background: #f8fafc;
      font-weight: 600;
      color: #475569;
      font-size: 14px;
    }

    td {
      font-size: 14px;
    }

    @media print {
      body {
        padding: 20px;
      }

      .no-print {
        display: none;
      }

      .section {
        page-break-inside: avoid;
      }
    }
  </style>
</head>
<body>
  <!-- Header -->
  <div class="header">
    <div class="logo">🏡 TESEO - Simulador de Crédito</div>
    <div class="subtitle">Análisis Completo de Financiamiento</div>
    <div class="subtitle" style="margin-top: 10px; font-weight: 600;">
      ${formData.nombreCliente || 'Cliente'} | ${formatDate()}
    </div>
  </div>

  <!-- KPIs Principales -->
  <div class="section">
    <div class="section-title">📊 Resultados Principales</div>
    <div class="kpi-grid">
      <div class="kpi-card">
        <div class="kpi-label">Pago ${formData.frecuenciaPago}</div>
        <div class="kpi-value success">${formatCurrency(resultado.calculoFinanciero.pagoPeriodicoPrincipal)}</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Tasa de Interés Anual</div>
        <div class="kpi-value">${(resultado.evaluacionRiesgo.tasaInteres * 100).toFixed(2)}%</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Nivel de Riesgo</div>
        <div class="kpi-value ${resultado.evaluacionRiesgo.nivelRiesgo.includes('Mínimo') || resultado.evaluacionRiesgo.nivelRiesgo.includes('Bajo') ? 'success' : 'warning'}">
          ${resultado.evaluacionRiesgo.nivelRiesgo}
        </div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Puntaje Total</div>
        <div class="kpi-value">${resultado.evaluacionRiesgo.puntajeTotal} pts</div>
      </div>
    </div>
  </div>

  <!-- Desglose Financiero -->
  <div class="section">
    <div class="section-title">💰 Desglose Financiero</div>
    <div class="info-row">
      <span class="info-label">Precio del Terreno</span>
      <span class="info-value">${formatCurrency(resultado.condicionesCredito.precioTerreno)}</span>
    </div>
    <div class="info-row">
      <span class="info-label">Enganche (${(resultado.condicionesCredito.porcentajeEnganche * 100).toFixed(0)}%)</span>
      <span class="info-value" style="color: #10b981">${formatCurrency(resultado.condicionesCredito.valorEnganche)}</span>
    </div>
    <div class="info-row">
      <span class="info-label">Monto del Préstamo</span>
      <span class="info-value" style="color: #3b82f6">${formatCurrency(resultado.condicionesCredito.montoPrestamo)}</span>
    </div>
    <div class="info-row">
      <span class="info-label">Número de Pagos</span>
      <span class="info-value">${resultado.calculoFinanciero.numeroPagos}</span>
    </div>
    <div class="info-row">
      <span class="info-label">Total de Intereses</span>
      <span class="info-value" style="color: #ef4444">${formatCurrency(resultado.calculoFinanciero.totalIntereses)}</span>
    </div>
    <div class="info-row" style="border-top: 2px solid #1e293b; border-bottom: 2px solid #1e293b; margin-top: 10px;">
      <span class="info-label" style="font-weight: 700; color: #1e293b; font-size: 16px;">Total a Pagar</span>
      <span class="info-value" style="font-size: 20px; color: #8b5cf6;">${formatCurrency(resultado.calculoFinanciero.totalPagado)}</span>
    </div>
  </div>

  <!-- Datos del Crédito -->
  <div class="section">
    <div class="section-title">📋 Datos del Crédito</div>
    <table>
      <tr>
        <th>Concepto</th>
        <th>Valor</th>
      </tr>
      <tr>
        <td>Plazo</td>
        <td>${formData.plazoAnios} años</td>
      </tr>
      <tr>
        <td>Frecuencia de Pago</td>
        <td>${formData.frecuenciaPago}</td>
      </tr>
      <tr>
        <td>Tipo de Crédito</td>
        <td>${formData.tipoCredito}</td>
      </tr>
      <tr>
        <td>Zona del Lote</td>
        <td>${formData.zonaLote}</td>
      </tr>
    </table>
  </div>

  <!-- Perfil del Solicitante -->
  <div class="section">
    <div class="section-title">👤 Perfil del Solicitante</div>
    <table>
      <tr>
        <th>Concepto</th>
        <th>Valor</th>
      </tr>
      ${formData.nombreCliente ? `<tr><td>Nombre</td><td>${formData.nombreCliente}</td></tr>` : ''}
      ${formData.telefono ? `<tr><td>Teléfono</td><td>${formData.telefono}</td></tr>` : ''}
      ${formData.email ? `<tr><td>Email</td><td>${formData.email}</td></tr>` : ''}
      ${formData.ciudad ? `<tr><td>Ciudad</td><td>${formData.ciudad}</td></tr>` : ''}
      <tr>
        <td>Rango de Edad</td>
        <td>${formData.rangoEdad}</td>
      </tr>
      <tr>
        <td>Ingresos Mensuales</td>
        <td>${formData.rangoIngresos}</td>
      </tr>
      <tr>
        <td>Comprobabilidad</td>
        <td>${formData.tipoIngreso}</td>
      </tr>
    </table>
  </div>

  <!-- Análisis ROI -->
  ${resultado.analisisROI ? `
  <div class="section">
    <div class="section-title">📈 Análisis de Plusvalía (10 años)</div>
    <div class="highlight-box">
      <p style="font-weight: 600; margin-bottom: 10px;">Proyección de Inversión</p>
      <div class="info-row">
        <span class="info-label">Valor Proyectado</span>
        <span class="info-value" style="color: #10b981;">${formatCurrency(resultado.analisisROI.resumen.valorProyectado10años)}</span>
      </div>
      <div class="info-row">
        <span class="info-label">Ganancia por Plusvalía</span>
        <span class="info-value" style="color: #10b981;">${formatCurrency(resultado.analisisROI.resumen.ganancia10años)}</span>
      </div>
      <div class="info-row">
        <span class="info-label">ROI Anual Promedio</span>
        <span class="info-value">${resultado.analisisROI.metricas.roiAnualPromedio.toFixed(1)}%</span>
      </div>
      <div class="info-row">
        <span class="info-label">Ganancia vs Costo Crédito</span>
        <span class="info-value">${resultado.analisisROI.metricas.gananciaVsCosto.toFixed(1)}x</span>
      </div>
    </div>
  </div>
  ` : ''}

  <!-- Disclaimer -->
  <div class="disclaimer">
    <strong>⚠️ Importante:</strong> Este análisis es una simulación basada en los datos proporcionados.
    Las tasas y condiciones finales pueden variar según la evaluación crediticia completa.
    Los valores de plusvalía son proyecciones basadas en datos históricos del mercado.
  </div>

  <!-- Footer -->
  <div class="footer">
    <p><strong>Simulador de Crédito - Terrenos Tulancingo</strong></p>
    <p>Modelo de Riesgo v${resultado.versionModelo || '1.0'} | ${resultado.fechaSimulacion}</p>
    <p style="margin-top: 10px;">
      ${formData.agenteInmobiliario ? `Agente: ${formData.agenteInmobiliario}` : 'TESEO Real Estate Solutions'}
    </p>
    <p style="margin-top: 20px; color: #94a3b8; font-size: 10px;">
      Este documento es confidencial y está destinado únicamente para ${formData.nombreCliente || 'el cliente'}.
    </p>
  </div>

  <script>
    window.onload = function() {
      window.print();
    }
  </script>
</body>
</html>
    `

    printWindow.document.write(htmlContent)
    printWindow.document.close()

    // Track documento descargado
    trackDocumentoDescargado(resultado.folio, 'pdf')
  }

  return (
    <div className="dashboard-panel">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold text-white flex items-center">
            <FileText className="text-warning-400 mr-2" size={24} />
            Exportar Análisis
          </h3>
          <p className="text-sm text-industrial-400 mt-1">
            Descarga o imprime tu análisis completo
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        <motion.button
          onClick={generatePDF}
          className="card-glass-strong p-6 transition-all hover:border-warning-500/50 border border-industrial-600"
          whileHover={{ y: -4 }}
          whileTap={{ scale: 0.98 }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-14 h-14 bg-warning-500/20 rounded-full flex items-center justify-center">
                <Download className="text-warning-400" size={28} />
              </div>
              <div className="text-left">
                <h4 className="text-white font-semibold text-lg mb-1">Generar PDF</h4>
                <p className="text-sm text-industrial-400">Análisis completo con todos los detalles</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs text-industrial-500 mb-1">Incluye:</p>
              <p className="text-xs text-industrial-400">✓ Desglose financiero</p>
              <p className="text-xs text-industrial-400">✓ Análisis de riesgo</p>
              <p className="text-xs text-industrial-400">✓ Proyección ROI</p>
            </div>
          </div>
        </motion.button>

        <div className="bg-teseo-500/10 border border-teseo-500/20 rounded-lg p-4">
          <p className="text-xs text-teseo-300">
            <strong>💡 Tip:</strong> El PDF se abrirá en una nueva ventana.
            Puedes guardar o imprimir el documento para tus registros.
          </p>
        </div>
      </div>
    </div>
  )
}
