/**
 * Section Services : grille de cartes animées des domaines d'expertise
 */
import React from 'react'
import { motion } from 'framer-motion'
import { Card, Icon } from '@components/ui'
import type { Service } from '@types/index'

export interface ServicesGridProps {
  services: Service[]
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
}

export const ServicesGrid: React.FC<ServicesGridProps> = ({ services }) => {
  return (
    <section className="section">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="section-header"
        >
          <h2>Nos domaines d'expertise</h2>
          <p className="text-neutral-600 mt-2">Cinq piliers technologiques pour vos besoins critiques</p>
        </motion.div>

        <motion.div
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {services.map((service) => (
            <motion.div key={service.id} variants={itemVariants}>
              <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer group">
                <div className="flex items-start gap-3 mb-3">
                  {service.icon ? (
                    <Icon
                      name={service.icon as any}
                      className="w-6 h-6 text-primary-600 group-hover:scale-110 transition-transform"
                    />
                  ) : (
                    <div className="w-6 h-6 rounded full bg-primary-100" />
                  )}
                  <h3 className="font-semibold text-lg">{service.title}</h3>
                </div>
                <p className="text-sm text-neutral-700 mb-3">{service.description}</p>
                {service.subServices.length > 0 ? (
                  <ul className="text-xs text-neutral-600 space-y-1">
                    {service.subServices.map((sub) => (
                      <li key={sub.id} className="flex items-center gap-2">
                        <span className="w-1 h-1 rounded-full bg-primary-400"></span>
                        {sub.title}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default ServicesGrid
