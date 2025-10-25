/**
 * Footer - Datalpine / Teseo Data Lab
 * Estructura híbrida: Datalpine (marca) + Teseo Data Lab (legal)
 */

import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Clock, Facebook, Linkedin, Shield } from 'lucide-react'

export default function Footer({ onNavigate }) {
  const currentYear = new Date().getFullYear()

  const legalLinks = [
    { name: 'Términos y Condiciones', view: 'terminos' },
    { name: 'Aviso de Privacidad', view: 'aviso-privacidad' },
    { name: 'Políticas de Uso', view: 'politicas-uso' }
  ]

  const productLinks = [
    // { name: 'Inicio', view: 'home' }, // ELIMINADO - Ya no existe HomePage
    { name: 'Simulador', view: 'simulador' },
    // { name: 'Servicios de Consultoría', view: 'services' }, // ELIMINADO
    // { name: 'Blog', view: 'blog' }, // ELIMINADO - Blog removido
    { name: 'FAQ', href: '#faq' }
  ]

  const resourceLinks = [
    { name: 'Manual de Usuario', view: 'manual-usuario' },
    { name: 'Cómo Usar', href: '#como-usar' },
    { name: 'Cómo Funciona', href: '#como-funciona' }
    // { name: 'Teseo Data Lab', view: 'teseo' } // ELIMINADO
  ]

  const guiasLinks = [
    { name: 'Crédito INFONAVIT', view: 'guia-infonavit-credito-terreno' },
    { name: 'Crédito FOVISSSTE', view: 'guia-fovissste-terreno' },
    { name: 'Cómo Calcular TIR', view: 'guia-tir' },
    { name: 'Cómo Calcular VAN', view: 'guia-van' },
    { name: 'Qué es el DTI', view: 'guia-dti' },
    { name: 'Tabla de Amortización', view: 'guia-tabla-amortizacion' },
    { name: 'Enganche Terreno', view: 'guia-enganche-terreno' },
    { name: 'Mejores Ciudades', view: 'guia-mejores-ciudades-terrenos' },
    { name: 'Mejores Tasas', view: 'guia-tasas-interes-terreno' }
  ]

  return (
    <footer className="bg-industrial-950 border-t border-industrial-800 mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Columna 1: Datalpine (Marca) */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img
                src="/logo-datalpine.png"
                alt="Datalpine Logo"
                className="h-12 w-auto"
              />
            </div>
            <p className="text-industrial-400 text-sm mb-4 leading-relaxed">
              Simulador financiero inmobiliario que reduce tu análisis de 4 semanas a 15 minutos.
              Desarrollado para México.
            </p>

            {/* Redes Sociales Datalpine */}
            <div className="flex gap-3">
              <motion.a
                href="https://www.linkedin.com/company/datalpine/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-industrial-800 flex items-center justify-center text-industrial-400 hover:bg-teseo-500/20 hover:text-teseo-400 transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                aria-label="LinkedIn Datalpine"
              >
                <Linkedin size={18} />
              </motion.a>
              <motion.a
                href="https://www.facebook.com/p/DatAlpine-61552173002247/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-industrial-800 flex items-center justify-center text-industrial-400 hover:bg-teseo-500/20 hover:text-teseo-400 transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                aria-label="Facebook Datalpine"
              >
                <Facebook size={18} />
              </motion.a>
              <motion.a
                href="https://www.instagram.com/datalpine/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-industrial-800 flex items-center justify-center text-industrial-400 hover:bg-teseo-500/20 hover:text-teseo-400 transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                aria-label="Instagram Datalpine"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </motion.a>
            </div>
          </div>

          {/* Columna 2: Contacto Tulancingo */}
          <div>
            <h4 className="text-white font-semibold mb-4 flex items-center gap-2">
              <Phone size={18} className="text-teseo-400" />
              Contacto
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm">
                <MapPin className="text-teseo-400 flex-shrink-0 mt-0.5" size={16} />
                <div className="text-industrial-400">
                  <p className="font-semibold text-white text-xs mb-1">Oficina Tulancingo</p>
                  <p className="leading-snug">
                    Prolongación Francisco Mendoza #7<br />
                    Col. Plan de Ayala, CP 43670<br />
                    Tulancingo de Bravo, Hidalgo
                  </p>
                </div>
              </li>
              <li className="flex items-center gap-2 text-sm">
                <Phone className="text-teseo-400 flex-shrink-0" size={16} />
                <a
                  href="tel:+527713306407"
                  className="text-industrial-400 hover:text-teseo-400 transition-colors"
                >
                  (771) 330-6407
                </a>
              </li>
              <li className="flex items-center gap-2 text-sm">
                <Mail className="text-teseo-400 flex-shrink-0" size={16} />
                <a
                  href="mailto:contacto@datalpine.mx"
                  className="text-industrial-400 hover:text-teseo-400 transition-colors"
                >
                  contacto@datalpine.mx
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm">
                <Clock className="text-teseo-400 flex-shrink-0 mt-0.5" size={16} />
                <div className="text-industrial-400">
                  <p><span className="text-white font-semibold">L-V:</span> 9:00 AM - 6:00 PM</p>
                  <p><span className="text-white font-semibold">Sáb:</span> 9:00 AM - 2:00 PM</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Columna 3: Producto y Recursos */}
          <div>
            <h4 className="text-white font-semibold mb-4">Producto</h4>
            <ul className="space-y-2 mb-6">
              {productLinks.map((link) => (
                <li key={link.name}>
                  {link.view ? (
                    <button
                      onClick={() => onNavigate?.(link.view)}
                      className="text-industrial-400 text-sm hover:text-teseo-400 transition-colors text-left"
                    >
                      {link.name}
                    </button>
                  ) : (
                    <a
                      href={link.href}
                      className="text-industrial-400 text-sm hover:text-teseo-400 transition-colors inline-flex items-center gap-1"
                    >
                      {link.name}
                    </a>
                  )}
                </li>
              ))}
            </ul>

            <h4 className="text-white font-semibold mb-4 text-sm">Recursos</h4>
            <ul className="space-y-2 mb-6">
              {resourceLinks.map((link) => (
                <li key={link.name}>
                  {link.view ? (
                    <button
                      onClick={() => onNavigate?.(link.view)}
                      className="text-industrial-400 text-sm hover:text-teseo-400 transition-colors text-left"
                    >
                      {link.name}
                    </button>
                  ) : (
                    <a
                      href={link.href}
                      className="text-industrial-400 text-sm hover:text-teseo-400 transition-colors inline-flex items-center gap-1"
                    >
                      {link.name}
                    </a>
                  )}
                </li>
              ))}
            </ul>

            <h4 className="text-white font-semibold mb-4 text-sm">Guías Financieras</h4>
            <ul className="space-y-2">
              {guiasLinks.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => onNavigate?.(link.view)}
                    className="text-industrial-400 text-sm hover:text-teseo-400 transition-colors text-left"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>

            {/* CTA secundario */}
            <motion.a
              href="#pricing"
              className="mt-6 inline-flex items-center gap-2 px-4 py-2 bg-teseo-500/10 border border-teseo-500/30 rounded-lg text-teseo-400 text-sm font-semibold hover:bg-teseo-500/20 transition-colors"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Ver Pricing
            </motion.a>
          </div>

          {/* Columna 4: Legal (Teseo Data Lab) */}
          <div>
            <h4 className="text-white font-semibold mb-4 flex items-center gap-2">
              <Shield size={18} className="text-teseo-400" />
              Legal
            </h4>
            <ul className="space-y-2 mb-6">
              {legalLinks.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => onNavigate?.(link.view)}
                    className="text-industrial-400 text-sm hover:text-teseo-400 transition-colors text-left"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>

            {/* Info Legal Teseo */}
            <div className="p-3 bg-industrial-800/30 border border-industrial-700 rounded-lg">
              <p className="text-xs text-industrial-400 leading-relaxed">
                <span className="text-white font-semibold block mb-1">Teseo Data Lab S.A.S. de C.V.</span>
                RFC: TDL2206227UA<br />
                Pachuca de Soto, Hidalgo
              </p>
              <a
                href="mailto:legal@teseodata.com"
                className="text-xs text-teseo-400 hover:text-teseo-300 transition-colors mt-2 inline-block"
              >
                legal@teseodata.com
              </a>

              {/* Redes Sociales Teseo Data Lab */}
              <div className="flex gap-2 mt-3">
                <motion.a
                  href="https://www.linkedin.com/company/teseo-data-center/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-7 h-7 rounded-lg bg-industrial-800 flex items-center justify-center text-industrial-500 hover:bg-industrial-700 hover:text-industrial-300 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label="LinkedIn Teseo Data Lab"
                >
                  <Linkedin size={14} />
                </motion.a>
                <motion.a
                  href="https://www.facebook.com/teseodata"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-7 h-7 rounded-lg bg-industrial-800 flex items-center justify-center text-industrial-500 hover:bg-industrial-700 hover:text-industrial-300 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label="Facebook Teseo Data Lab"
                >
                  <Facebook size={14} />
                </motion.a>
                <motion.a
                  href="https://www.instagram.com/teseo_data/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-7 h-7 rounded-lg bg-industrial-800 flex items-center justify-center text-industrial-500 hover:bg-industrial-700 hover:text-industrial-300 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label="Instagram Teseo Data Lab"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </motion.a>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-industrial-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-industrial-400">
            <div className="text-center md:text-left">
              <p>
                © {currentYear} <span className="text-white font-semibold">Datalpine</span>.
                Todos los derechos reservados.
              </p>
              <p className="text-xs mt-1">
                Desarrollado por <span className="text-teseo-400">Teseo Data Lab</span>
              </p>
            </div>

            <div className="flex items-center gap-6 text-xs">
              <div className="flex items-center gap-2">
                <Shield className="text-success-400" size={14} />
                <span>Datos seguros</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="text-teseo-400" size={14} />
                <span>Hecho en México</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
