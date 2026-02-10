/**
 * Menu de navigation principal
 */
export const NAVIGATION = [
  { id: 'home', label: 'Accueil', href: '/' },
  { id: 'services', label: 'Services', href: '/services' },
  { id: 'portfolio', label: 'Portfolio', href: '/portfolio' },
  { id: 'about', label: 'À propos', href: '/about' },
  { id: 'contact', label: 'Contact', href: '/contact' },
]

export type NavItem = typeof NAVIGATION[number]
