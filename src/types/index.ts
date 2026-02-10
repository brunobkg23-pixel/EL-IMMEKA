/**
 * Types TypeScript partagés de l'application EL IMMEKA
 * Tous les types sont en mode strict pour garantir la sécurité et la robustesse.
 */

/** Représente un sous-service offert par un domaine */
export interface SubService {
  id: string
  title: string
  description: string
  technologies?: string[]
}

/** Représente un domaine de compétence (ex: IA, Cloud, ... ) */
export interface Service {
  id: string
  title: string
  description: string
  icon?: string
  subServices: SubService[]
}

/** Représente un projet du portfolio */
export interface Project {
  id: string
  title: string
  summary: string
  tags: string[]
  image?: string
  caseStudy?: string
}

/** Représente un témoignage client */
export interface Testimonial {
  id: string
  name: string
  company: string
  role?: string
  quote: string
  avatar?: string
}

/** Données du formulaire de contact */
export interface ContactForm {
  email: string
  company?: string
  message: string
  phone?: string
  name?: string
}
