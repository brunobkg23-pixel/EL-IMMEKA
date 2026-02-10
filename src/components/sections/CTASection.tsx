/**
 * Section CTA finale : appel à l'action avec décoration animée
 */
import React from 'react'
import { motion } from 'framer-motion'
import { Button } from '@components/ui'
import { Link } from 'react-router-dom'

export interface CTASectionProps {
  title?: string
  description?: string
  primaryCTA?: { label: string; href: string }
  secondaryCTA?: { label: string; href: string }
}

export const CTASection: React.FC<CTASectionProps> = ({
  title = 'Prêt à transformer votre infrastructure ?',
  description = 'Contactez nos experts pour une consultation gratuite et une démonstration personnalisée.',
  primaryCTA = { label: 'Demander un devis', href: '/contact' },
  secondaryCTA = { label: 'En savoir plus', href: '/services' },
}) => {
  return (
    <section className="section bg-gradient-to-r from-primary-700 to-primary-600 text-white overflow-hidden">
      <motion.div
        initial={{ opacity: 0.1 }}
        animate={{ opacity: 0.05 }}
        transition={{ duration: 3, repeat: Infinity, repeatType: 'reverse' }}
        className="absolute inset-0 pointer-events-none"
      >
        <div className="absolute -top-40 right-0 w-80 h-80 bg-white rounded-full blur-3xl"></div>
        <div className="absolute -bottom-20 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
      </motion.div>

      <div className="container-custom py-20 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">{title}</h2>
          <p className="text-lg text-primary-100 mb-8">{description}</p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to={primaryCTA.href}>
              <Button
                variant="primary"
                className="bg-white text-primary-600 hover:bg-neutral-100"
              >
                {primaryCTA.label}
              </Button>
            </Link>
            <Link to={secondaryCTA.href}>
              <Button variant="secondary" className="border-white text-white hover:bg-primary-600">
                {secondaryCTA.label}
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default CTASection
