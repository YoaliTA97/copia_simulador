/**
 * DatapineLanding - Landing Page Completa
 * Página principal de datalpine.mx optimizada para SEO
 */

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
  )
}
