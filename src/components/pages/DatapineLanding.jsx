/**
 * DatapineLanding - Landing Page Completa
 * Página principal de datalpine.mx optimizada para SEO
 */

import { Helmet } from 'react-helmet-async'
import HeroSection from '../landing/HeroSection'
import SocialProofSection from '../landing/SocialProofSection'
import ProductShowcase from '../landing/ProductShowcase'
import HowItWorksSection from '../landing/HowItWorksSection'
import CasosExito from '../landing/CasosExito'
import HowToUseSection from '../landing/HowToUseSection'
import ROICalculator from '../landing/ROICalculator'
import PricingSection from '../landing/PricingSection'
import FAQSection from '../landing/FAQSection'
import FinalCTASection from '../landing/FinalCTASection'

export default function DatapineLanding({ onNavigate }) {
  const handleAgendarDemo = () => {
    // Navegar a la página de contratación
    onNavigate('contract-checkout')

    // Tracking evento (Google Analytics)
    if (window.gtag) {
      window.gtag('event', 'click_contract_checkout', {
        event_category: 'engagement',
        event_label: 'Landing Page CTA',
      })
    }
  }

  return (
    <>
      <Helmet>
        <title>Simulador Financiero Inmobiliario Gratis | Crédito Hipotecario México 2025 - Datalpine</title>
        <meta name="description" content="Simulador financiero gratuito para créditos hipotecarios en México. Calcula TIR, VAN, DTI y análisis de riesgo crediticio en 15 minutos. Modelo profesional con integración INFONAVIT, FOVISSSTE e IMSS." />
        <link rel="canonical" href="https://datalpine.mx/simulador" />

        {/* Open Graph - Facebook, LinkedIn */}
        <meta property="og:title" content="Simulador Financiero Inmobiliario Gratis | Datalpine" />
        <meta property="og:description" content="Calcula TIR, VAN, DTI y riesgo crediticio de tu desarrollo inmobiliario en 15 minutos. Modelo profesional para México." />
        <meta property="og:url" content="https://datalpine.mx/simulador" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://datalpine.mx/logo-datalpine.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Datalpine - Simulador Financiero Inmobiliario" />
        <meta property="og:locale" content="es_MX" />
        <meta property="og:site_name" content="Datalpine" />

        {/* Twitter Cards */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Simulador Financiero Inmobiliario Gratis | Datalpine" />
        <meta name="twitter:description" content="Calcula TIR, VAN, DTI y riesgo crediticio en 15 minutos." />
        <meta name="twitter:image" content="https://datalpine.mx/logo-datalpine.png" />
        <meta name="twitter:image:alt" content="Datalpine - Simulador Financiero Inmobiliario" />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-br from-industrial-900 via-industrial-800 to-industrial-900 industrial-grid">
        {/* Hero Section */}
        <HeroSection onAgendarDemo={handleAgendarDemo} onNavigate={onNavigate} />

      {/* Social Proof - Métricas y Testimonios */}
      <SocialProofSection />

      {/* Product Showcase - Features principales */}
      <ProductShowcase />

      {/* How It Works - Wizard de 3 pasos */}
      <HowItWorksSection />

      {/* Casos de Éxito - Desarrollos reales */}
      <CasosExito />

      {/* Cómo Usar - Tutorial Paso a Paso */}
      <HowToUseSection />

      {/* Calculadora de ROI */}
      <ROICalculator />

      {/* Pricing - Calculadora interactiva */}
      <PricingSection onAgendarDemo={handleAgendarDemo} />

      {/* FAQ - Preguntas frecuentes */}
      <FAQSection />

        {/* Final CTA */}
        <FinalCTASection onAgendarDemo={handleAgendarDemo} />
      </div>
    </>
  )
}
