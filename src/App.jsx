/**
 * App Principal - Datalpine v4.0
 * Landing page + Simulador de Crédito con gestión de simulaciones
 */

import { useState, lazy, Suspense } from 'react'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'

// Componentes críticos cargados inmediatamente
import DatapineLanding from './components/pages/DatapineLanding'

// Lazy loading para componentes no críticos
const LoginScreen = lazy(() => import('./components/auth/LoginScreen'))
const ContractCheckout = lazy(() => import('./components/pages/ContractCheckout'))
const ManualUsuario = lazy(() => import('./components/pages/ManualUsuario'))
const MainDashboard = lazy(() => import('./components/pages/MainDashboard'))
const SimulacionesDashboard = lazy(() => import('./components/simulaciones/SimulacionesDashboard'))
const SolicitudesCredito = lazy(() => import('./components/solicitudes/SolicitudesCredito'))
const TerminosCondiciones = lazy(() => import('./components/pages/TerminosCondiciones'))
const AvisoPrivacidad = lazy(() => import('./components/pages/AvisoPrivacidad'))
const PoliticasUso = lazy(() => import('./components/pages/PoliticasUso'))

// Guías SEO (Blog de contenido)
const GuiaTIR = lazy(() => import('./components/pages/GuiaTIR'))
const GuiaVAN = lazy(() => import('./components/pages/GuiaVAN'))
const GuiaDTI = lazy(() => import('./components/pages/GuiaDTI'))
const GuiaAmortizacion = lazy(() => import('./components/pages/GuiaAmortizacion'))
const GuiaEnganche = lazy(() => import('./components/pages/GuiaEnganche'))
const GuiaFOVISSSTE = lazy(() => import('./components/pages/GuiaFOVISSSTE'))
const GuiaCiudades = lazy(() => import('./components/pages/GuiaCiudades'))
const GuiaTasas = lazy(() => import('./components/pages/GuiaTasas'))
const GuiaINFONAVIT = lazy(() => import('./components/pages/GuiaINFONAVIT'))

// Loading component para Suspense
const Loading = () => (
  <div className="min-h-screen bg-gradient-to-br from-industrial-900 via-industrial-800 to-industrial-900 flex items-center justify-center">
    <div className="text-center">
      <div className="w-16 h-16 border-4 border-teseo-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
      <p className="text-industrial-300">Cargando...</p>
    </div>
  </div>
)

// ========== GUÍAS DE SERVICIOS - TODAS ELIMINADAS ==========
// Guías de Servicios Datalpine - ELIMINADAS
// import AnalisisMercadoGuide from './components/pages/AnalisisMercadoGuide'
// import OptimizacionMixGuide from './components/pages/OptimizacionMixGuide'
// import DesarrolloProductoGuide from './components/pages/DesarrolloProductoGuide'
// import PreciosDinamicosGuide from './components/pages/PreciosDinamicosGuide'
// import VocacionSueloGuide from './components/pages/VocacionSueloGuide'
// import SimuladorFinancieroGuide from './components/pages/SimuladorFinancieroGuide'
// import AlpineDashboardGuide from './components/pages/AlpineDashboardGuide'
// Guías de Servicios Teseo Data Lab - ELIMINADAS
// import TeseoExpansionGuide from './components/pages/TeseoExpansionGuide'
// import TeseoInversionGuide from './components/pages/TeseoInversionGuide'
// import TeseoMercadoIndustrialGuide from './components/pages/TeseoMercadoIndustrialGuide'
// import TeseoMercadoGuide from './components/pages/TeseoMercadoGuide'
// import TeseoAgenteVerticalGuide from './components/pages/TeseoAgenteVerticalGuide'
// ========== FIN GUÍAS ELIMINADAS ==========
// Blog - ELIMINADO
// import BlogHub from './pages/blog/BlogHub'
// import CategoryHub from './pages/blog/CategoryHub'
// import BlogPost from './pages/blog/BlogPost'
// Teseo Landing - ELIMINADO
// import TeseoLanding from './pages/TeseoLanding'
import './App.css'

