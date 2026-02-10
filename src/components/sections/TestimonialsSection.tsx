/**
 * Section Testimonials : carouselle de témoignages animée
 */
import React from 'react'
import { motion } from 'framer-motion'
import { Card } from '@components/ui'
import type { Testimonial } from '@types/index'

export interface TestimonialsProps {
  testimonials: Testimonial[]
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5 },
  },
}

export const TestimonialsSection: React.FC<TestimonialsProps> = ({ testimonials }) => {
  return (
    <section className="section">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="section-header"
        >
          <h2>Ce que nos clients disent</h2>
          <p className="text-neutral-600 mt-2">Témoignages de réussite et de partenariats durables</p>
        </motion.div>

        <motion.div
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {testimonials.map((t) => (
            <motion.div key={t.id} variants={itemVariants}>
              <Card className="bg-neutral-50 h-full flex flex-col">
                {/* Rating stars (optionnel) */}
                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-sm">⭐</span>
                  ))}
                </div>

                {/* Quote */}
                <p className="text-neutral-700 italic mb-4 flex-1">"{t.quote}"</p>

                {/* Author */}
                <div className="border-t pt-3">
                  <p className="font-semibold text-sm">{t.name}</p>
                  <p className="text-xs text-neutral-600">{t.role} @ {t.company}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default TestimonialsSection
