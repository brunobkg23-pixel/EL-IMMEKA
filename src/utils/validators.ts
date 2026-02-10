/**
 * Helpers de validation et sanitization
 */
import DOMPurify from 'dompurify'
import { z } from 'zod'
import type { ContactForm } from '@types/index'

/**
 * Schéma Zod pour le formulaire de contact (validation stricte)
 */
export const contactSchema = z.object({
  email: z.string().email('Email invalide').max(255),
  company: z
    .string()
    .min(2)
    .max(100)
    .regex(/^[a-zA-Z0-9\s&.\-]+$/),
  message: z.string().min(10, 'Message trop court').max(1000),
  phone: z.string().regex(/^[\+]?[1-9][\d]{0,15}$/, 'Téléphone invalide'),
})

/**
 * Sanitize HTML/text inputs using DOMPurify to prevent XSS.
 * @param input Chaîne utilisateur
 */
export function sanitize(input: string): string {
  return DOMPurify.sanitize(input)
}

/**
 * Simple rate limiter côté client pour anti-spam basique.
 * Utilise localStorage pour persister un compteur et les timestamps.
 * @param key Identifiant unique du formulaire (ex: 'contact-form')
 * @param windowMs Fenêtre en ms (défaut 1 minute)
 * @param max Nombre max de soumissions autorisées dans la fenêtre (défaut 3)
 * @returns boolean true si la soumission est autorisée
 */
export function clientRateLimit(
  key = 'form-rate',
  windowMs = 60_000,
  max = 3,
): boolean {
  try {
    const raw = localStorage.getItem(key)
    const now = Date.now()
    let data: { timestamps: number[] } = { timestamps: [] }
    if (raw) data = JSON.parse(raw) as { timestamps: number[] }

    // Purge anciens timestamps
    data.timestamps = data.timestamps.filter((t) => now - t <= windowMs)

    if (data.timestamps.length >= max) return false

    data.timestamps.push(now)
    localStorage.setItem(key, JSON.stringify(data))
    return true
  } catch (e) {
    // En cas d'erreur d'accès localStorage, laisser passer (ne bloque pas l'utilisateur)
    return true
  }
}

/**
 * Validator helper: valide et sanitise l'objet ContactForm
 * Retourne l'objet validé et sanitized ou lève une erreur Zod.
 * @param payload Données brutes du formulaire
 */
export function validateAndSanitizeContact(
  payload: unknown,
): ContactForm {
  const parsed = contactSchema.parse(payload)
  // Sanitize each string field
  return {
    email: sanitize(parsed.email),
    company: sanitize(parsed.company),
    message: sanitize(parsed.message),
    phone: sanitize(parsed.phone),
  }
}
