/**
 * Input contrôlé réutilisable avec label et gestion d'erreur
 */
import React, { forwardRef } from 'react'

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string | null
}

/**
 * Composant `Input` accessible.
 * Supporte `ref` pour intégration avec React Hook Form.
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(({ label, id, error, className = '', ...props }, ref) => {
  const inputId = id ?? `input-${Math.random().toString(36).slice(2, 9)}`
  return (
    <div className="w-full">
      {label ? (
        <label htmlFor={inputId} className="block text-sm font-medium text-neutral-700 mb-1">
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        ref={ref}
        className={`w-full rounded-md border px-3 py-2 text-sm bg-white border-neutral-200 focus:ring-2 focus:ring-primary-500 focus:border-transparent ${className}`}
        aria-invalid={!!error}
        aria-describedby={error ? `${inputId}-error` : undefined}
        {...props}
      />
      {error ? (
        <p id={`${inputId}-error`} className="mt-1 text-sm text-red-600">
          {error}
        </p>
      ) : null}
    </div>
  )
})

Input.displayName = 'Input'

export default Input
