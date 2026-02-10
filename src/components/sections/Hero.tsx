/**
 * Section Hero avec animation d'entrée
 */
import React from 'react'
import { motion } from 'framer-motion'
import { Button } from '@components/ui'
import { Link } from 'react-router-dom'

export interface HeroProps {
  title: string
  subtitle?: string
  cta?: { label: string; href: string }
}

export const Hero: React.FC<HeroProps> = ({ title, subtitle, cta }) => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-primary-600 to-primary-700 text-white">
      <div className="container-custom py-24 md:py-40 lg:py-52">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4 leading-tight">
            {title}
          </h1>
          {subtitle ? (
            <p className="text-lg md:text-xl text-primary-100 mb-8 max-w-2xl">
              {subtitle}
            </p>
          ) : null}
          {cta ? (
            <Link to={cta.href}>
              <Button variant="primary" className="bg-white text-primary-600 hover:bg-neutral-100">
                {cta.label}
              </Button>
            </Link>
          ) : null}
        </motion.div>
      </div>

      {/* Décoration de fond */}
      <motion.div
        initial={{ opacity: 0.3 }}
        animate={{ opacity: 0.1 }}
        transition={{ duration: 1 }}
        className="absolute inset-0 opacity-10 pointer-events-none"
      >
        <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
      </motion.div>
    </section>
  )
}

export default Hero
