/**
 * Button réutilisable avec variantes et état de chargement.
 * Accessible et typé strictement.
 */
import React, { forwardRef } from 'react'
import { motion } from 'framer-motion'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Variante visuelle du bouton */
  variant?: ButtonVariant
  /** Indique si le bouton est en état de chargement */
  loading?: boolean
}

/**
 * Composant `Button`.
 * @example
 * <Button variant="primary" onClick={() => {}}>Demander un devis</Button>
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', loading = false, className = '', disabled, children, ...rest }, ref) => {
    const base = 'inline-flex items-center justify-center rounded-lg px-5 py-2 font-medium transition-colors focus-visible:outline-none'

    const variantClass =
      variant === 'primary'
        ? 'text-white bg-primary-600 hover:bg-primary-700 focus-visible:ring-2 focus-visible:ring-primary-500'
        : variant === 'secondary'
        ? 'text-primary-600 bg-primary-50 border border-primary-200 hover:bg-primary-100 focus-visible:ring-2 focus-visible:ring-primary-500'
        : 'text-neutral-700 hover:bg-neutral-100'

    return (
      <motion.button
        ref={ref}
        className={`${base} ${variantClass} ${className}`}
        disabled={disabled || loading}
        aria-busy={loading}
        whileTap={{ scale: 0.98 }}
        {...rest}
      >
        {loading ? <span className="loader mr-2 h-4 w-4 rounded-full border-2 border-white border-t-transparent animate-spin" /> : null}
        <span>{children}</span>
      </motion.button>
    )
  },
)

Button.displayName = 'Button'

export default Button
