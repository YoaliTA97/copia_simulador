/**
 * Pantalla de Login
 * UI de autenticación (sin funcionalidad por ahora)
 */

import { motion } from 'framer-motion'
import { useState } from 'react'
import { Mail, Lock, Eye, EyeOff, LogIn, Home, AlertCircle } from 'lucide-react'

// Base de datos de usuarios (simulada)
const USUARIOS_VALIDOS = [
  {
    id: '1',
    email: 'admin@teseo.com',
    password: 'admin123',
    nombre: 'Administrador TESEO',
    rol: 'Administrador'
  },
  {
    id: '2',
    email: 'asesor@teseo.com',
    password: 'asesor123',
    nombre: 'Juan Pérez González',
    rol: 'Asesor Inmobiliario'
  },
  {
    id: '3',
    email: 'gerente@teseo.com',
    password: 'gerente123',
    nombre: 'María López Hernández',
    rol: 'Gerente de Ventas'
  }
]

export default function LoginScreen({ onLogin }) {
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })

  // Debug: confirmar que el LoginScreen se está renderizando
  console.log('🔐 LoginScreen renderizado')

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    // Validar campos vacíos
    if (!formData.email || !formData.password) {
      setError('Por favor, ingresa tu correo y contraseña')
      setIsLoading(false)
      return
    }

    // Simular delay de autenticación
    setTimeout(() => {
      // Buscar usuario en la base de datos
      const usuario = USUARIOS_VALIDOS.find(
        u => u.email.toLowerCase() === formData.email.toLowerCase() &&
             u.password === formData.password
      )

      if (usuario) {
        // Login exitoso
        const { password, ...usuarioSinPassword } = usuario
        onLogin(usuarioSinPassword)
      } else {
        // Credenciales inválidas
        setError('Correo o contraseña incorrectos')
        setIsLoading(false)
      }
    }, 800)
  }

  const handleDemoLogin = () => {
    setIsLoading(true)
    setTimeout(() => {
      const demoUser = {
        id: '2',
        nombre: 'Juan Pérez González',
        email: 'asesor@teseo.com',
        rol: 'Asesor Inmobiliario'
      }
      onLogin(demoUser)
    }, 500)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-industrial-900 via-industrial-800 to-industrial-900 industrial-grid flex items-center justify-center p-4">
      <motion.div
        className="card-glass-strong max-w-md w-full p-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Logo y Título */}
        <div className="text-center mb-8">
          <motion.div
            className="w-20 h-20 rounded-2xl bg-gradient-to-br from-teseo-500 to-tech-500 flex items-center justify-center mx-auto mb-4"
            whileHover={{ scale: 1.05, rotate: 5 }}
            transition={{ type: "spring" }}
          >
            <Home className="text-white" size={32} />
          </motion.div>
          <h1 className="text-3xl font-bold text-white mb-2">
            Bienvenido a <span className="glow-text">TESEO</span>
          </h1>
          <p className="text-industrial-300">Simulador de Crédito para Terrenos</p>
        </div>

        {/* Mensaje de error */}
        {error && (
          <motion.div
            className="bg-danger-500/10 border border-danger-500/50 rounded-lg p-4 flex items-start gap-3"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <AlertCircle className="text-danger-400 flex-shrink-0 mt-0.5" size={20} />
            <p className="text-danger-400 text-sm font-semibold">{error}</p>
          </motion.div>
        )}

        {/* Formulario */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Email */}
          <div>
            <label className="block text-sm font-semibold text-industrial-200 mb-2">
              Correo Electrónico
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-industrial-400" size={20} />
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="usuario@teseo.com"
                className="w-full pl-11 pr-4 py-3 bg-industrial-800 border border-industrial-600 rounded-lg text-white placeholder-industrial-400 focus:outline-none focus:border-teseo-500 transition-colors"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-semibold text-industrial-200 mb-2">
              Contraseña
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-industrial-400" size={20} />
              <input
                type={showPassword ? 'text' : 'password'}
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                placeholder="••••••••"
                className="w-full pl-11 pr-12 py-3 bg-industrial-800 border border-industrial-600 rounded-lg text-white placeholder-industrial-400 focus:outline-none focus:border-teseo-500 transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-industrial-400 hover:text-teseo-400 transition-colors"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          {/* Recordar / Olvidé contraseña */}
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-industrial-300 cursor-pointer">
              <input
                type="checkbox"
                className="w-4 h-4 rounded border-industrial-600 bg-industrial-800 text-teseo-500 focus:ring-teseo-500 focus:ring-offset-0"
              />
              <span>Recordarme</span>
            </label>
            <a href="#" className="text-teseo-400 hover:text-teseo-300 transition-colors">
              ¿Olvidaste tu contraseña?
            </a>
          </div>

          {/* Botón de Login */}
          <motion.button
            type="submit"
            disabled={isLoading}
            className="w-full btn-primary py-3 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            whileHover={!isLoading ? { scale: 1.02 } : {}}
            whileTap={!isLoading ? { scale: 0.98 } : {}}
          >
            {isLoading ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Iniciando sesión...</span>
              </>
            ) : (
              <>
                <LogIn size={20} />
                <span>Iniciar Sesión</span>
              </>
            )}
          </motion.button>
        </form>

        {/* Divider */}
        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-industrial-700"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-4 bg-industrial-900 text-industrial-400">O</span>
          </div>
        </div>

        {/* Botón Demo */}
        <motion.button
          type="button"
          onClick={handleDemoLogin}
          className="w-full btn-secondary py-3 flex items-center justify-center gap-2"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <span>🎯 Entrar como Demo</span>
        </motion.button>

        {/* Credenciales de prueba */}
        <div className="mt-6 p-4 bg-tech-500/10 border border-tech-500/30 rounded-lg">
          <p className="text-tech-400 text-xs font-semibold mb-2">👤 Credenciales de prueba:</p>
          <div className="space-y-1 text-xs text-industrial-300">
            <p>📧 <span className="text-white">admin@teseo.com</span> / <span className="text-white">admin123</span></p>
            <p>📧 <span className="text-white">asesor@teseo.com</span> / <span className="text-white">asesor123</span></p>
            <p>📧 <span className="text-white">gerente@teseo.com</span> / <span className="text-white">gerente123</span></p>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 text-center">
          <p className="text-industrial-400 text-sm">
            ¿No tienes una cuenta?{' '}
            <a href="#" className="text-teseo-400 hover:text-teseo-300 transition-colors font-semibold">
              Contacta con ventas
            </a>
          </p>
        </div>
      </motion.div>

      {/* Decoración de fondo */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-1/4 -left-40 w-80 h-80 bg-teseo-500/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-1/4 -right-40 w-80 h-80 bg-tech-500/10 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.5, 0.3, 0.5],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>
    </div>
  )
}
