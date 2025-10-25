/**
 * Barra de Navegación Principal
 * Header con logo, navegación y perfil de usuario
 */

import { motion } from 'framer-motion'
import { Home, History, Calculator, LogOut, User, Menu, X, FileText } from 'lucide-react'
import { useState } from 'react'

export default function Navbar({ currentView, onNavigate, currentUser, onLogout }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'simulator', label: 'Simulador', icon: Calculator },
    { id: 'solicitudes', label: 'Solicitudes', icon: FileText },
    { id: 'history', label: 'Historial', icon: History },
  ]

  return (
    <nav className="bg-industrial-900/95 backdrop-blur-lg border-b border-industrial-700 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            onClick={() => onNavigate(currentUser ? 'dashboard' : 'landing')}
            className="flex items-center gap-3 hover:opacity-80 transition-opacity"
          >
            <img
              src="/logo-datalpine.png"
              alt="Datalpine Logo"
              className="h-10 w-auto"
            />
            <div className="hidden sm:block">
              <h1 className="text-white font-bold text-lg">Datalpine</h1>
              <p className="text-industrial-400 text-xs">by Teseo Data Lab</p>
            </div>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-2">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = currentView === item.id

              return (
                <motion.button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`
                    px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-semibold transition-all
                    ${isActive
                      ? 'bg-teseo-500/20 text-teseo-400 border border-teseo-500/50'
                      : 'text-industrial-300 hover:bg-industrial-800 hover:text-white'
                    }
                  `}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Icon size={18} />
                  <span>{item.label}</span>
                </motion.button>
              )
            })}
          </div>

          {/* User Menu */}
          <div className="hidden md:flex items-center gap-3">
            {currentUser ? (
              <>
                <div className="text-right">
                  <p className="text-white text-sm font-semibold">{currentUser.nombre}</p>
                  <p className="text-industrial-400 text-xs">{currentUser.rol}</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-teseo-500/20 flex items-center justify-center border border-teseo-500/50">
                  <User className="text-teseo-400" size={20} />
                </div>
                <motion.button
                  onClick={onLogout}
                  className="p-2 text-industrial-400 hover:text-danger-400 transition-colors"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  title="Cerrar Sesión"
                >
                  <LogOut size={20} />
                </motion.button>
              </>
            ) : (
              <motion.button
                onClick={onLogout}
                className="btn-primary text-sm"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Iniciar Sesión
              </motion.button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-industrial-300 hover:text-white"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <motion.div
            className="md:hidden pb-4 space-y-2"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = currentView === item.id

              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onNavigate(item.id)
                    setMobileMenuOpen(false)
                  }}
                  className={`
                    w-full px-4 py-3 rounded-lg flex items-center gap-3 text-sm font-semibold transition-all
                    ${isActive
                      ? 'bg-teseo-500/20 text-teseo-400 border border-teseo-500/50'
                      : 'text-industrial-300 hover:bg-industrial-800'
                    }
                  `}
                >
                  <Icon size={18} />
                  <span>{item.label}</span>
                </button>
              )
            })}

            {currentUser && (
              <div className="pt-4 border-t border-industrial-700">
                <div className="px-4 py-2 text-industrial-300 text-sm">
                  <p className="text-white font-semibold">{currentUser.nombre}</p>
                  <p className="text-xs">{currentUser.rol}</p>
                </div>
                <button
                  onClick={() => {
                    onLogout()
                    setMobileMenuOpen(false)
                  }}
                  className="w-full px-4 py-3 rounded-lg flex items-center gap-3 text-sm font-semibold text-danger-400 hover:bg-danger-500/10 transition-colors"
                >
                  <LogOut size={18} />
                  <span>Cerrar Sesión</span>
                </button>
              </div>
            )}
          </motion.div>
        )}
      </div>
    </nav>
  )
}
