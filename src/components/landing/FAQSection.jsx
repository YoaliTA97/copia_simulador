/**
 * FAQSection - Preguntas Frecuentes
 * Accordion con 10 preguntas optimizado para SEO
 */

import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, HelpCircle } from 'lucide-react'
import { useState } from 'react'

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null)

  const faqs = [
    {
      question: "¿Qué es el Simulador Financiero Datalpine?",
      answer: "Es una herramienta profesional que permite a desarrolladores inmobiliarios analizar la viabilidad financiera de proyectos de terrenos, casas y torres en solo 15 minutos. Incluye modelo de riesgo crediticio, proyecciones de ROI, análisis de plusvalía y documentos PDF profesionales."
    },
    {
      question: "¿Cómo funciona el modelo de pricing?",
      answer: "Usamos un modelo híbrido: costo base + costo por unidad. Por ejemplo, para terrenos: Tier 1 (1-30 unidades) = $20,000 MXN base + $400 por unidad. Para 30 terrenos serían $32,000 MXN de pago único. No hay suscripciones mensuales."
    },
    {
      question: "¿Cuánto tiempo toma generar una simulación?",
      answer: "El wizard completo toma aproximadamente 15 minutos. Ingresas datos del terreno, perfil del cliente, y obtienes un dashboard completo con 18 componentes de análisis financiero más un documento PDF profesional listo para imprimir."
    },
    {
      question: "¿Incluye el análisis de riesgo crediticio?",
      answer: "Sí, incluimos un modelo de riesgo propietario con 8 factores evaluados: edad, ingresos, comprobabilidad, plazo, enganche, zona del lote, tipo de crédito y código postal. El sistema genera 5 niveles de riesgo con tasas de interés dinámicas."
    },
    {
      question: "¿Puedo usar la herramienta para múltiples proyectos?",
      answer: "Sí, cada pago es por proyecto individual. Si tienes 3 desarrollos diferentes, pagarías por cada uno según el número de unidades. Ofrecemos descuentos para clientes recurrentes."
    },
    {
      question: "¿Qué diferencia hay entre Terrenos y Torres en el pricing?",
      answer: "Las torres y departamentos tienen una complejidad mayor (elevadores, amenidades, estacionamientos), por lo que el pricing es aproximadamente 50% más alto. Tier 1 Torres: $30,000 base + $500/unidad vs Terrenos: $20,000 base + $400/unidad."
    },
    {
      question: "¿Ofrecen garantía de satisfacción?",
      answer: "Sí, ofrecemos garantía de 30 días. Si no estás satisfecho con los resultados del simulador, te reembolsamos el 100% del pago. Además, los primeros 10 clientes reciben 15% de descuento como early adopters."
    },
    {
      question: "¿Cómo se compara con contratar una consultoría tradicional?",
      answer: "Las consultorías tradicionales cobran entre $50,000 y $300,000 MXN y tardan 4-8 semanas. Nuestro simulador cuesta entre $32,000 y $90,000 MXN (según proyecto) y toma 15 minutos. Ahorras 68-73% del costo y 300x el tiempo."
    },
    {
      question: "¿Qué incluye el documento PDF generado?",
      answer: "El PDF incluye: información del cliente, datos del terreno, condiciones del crédito, resumen financiero completo, evaluación de riesgo, perfil del solicitante, términos y condiciones, y timeline de historial si es una simulación guardada. Todo con branding profesional listo para presentar a clientes."
    },
    {
      question: "¿Necesito instalar software o es web-based?",
      answer: "Es 100% web-based. Solo necesitas un navegador moderno (Chrome, Firefox, Safari, Edge). Funciona en desktop, tablet y móvil. Tus simulaciones se guardan automáticamente y puedes acceder desde cualquier dispositivo."
    }
  ]

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="py-20 px-4 bg-industrial-900/50 relative overflow-hidden" id="faq">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-teseo-500/10 border border-teseo-500/30 rounded-full mb-4">
            <HelpCircle className="text-teseo-400" size={20} />
            <span className="text-teseo-400 text-sm font-semibold">Preguntas Frecuentes</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            ¿Tienes <span className="glow-text">dudas</span>?
          </h2>
          <p className="text-xl text-industrial-300">
            Respuestas a las preguntas más comunes sobre el simulador
          </p>
        </motion.div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              className="card-glass-strong overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full p-6 flex items-center justify-between gap-4 text-left hover:bg-industrial-800/30 transition-colors"
              >
                <span className="font-semibold text-white text-lg">
                  {faq.question}
                </span>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown className="text-teseo-400 flex-shrink-0" size={24} />
                </motion.div>
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-6">
                      <p className="text-industrial-300 leading-relaxed border-t border-industrial-700 pt-4">
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* CTA después de FAQ */}
        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <p className="text-industrial-300 mb-4">
            ¿No encontraste tu respuesta?
          </p>
          <button className="btn-secondary py-3 px-6">
            Contactar Soporte
          </button>
        </motion.div>
      </div>

      {/* Background decoration */}
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-teseo-500/5 rounded-full blur-3xl -z-10" />
    </section>
  )
}
