/**
 * Section Key Stats : chiffres clés avec compteurs animés
 */
import React from 'react'
import { motion, useMotionValue, useTransform, useEffect } from 'framer-motion'

export interface Stat {
  label: string
  value: number
  suffix?: string
}

export interface KeyStatsProps {
  stats: Stat[]
}

const AnimatedNumber: React.FC<{ target: number; suffix?: string }> = ({ target, suffix = '' }) => {
  const motionValue = useMotionValue(0)
  const rounded = useTransform(motionValue, (latest) => Math.round(latest as number))

  useEffect(() => {
    const animation = motionValue.animate(target, {
      duration: 2,
    })
    return () => animation.stop()
  }, [target, motionValue])

  return (
    <motion.span>
      {rounded}
      {suffix}
    </motion.span>
  )
}

export const KeyStats: React.FC<KeyStatsProps> = ({ stats }) => {
  return (
    <section className="section bg-primary-50">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="section-header"
        >
          <h2>Pourquoi nous choisir ?</h2>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, idx) => (
            <motion.div
              key={`stat-${idx}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-bold text-primary-600 mb-2">
                <AnimatedNumber target={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-neutral-700 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default KeyStats
