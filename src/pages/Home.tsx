/**
 * Page d'accueil - Vitrine complète avec sections animées
 */
import React from 'react'
import {
  Hero,
  ServicesGrid,
  KeyStats,
  TestimonialsSection,
  CTASection,
} from '@components/sections'
import { SERVICES } from '@constants/services'
import { TESTIMONIALS } from '@constants/testimonials'

export const Home: React.FC = () => {
  const keyStats = [
    { label: 'Années d\'expertise', value: 12 },
    { label: 'Clients satisfaits', value: 200, suffix: '+' },
    { label: 'Projets livrés', value: 350, suffix: '+' },
    { label: 'Domaines maîtrisés', value: 5 },
  ]

  return (
    <div>
      {/* Hero section */}
      <Hero
        title="Solutions technologiques critiques pour l'entreprise"
        subtitle="EL IMMEKA conçoit et déploie des systèmes fiables et sécurisés pour les environnements critiques. Intelligence Artificielle, Cloud Computing, Cybersécurité, Applications métier et Télécommunications."
        cta={{ label: 'Demander un devis', href: '/contact' }}
      />

      {/* Services section */}
      <ServicesGrid services={SERVICES} />

      {/* Key stats section */}
      <KeyStats stats={keyStats} />

      {/* Testimonials section */}
      <TestimonialsSection testimonials={TESTIMONIALS} />

      {/* Final CTA */}
      <CTASection />
    </div>
  )
}

export default Home
