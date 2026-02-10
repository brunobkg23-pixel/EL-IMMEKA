/**
 * Composant `Icon` minimal. Fournit une mapping légère pour icônes inline SVG.
 * Remplacez ou étendez la map par une bibliothèque d'icônes si nécessaire.
 */
import React from 'react'

export interface IconProps {
  name: 'arrow-right' | 'mail' | 'phone' | 'check' | 'briefcase'
  className?: string
  title?: string
}

const ICONS: Record<string, JSX.Element> = {
  'arrow-right': (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path d="M5 12h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  mail: (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path d="M3 8.5v7a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M21 8.5l-9 6-9-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  phone: (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path d="M22 16.92V21a1 1 0 0 1-1.11 1 19 19 0 0 1-8.63-3.07 19 19 0 0 1-6-6 19 19 0 0 1-3.07-8.63A1 1 0 0 1 3 2h4.09a1 1 0 0 1 1 .75c.12.7.36 1.37.69 2a1 1 0 0 1-.24 1L7.91 8.09a12 12 0 0 0 6 6l1.59-1.63a1 1 0 0 1 1-.24c.63.33 1.3.57 2 .69a1 1 0 0 1 .75 1V21z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  check: (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  briefcase: (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <rect x="2" y="7" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
}

export const Icon: React.FC<IconProps> = ({ name, className = '', title }) => {
  const svg = ICONS[name]
  return (
    <span className={`inline-flex ${className}`} role="img" aria-label={title ?? name}>
      {svg}
    </span>
  )
}

export default Icon
