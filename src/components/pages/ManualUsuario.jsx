/**
 * ManualUsuario - Manual Completo de Usuario
 * Documentación detallada sobre cómo usar Datalpine
 */

import { useEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import {
  ArrowLeft, Book, Map, Settings, BarChart3, FileText,
  Download, Users, CreditCard, TrendingUp, AlertCircle,
  CheckCircle, Info, Lightbulb, Play
} from 'lucide-react'

export default function ManualUsuario({ onNavigate }) {
  // Scroll al inicio cuando se carga la página
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])
  const secciones = [
    {
      id: 'introduccion',
      titulo: 'Introducción',
      icon: Book,
      contenido: [
        {
          subtitulo: '¿Qué es Datalpine?',
          texto: 'Datalpine es un simulador financiero profesional diseñado específicamente para desarrollos inmobiliarios en México. Permite crear simulaciones de crédito completas en menos de 15 minutos, generando análisis financiero detallado, evaluación de riesgo y documentos profesionales listos para presentar a clientes.'
        },
        {
          subtitulo: 'Beneficios Clave',
          lista: [
            'Ahorra 99.8% del tiempo vs. métodos tradicionales (160 horas → 15 minutos)',
            'Análisis de riesgo crediticio propietario diseñado para México',
            'Documentos PDF profesionales con branding personalizado',
            'Cálculos precisos de ROI, TIR y flujos de efectivo',
            'Integración con FOVISSSTE, IMSS e INFONAVIT'
          ]
        },
        {
          subtitulo: 'Casos de Uso',
          lista: [
            'Desarrolladores inmobiliarios que venden terrenos y casas',
            'Constructores de torres y departamentos',
            'Asesores financieros inmobiliarios',
            'Equipos de ventas que necesitan cotizaciones rápidas'
          ]
        }
      ]
    },
    {
      id: 'primeros-pasos',
      titulo: 'Primeros Pasos',
      icon: Play,
      contenido: [
        {
          subtitulo: '1. Registro y Acceso',
          texto: 'Después de contratar tu plan, recibirás un email con tus credenciales de acceso en las siguientes 48 horas. El equipo de Datalpine configurará tu cuenta con tu branding personalizado.',
          pasos: [
            'Revisa tu email de bienvenida',
            'Haz click en el link de activación',
            'Ingresa con tu usuario y contraseña',
            'Completa tu perfil de empresa'
          ]
        },
        {
          subtitulo: '2. Configuración Inicial',
          texto: 'Antes de crear tu primera simulación, asegúrate de:',
          pasos: [
            'Subir el logo de tu empresa (formato PNG, máx 2MB)',
            'Configurar colores de marca (opcional)',
            'Revisar información de contacto',
            'Verificar datos fiscales para documentos'
          ]
        },
        {
          subtitulo: '3. Dashboard Principal',
          texto: 'Una vez dentro, verás el dashboard con acceso a:',
          lista: [
            'Nuevo Simulador: Crear una nueva simulación',
            'Historial: Ver simulaciones anteriores',
            'Solicitudes: Gestionar solicitudes de crédito',
            'Configuración: Ajustar preferencias'
          ]
        }
      ]
    },
    {
      id: 'crear-simulacion',
      titulo: 'Crear una Simulación',
      icon: Settings,
      imagen: '/screenshots/imagen1.png',
      contenido: [
        {
          subtitulo: 'Paso 1: Seleccionar Lote',
          texto: 'El mapa interactivo muestra todos los lotes disponibles de tu desarrollo:',
          imagen: '/screenshots/imagen1.png',
          pasos: [
            'Explora el mapa con zoom y desplazamiento',
            'Haz click en un lote para ver detalles',
            'Revisa: Precio, Área (m²), Zona, Estado',
            'Click en "Seleccionar Lote" para continuar'
          ],
          tips: [
            'Los lotes vendidos aparecen en rojo y no se pueden seleccionar',
            'Los lotes disponibles están en verde',
            'Puedes comparar hasta 3 lotes simultáneamente'
          ]
        },
        {
          subtitulo: 'Paso 2: Configurar Crédito',
          texto: 'Define los parámetros del crédito con controles intuitivos:',
          imagen: '/screenshots/imagen2.png',
          parametros: [
            {
              nombre: 'Enganche',
              descripcion: 'Porcentaje inicial (5% - 50%)',
              ejemplo: '20% de $650,000 = $130,000'
            },
            {
              nombre: 'Plazo',
              descripcion: 'Duración del crédito (1-30 años)',
              ejemplo: '3 años = 36 meses'
            },
            {
              nombre: 'Frecuencia',
              descripcion: 'Periodicidad de pagos',
              ejemplo: 'Mensual, Quincenal, Semanal'
            },
            {
              nombre: 'Tasa de Interés',
              descripcion: 'Tasa anual (8% - 15%)',
              ejemplo: '12.17% (promedio mercado)'
            },
            {
              nombre: 'Tipo de Crédito',
              descripcion: 'Institución crediticia',
              ejemplo: 'FOVISSSTE, IMSS, INFONAVIT, De la empresa'
            }
          ],
          tips: [
            'Usa los sliders para ajustar valores rápidamente',
            'Los cambios se reflejan en tiempo real',
            'Puedes guardar configuraciones frecuentes como plantillas'
          ]
        }
      ]
    },
    {
      id: 'entender-resultados',
      titulo: 'Entender los Resultados',
      icon: BarChart3,
      imagen: '/screenshots/imagen 3.png',
      contenido: [
        {
          subtitulo: 'Dashboard de Resultados',
          texto: 'El dashboard muestra un análisis financiero completo:',
          metricas: [
            {
              nombre: 'ROI (Return on Investment)',
              descripcion: 'Retorno de inversión proyectado',
              ejemplo: '15.8%',
              interpretacion: 'Por cada $100 invertidos, recuperas $115.80'
            },
            {
              nombre: 'TIR (Tasa Interna de Retorno)',
              descripcion: 'Rentabilidad del proyecto',
              ejemplo: '12.4%',
              interpretacion: 'Tasa de descuento que hace el VPN = 0'
            },
            {
              nombre: 'Flujo de Efectivo',
              descripcion: 'Entradas y salidas mensuales',
              ejemplo: '$45,000/mes',
              interpretacion: 'Liquidez disponible cada periodo'
            },
            {
              nombre: 'Score de Riesgo',
              descripcion: 'Evaluación crediticia (Bajo, Medio, Alto)',
              ejemplo: 'Medio',
              interpretacion: 'Cliente con perfil crediticio aceptable'
            }
          ],
          tips: [
            'ROI > 10% generalmente indica un buen negocio',
            'TIR debe ser mayor al costo de capital',
            'Flujo positivo indica solvencia mensual'
          ]
        },
        {
          subtitulo: 'Tabla de Amortización',
          texto: 'Desglose mensual completo del crédito:',
          imagen: '/screenshots/4.5 Tabla de amortizaciones.png',
          columnas: [
            'Mes: Número del periodo',
            'Pago: Monto total mensual',
            'Principal: Abono al capital',
            'Intereses: Costo del crédito',
            'Balance: Saldo pendiente'
          ],
          tips: [
            'Los primeros meses pagan más intereses',
            'El principal aumenta conforme avanza el plazo',
            'Puedes descargar la tabla en Excel o PDF'
          ]
        }
      ]
    },
    {
      id: 'documentos',
      titulo: 'Generar Documentos',
      icon: FileText,
      imagen: '/screenshots/imagen 5.png',
      contenido: [
        {
          subtitulo: 'PDF Profesional',
          texto: 'Cada simulación genera un PDF completo que incluye:',
          imagen: '/screenshots/imagen 5.png',
          secciones: [
            'Portada con tu branding y logo',
            'Información del terreno seleccionado',
            'Condiciones del crédito configuradas',
            'Resumen financiero (pago mensual, total, intereses)',
            'Métricas de ROI y TIR',
            'Tabla de amortización completa',
            'Score de riesgo y recomendaciones',
            'Información de contacto y notas legales'
          ]
        },
        {
          subtitulo: 'Descargar y Compartir',
          pasos: [
            'Click en botón "Descargar PDF"',
            'El documento se genera en 2-3 segundos',
            'Se abre automáticamente en una nueva pestaña',
            'Guarda o comparte directamente con tu cliente'
          ],
          tips: [
            'El PDF incluye tu logo y colores de marca',
            'Puedes agregar notas personalizadas antes de descargar',
            'El documento es legal y puede usarse para solicitudes formales'
          ]
        }
      ]
    },
    {
      id: 'historial',
      titulo: 'Historial y Seguimiento',
      icon: Users,
      imagen: '/screenshots/Captura de pantalla 2025-7 Historial y Status de Solicitud,.png',
      contenido: [
        {
          subtitulo: 'Gestión de Simulaciones',
          texto: 'Todas tus simulaciones se guardan automáticamente en el historial:',
          funciones: [
            'Ver: Revisar simulaciones anteriores',
            'Editar: Modificar parámetros y recalcular',
            'Duplicar: Crear copia para variaciones',
            'Exportar: Descargar PDF nuevamente',
            'Eliminar: Borrar simulaciones antiguas'
          ]
        },
        {
          subtitulo: 'Estados de Solicitud',
          estados: [
            { nombre: 'Pendiente', color: 'warning', descripcion: 'Simulación creada, esperando revisión' },
            { nombre: 'En Proceso', color: 'tech', descripcion: 'Cliente revisando documentos' },
            { nombre: 'Aprobada', color: 'success', descripcion: 'Crédito aprobado y en trámite' },
            { nombre: 'Rechazada', color: 'danger', descripcion: 'Solicitud no procedió' }
          ]
        },
        {
          subtitulo: 'Filtros y Búsqueda',
          opciones: [
            'Por fecha de creación',
            'Por estado de solicitud',
            'Por lote o proyecto',
            'Por rango de precio',
            'Por nombre de cliente'
          ]
        }
      ]
    },
    {
      id: 'tips',
      titulo: 'Tips y Mejores Prácticas',
      icon: Lightbulb,
      contenido: [
        {
          subtitulo: 'Para Maximizar Conversión',
          tips: [
            'Muestra el simulador en tu sala de ventas en una tablet',
            'Crea la simulación frente al cliente para mayor transparencia',
            'Prepara 2-3 opciones de plazo para comparar',
            'Destaca el score de riesgo si es favorable',
            'Entrega el PDF inmediatamente al finalizar la visita'
          ]
        },
        {
          subtitulo: 'Para Análisis Más Precisos',
          tips: [
            'Verifica que los datos del terreno estén actualizados',
            'Usa tasas de interés realistas del mercado actual',
            'Considera el perfil crediticio real del cliente',
            'Revisa la capacidad de pago mensual (max 30% ingreso)',
            'Compara contra desarrollos similares en la zona'
          ]
        },
        {
          subtitulo: 'Para Agilizar Proceso',
          tips: [
            'Guarda plantillas de configuraciones frecuentes',
            'Prepara PDFs de lotes populares con anticipación',
            'Usa la función de duplicar para variaciones rápidas',
            'Mantén actualizado el inventario de lotes',
            'Capacita a todo tu equipo de ventas'
          ]
        }
      ]
    },
    {
      id: 'soporte',
      titulo: 'Soporte y Ayuda',
      icon: AlertCircle,
      contenido: [
        {
          subtitulo: 'Canales de Soporte',
          canales: [
            {
              nombre: 'Email',
              contacto: 'soporte@datalpine.mx',
              tiempo: 'Respuesta en 24 horas',
              para: 'Dudas técnicas y problemas'
            },
            {
              nombre: 'WhatsApp',
              contacto: '+52 1 55 1234 5678',
              tiempo: 'Respuesta en 2-4 horas',
              para: 'Consultas rápidas'
            },
            {
              nombre: 'Video Llamada',
              contacto: 'Agenda en soporte@datalpine.mx',
              tiempo: 'Sessions de 30 min',
              para: 'Capacitación y onboarding'
            }
          ]
        },
        {
          subtitulo: 'Preguntas Frecuentes',
          faqs: [
            {
              pregunta: '¿Puedo cambiar de plan después?',
              respuesta: 'Sí, puedes actualizar a un tier superior en cualquier momento. La diferencia se prorratea.'
            },
            {
              pregunta: '¿Cuántas simulaciones puedo hacer?',
              respuesta: 'Simulaciones ilimitadas en todos los planes. Sin restricciones.'
            },
            {
              pregunta: '¿Se guardan los datos de mis clientes?',
              respuesta: 'Solo guardamos información anónima. Los datos personales se manejan con estricta confidencialidad.'
            },
            {
              pregunta: '¿Funciona offline?',
              respuesta: 'Requiere conexión a internet para generar simulaciones y PDFs. Las simulaciones guardadas se pueden ver offline.'
            }
          ]
        }
      ]
    }
  ]

  return (
    <>
      <Helmet>
        <title>Manual de Usuario - Simulador Financiero Inmobiliario | Datalpine</title>
        <meta name="description" content="Guía completa para usar el simulador financiero inmobiliario de Datalpine. Aprende a crear simulaciones de crédito, analizar riesgo crediticio y generar reportes profesionales en 15 minutos." />
        <link rel="canonical" href="https://datalpine.mx/manual-usuario" />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-br from-industrial-900 via-industrial-800 to-industrial-900 industrial-grid py-12 px-4">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <motion.div
            className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <button
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-2 text-industrial-300 hover:text-white transition-colors mb-6"
          >
            <ArrowLeft size={20} />
            <span>Volver al Inicio</span>
          </button>

          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 rounded-2xl bg-teseo-500/20 border-2 border-teseo-500/50 flex items-center justify-center">
              <Book className="text-teseo-400" size={32} />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-white">
                Manual de Usuario
              </h1>
              <p className="text-lg text-industrial-300 mt-2">
                Guía completa para usar Datalpine
              </p>
            </div>
          </div>
        </motion.div>

        {/* Índice */}
        <motion.div
          className="card-glass-strong p-6 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h2 className="text-xl font-bold text-white mb-4">Índice de Contenidos</h2>
          <div className="grid md:grid-cols-2 gap-3">
            {secciones.map((seccion, index) => {
              const Icon = seccion.icon
              return (
                <a
                  key={seccion.id}
                  href={`#${seccion.id}`}
                  className="flex items-center gap-3 p-3 bg-industrial-800/50 rounded-lg hover:bg-industrial-700/50 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-lg bg-teseo-500/20 flex items-center justify-center group-hover:bg-teseo-500/30 transition-colors">
                    <Icon className="text-teseo-400" size={20} />
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">{index + 1}. {seccion.titulo}</p>
                  </div>
                </a>
              )
            })}
          </div>
        </motion.div>

        {/* Secciones */}
        {secciones.map((seccion, sectionIndex) => {
          const Icon = seccion.icon
          return (
            <motion.section
              key={seccion.id}
              id={seccion.id}
              className="mb-16 scroll-mt-24"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <div className="card-glass-strong p-8">
                {/* Header de Sección */}
                <div className="flex items-center gap-4 mb-8 pb-6 border-b border-industrial-700">
                  <div className="w-14 h-14 rounded-xl bg-teseo-500/20 border-2 border-teseo-500/50 flex items-center justify-center">
                    <Icon className="text-teseo-400" size={28} />
                  </div>
                  <div>
                    <p className="text-sm text-industrial-400 font-semibold">Sección {sectionIndex + 1}</p>
                    <h2 className="text-3xl font-bold text-white">{seccion.titulo}</h2>
                  </div>
                </div>

                {/* Contenido */}
                <div className="space-y-8">
                  {seccion.contenido.map((bloque, bloqueIndex) => (
                    <div key={bloqueIndex}>
                      {bloque.subtitulo && (
                        <h3 className="text-xl font-bold text-white mb-4">{bloque.subtitulo}</h3>
                      )}

                      {bloque.texto && (
                        <p className="text-industrial-300 leading-relaxed mb-4">{bloque.texto}</p>
                      )}

                      {bloque.imagen && (
                        <div className="my-6 rounded-xl overflow-hidden border-2 border-industrial-700">
                          <img
                            src={bloque.imagen}
                            alt={bloque.subtitulo}
                            className="w-full"
                            onError={(e) => e.currentTarget.style.display = 'none'}
                          />
                        </div>
                      )}

                      {bloque.lista && (
                        <ul className="space-y-2 mb-4">
                          {bloque.lista.map((item, i) => (
                            <li key={i} className="flex items-start gap-3 text-industrial-300">
                              <CheckCircle className="text-success-400 flex-shrink-0 mt-0.5" size={16} />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {bloque.pasos && (
                        <ol className="space-y-3 mb-4">
                          {bloque.pasos.map((paso, i) => (
                            <li key={i} className="flex items-start gap-3">
                              <div className="w-6 h-6 rounded-full bg-teseo-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                                <span className="text-teseo-400 text-sm font-bold">{i + 1}</span>
                              </div>
                              <span className="text-industrial-300">{paso}</span>
                            </li>
                          ))}
                        </ol>
                      )}

                      {bloque.tips && (
                        <div className="bg-warning-500/10 border border-warning-500/30 rounded-lg p-4 mb-4">
                          <p className="text-sm font-semibold text-white mb-2 flex items-center gap-2">
                            <Lightbulb className="text-warning-400" size={16} />
                            Tips:
                          </p>
                          <ul className="space-y-1">
                            {bloque.tips.map((tip, i) => (
                              <li key={i} className="text-sm text-industrial-300 flex items-start gap-2">
                                <span className="text-warning-400">•</span>
                                <span>{tip}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {bloque.parametros && (
                        <div className="grid gap-4 mb-4">
                          {bloque.parametros.map((param, i) => (
                            <div key={i} className="bg-industrial-800/50 rounded-lg p-4">
                              <h4 className="text-white font-semibold mb-1">{param.nombre}</h4>
                              <p className="text-sm text-industrial-400 mb-2">{param.descripcion}</p>
                              <p className="text-sm text-teseo-400">
                                <span className="text-industrial-500">Ejemplo:</span> {param.ejemplo}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}

                      {bloque.metricas && (
                        <div className="grid gap-4 mb-4">
                          {bloque.metricas.map((metrica, i) => (
                            <div key={i} className="bg-industrial-800/50 rounded-lg p-4">
                              <div className="flex items-center justify-between mb-2">
                                <h4 className="text-white font-semibold">{metrica.nombre}</h4>
                                <span className="text-2xl font-bold text-teseo-400">{metrica.ejemplo}</span>
                              </div>
                              <p className="text-sm text-industrial-400 mb-2">{metrica.descripcion}</p>
                              <p className="text-sm text-success-400">
                                💡 {metrica.interpretacion}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}

                      {bloque.columnas && (
                        <div className="bg-industrial-800/30 rounded-lg p-4 mb-4">
                          <ul className="space-y-2">
                            {bloque.columnas.map((col, i) => (
                              <li key={i} className="flex items-start gap-2 text-sm text-industrial-300">
                                <Info className="text-tech-400 flex-shrink-0 mt-0.5" size={14} />
                                <span>{col}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {bloque.secciones && (
                        <ul className="space-y-2 mb-4">
                          {bloque.secciones.map((sec, i) => (
                            <li key={i} className="flex items-start gap-3 text-industrial-300">
                              <CheckCircle className="text-teseo-400 flex-shrink-0 mt-0.5" size={16} />
                              <span>{sec}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {bloque.funciones && (
                        <div className="grid md:grid-cols-2 gap-3 mb-4">
                          {bloque.funciones.map((func, i) => (
                            <div key={i} className="bg-industrial-800/50 rounded-lg p-3">
                              <p className="text-white font-semibold text-sm">{func}</p>
                            </div>
                          ))}
                        </div>
                      )}

                      {bloque.estados && (
                        <div className="grid gap-3 mb-4">
                          {bloque.estados.map((estado, i) => (
                            <div key={i} className={`bg-${estado.color}-500/10 border border-${estado.color}-500/30 rounded-lg p-4`}>
                              <div className="flex items-center gap-2 mb-1">
                                <div className={`w-2 h-2 rounded-full bg-${estado.color}-400`} />
                                <h4 className="text-white font-semibold">{estado.nombre}</h4>
                              </div>
                              <p className="text-sm text-industrial-300">{estado.descripcion}</p>
                            </div>
                          ))}
                        </div>
                      )}

                      {bloque.opciones && (
                        <ul className="grid md:grid-cols-2 gap-2 mb-4">
                          {bloque.opciones.map((opcion, i) => (
                            <li key={i} className="flex items-center gap-2 text-sm text-industrial-300 bg-industrial-800/30 rounded p-2">
                              <CheckCircle className="text-tech-400 flex-shrink-0" size={14} />
                              <span>{opcion}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {bloque.canales && (
                        <div className="grid gap-4 mb-4">
                          {bloque.canales.map((canal, i) => (
                            <div key={i} className="bg-industrial-800/50 rounded-lg p-4">
                              <h4 className="text-white font-semibold mb-2">{canal.nombre}</h4>
                              <p className="text-teseo-400 font-mono text-sm mb-1">{canal.contacto}</p>
                              <p className="text-xs text-industrial-400 mb-1">⏱️ {canal.tiempo}</p>
                              <p className="text-sm text-industrial-300">📌 {canal.para}</p>
                            </div>
                          ))}
                        </div>
                      )}

                      {bloque.faqs && (
                        <div className="space-y-4 mb-4">
                          {bloque.faqs.map((faq, i) => (
                            <div key={i} className="bg-industrial-800/30 rounded-lg p-4">
                              <h4 className="text-white font-semibold mb-2 flex items-start gap-2">
                                <AlertCircle className="text-warning-400 flex-shrink-0 mt-0.5" size={16} />
                                {faq.pregunta}
                              </h4>
                              <p className="text-sm text-industrial-300 pl-6">{faq.respuesta}</p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </motion.section>
          )
        })}

        {/* Footer CTA */}
        <motion.div
          className="card-glass-strong p-8 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold text-white mb-3">
            ¿Necesitas Más Ayuda?
          </h3>
          <p className="text-industrial-300 mb-6">
            Nuestro equipo de soporte está listo para asistirte
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="mailto:soporte@datalpine.mx"
              className="btn-primary py-3 px-6 inline-flex items-center gap-2"
            >
              Contactar Soporte
            </a>
            <button
              onClick={() => onNavigate('home')}
              className="btn-secondary py-3 px-6"
            >
              Volver al Inicio
            </button>
          </div>
        </motion.div>
      </div>
    </div>
    </>
  )
}