function App() {
  // Detectar modo de la app desde variables de entorno
  const appMode = import.meta.env.VITE_APP_MODE || 'development'

  // Establecer vista inicial según el modo
  const getInitialView = () => {
    if (appMode === 'simulador') return 'simulador'
    if (appMode === 'datalpine') return 'home'
    if (appMode === 'teseo') return 'teseo'
    return 'simulador' // default: Simulador Financiero como página principal
  }

  const [currentUser, setCurrentUser] = useState(null)
  const [currentView, setCurrentView] = useState(getInitialView())

  // Debug: mostrar estado actual
  console.log('🔍 App State:', { appMode, currentUser, currentView })

  const handleLogin = (user) => {
    console.log('✅ Login exitoso:', user)
    setCurrentUser(user)
    setCurrentView('dashboard')
  }

  const handleLogout = () => {
    if (currentUser) {
      if (confirm('¿Estás seguro de cerrar sesión?')) {
        setCurrentUser(null)
        setCurrentView('simulador') // Redirigir al Simulador
      }
    } else {
      // Si no hay usuario, volver al Simulador
      setCurrentView('simulador')
    }
  }

  const handleNavigate = (view) => {
    setCurrentView(view)
  }

  // ========== GUÍAS DE SERVICIOS - TODAS ELIMINADAS ==========
  // GUÍAS DE SERVICIOS DATALPINE - ELIMINADAS (7 guías)
  // if (currentView === 'analisis-mercado-guide') { return (<><AnalisisMercadoGuide onNavigate={handleNavigate} /><Footer onNavigate={handleNavigate} /></>) }
  // if (currentView === 'optimizacion-mix-guide') { return (<><OptimizacionMixGuide onNavigate={handleNavigate} /><Footer onNavigate={handleNavigate} /></>) }
  // if (currentView === 'desarrollo-producto-guide') { return (<><DesarrolloProductoGuide onNavigate={handleNavigate} /><Footer onNavigate={handleNavigate} /></>) }
  // if (currentView === 'precios-dinamicos-guide') { return (<><PreciosDinamicosGuide onNavigate={handleNavigate} /><Footer onNavigate={handleNavigate} /></>) }
  // if (currentView === 'vocacion-suelo-guide') { return (<><VocacionSueloGuide onNavigate={handleNavigate} /><Footer onNavigate={handleNavigate} /></>) }
  // if (currentView === 'simulador-financiero-guide') { return (<><SimuladorFinancieroGuide onNavigate={handleNavigate} /><Footer onNavigate={handleNavigate} /></>) }
  // if (currentView === 'alpine-dashboard-guide') { return (<><AlpineDashboardGuide onNavigate={handleNavigate} /><Footer onNavigate={handleNavigate} /></>) }

  // GUÍAS DE SERVICIOS TESEO - ELIMINADAS (5 guías)
  // if (currentView === 'teseo-expansion-guide') { return (<><TeseoExpansionGuide onNavigate={handleNavigate} /><Footer onNavigate={handleNavigate} /></>) }
  // if (currentView === 'teseo-inversion-guide') { return (<><TeseoInversionGuide onNavigate={handleNavigate} /><Footer onNavigate={handleNavigate} /></>) }
  // if (currentView === 'teseo-mercado-industrial-guide') { return (<><TeseoMercadoIndustrialGuide onNavigate={handleNavigate} /><Footer onNavigate={handleNavigate} /></>) }
  // if (currentView === 'teseo-mercado-guide') { return (<><TeseoMercadoGuide onNavigate={handleNavigate} /><Footer onNavigate={handleNavigate} /></>) }
  // if (currentView === 'teseo-agente-vertical-guide') { return (<><TeseoAgenteVerticalGuide onNavigate={handleNavigate} /><Footer onNavigate={handleNavigate} /></>) }
  // ========== FIN GUÍAS ELIMINADAS ==========

  // ========== BLOG ELIMINADO ==========
  // BLOG (público, sin login requerido)
  // if (currentView === 'blog') {
  //   return (
  //     <>
  //       <BlogHub onNavigate={handleNavigate} />
  //       <Footer onNavigate={handleNavigate} />
  //     </>
  //   )
  // }

  // Blog - Category Hub (blog-{categorySlug})
  // if (currentView.startsWith('blog-') && currentView.split('-').length === 2) {
  //   const categorySlug = currentView.split('-')[1]
  //   return (
  //     <>
  //       <CategoryHub categorySlug={categorySlug} onNavigate={handleNavigate} />
  //       <Footer onNavigate={handleNavigate} />
  //     </>
  //   )
  // }

  // Blog - Post (blog-{categorySlug}-{postSlug})
  // if (currentView.startsWith('blog-') && currentView.split('-').length >= 3) {
  //   const parts = currentView.split('-')
  //   const categorySlug = parts[1]
  //   const postSlug = parts.slice(2).join('-')
  //   return (
  //     <>
  //       <BlogPost categorySlug={categorySlug} postSlug={postSlug} onNavigate={handleNavigate} />
  //       <Footer onNavigate={handleNavigate} />
  //     </>
  //   )
  // }
  // ========== FIN BLOG ELIMINADO ==========

  // GUÍAS SEO (públicas, sin login requerido)
  if (currentView === 'guia-tir') {
    return (
      <Suspense fallback={<Loading />}>
        <GuiaTIR onNavigate={handleNavigate} />
        <Footer onNavigate={handleNavigate} />
      </Suspense>
    )
  }

  if (currentView === 'guia-van') {
    return (
      <Suspense fallback={<Loading />}>
        <GuiaVAN onNavigate={handleNavigate} />
        <Footer onNavigate={handleNavigate} />
      </Suspense>
    )
  }

  if (currentView === 'guia-dti') {
    return (
      <Suspense fallback={<Loading />}>
        <GuiaDTI onNavigate={handleNavigate} />
        <Footer onNavigate={handleNavigate} />
      </Suspense>
    )
  }

  if (currentView === 'guia-tabla-amortizacion') {
    return (
      <Suspense fallback={<Loading />}>
        <GuiaAmortizacion onNavigate={handleNavigate} />
        <Footer onNavigate={handleNavigate} />
      </Suspense>
    )
  }

  if (currentView === 'guia-enganche-terreno') {
    return (
      <Suspense fallback={<Loading />}>
        <GuiaEnganche onNavigate={handleNavigate} />
        <Footer onNavigate={handleNavigate} />
      </Suspense>
    )
  }

  if (currentView === 'guia-fovissste-terreno') {
    return (
      <Suspense fallback={<Loading />}>
        <GuiaFOVISSSTE onNavigate={handleNavigate} />
        <Footer onNavigate={handleNavigate} />
      </Suspense>
    )
  }

  if (currentView === 'guia-mejores-ciudades-terrenos') {
    return (
      <Suspense fallback={<Loading />}>
        <GuiaCiudades onNavigate={handleNavigate} />
        <Footer onNavigate={handleNavigate} />
      </Suspense>
    )
  }

  if (currentView === 'guia-tasas-interes-terreno') {
    return (
      <Suspense fallback={<Loading />}>
        <GuiaTasas onNavigate={handleNavigate} />
        <Footer onNavigate={handleNavigate} />
      </Suspense>
    )
  }

  if (currentView === 'guia-infonavit-credito-terreno') {
    return (
      <Suspense fallback={<Loading />}>
        <GuiaINFONAVIT onNavigate={handleNavigate} />
        <Footer onNavigate={handleNavigate} />
      </Suspense>
    )
  }

  // PÁGINAS LEGALES Y DOCUMENTACIÓN (públicas, sin login requerido)
  if (currentView === 'terminos') {
    return (
      <Suspense fallback={<Loading />}>
        <TerminosCondiciones onNavigate={handleNavigate} />
        <Footer onNavigate={handleNavigate} />
      </Suspense>
    )
  }

  if (currentView === 'aviso-privacidad') {
    return (
      <Suspense fallback={<Loading />}>
        <AvisoPrivacidad onNavigate={handleNavigate} />
        <Footer onNavigate={handleNavigate} />
      </Suspense>
    )
  }

  if (currentView === 'politicas-uso') {
    return (
      <Suspense fallback={<Loading />}>
        <PoliticasUso onNavigate={handleNavigate} />
        <Footer onNavigate={handleNavigate} />
      </Suspense>
    )
  }

  if (currentView === 'manual-usuario') {
    return (
      <Suspense fallback={<Loading />}>
        <ManualUsuario onNavigate={handleNavigate} />
        <Footer onNavigate={handleNavigate} />
      </Suspense>
    )
  }

  // CONTRACT CHECKOUT (vista pública sin login)
  if (currentView === 'contract-checkout') {
    return (
      <Suspense fallback={<Loading />}>
        <ContractCheckout onNavigate={handleNavigate} />
        <Footer onNavigate={handleNavigate} />
      </Suspense>
    )
  }

  // HOME PAGE - ELIMINADO - Ahora se usa el Simulador como página principal
  // if (currentView === 'home' && !currentUser) {
  //   return (
  //     <>
  //       <HomePage onNavigate={handleNavigate} />
  //       <Footer onNavigate={handleNavigate} />
  //     </>
  //   )
  // }

  // SIMULADOR LANDING PAGE (vista pública sin login)
  if (currentView === 'simulador' && !currentUser) {
    return (
      <>
        <DatapineLanding onNavigate={handleNavigate} />
        <Footer onNavigate={handleNavigate} />
      </>
    )
  }

  // SERVICIOS DE CONSULTORÍA - ELIMINADO
  // if (currentView === 'services') {
  //   return (
  //     <>
  //       <DatapineServices onNavigate={handleNavigate} />
  //       <Footer onNavigate={handleNavigate} />
  //     </>
  //   )
  // }

  // TESEO DATA LAB LANDING - ELIMINADO
  // if (currentView === 'teseo') {
  //   return (
  //     <>
  //       <TeseoLanding onNavigate={handleNavigate} />
  //       <Footer onNavigate={handleNavigate} />
  //     </>
  //   )
  // }

  // LOGIN SCREEN
  if (currentView === 'login' && !currentUser) {
    return (
      <Suspense fallback={<Loading />}>
        <LoginScreen onLogin={handleLogin} onBack={() => setCurrentView('simulador')} />
      </Suspense>
    )
  }

  // Si no hay usuario, mostrar Simulador (página principal)
  if (!currentUser) {
    return (
      <>
        <DatapineLanding onNavigate={handleNavigate} />
        <Footer onNavigate={handleNavigate} />
      </>
    )
  }

  // Usuario logueado - Mostrar aplicación completa
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-industrial-900 via-industrial-800 to-industrial-900 industrial-grid">
      <Navbar
        currentView={currentView}
        onNavigate={handleNavigate}
        currentUser={currentUser}
        onLogout={handleLogout}
      />

      <main className="flex-1">
        <Suspense fallback={<Loading />}>
          {currentView === 'dashboard' && (
            <MainDashboard
              onNavigate={handleNavigate}
              currentUser={currentUser}
            />
          )}

          {currentView === 'simulator' && <SimulacionesDashboard />}

          {currentView === 'history' && <SimulacionesDashboard />}

          {currentView === 'solicitudes' && (
            <SolicitudesCredito
              onNuevaSolicitud={() => handleNavigate('simulator')}
            />
          )}
        </Suspense>

        {/* Páginas legales dentro de la app logeada */}
        <Suspense fallback={<Loading />}>
          {currentView === 'terminos' && <TerminosCondiciones onNavigate={handleNavigate} />}
          {currentView === 'aviso-privacidad' && <AvisoPrivacidad onNavigate={handleNavigate} />}
          {currentView === 'politicas-uso' && <PoliticasUso onNavigate={handleNavigate} />}
        </Suspense>
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  )
}

export default App
