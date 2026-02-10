/**
 * Service API pour les appels backend
 * Actuellement mock — adapter les endpoints selon votre backend
 */
import axios from 'axios'
import type { ContactForm } from '@types/index'

const API_BASE_URL = process.env.VITE_API_URL ?? 'http://localhost:3000/api'

const client = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

/**
 * Soumettre le formulaire de contact
 * @param data Données validées du formulaire
 */
export async function submitContact(data: ContactForm): Promise<{ success: boolean; message?: string }> {
  try {
    const response = await client.post('/contact', data)
    return { success: true, message: response.data.message }
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(error.response?.data?.message ?? 'Erreur lors de la soumission')
    }
    throw error
  }
}

/**
 * Mock version pour développement local (sans serveur backend)
 */
export async function submitContactMock(data: ContactForm): Promise<{ success: boolean; message: string }> {
  // Simule un délai réseau
  await new Promise((resolve) => setTimeout(resolve, 1000))
  // TODO: Log ou traiter les données (ex: envoyer un email via service tiers)
  console.log('Contact form submitted:', data)
  return { success: true, message: 'Merci ! Nous vous recontacterons bientôt.' }
}
