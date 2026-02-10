/**
 * Formulaire de contact sécurisé avec validation Zod + React Hook Form
 * Inclut sanitization, rate-limiting côté client, et gestion d'erreurs robuste
 */
import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button, Input, Card } from '@components/ui'
import { contactSchema, validateAndSanitizeContact, clientRateLimit } from '@utils/validators'
import { submitContactMock } from '@services/api'

/**
 * Composant du formulaire de contact
 */
export const ContactForm: React.FC = () => {
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isValid },
    reset,
  } = useForm({
    resolver: zodResolver(contactSchema),
    mode: 'onChange',
    defaultValues: {
      email: '',
      company: '',
      message: '',
      phone: '',
    },
  })

  /**
   * Gestionnaire de soumission sécurisé
   */
  const onSubmit = async (payload: unknown): Promise<void> => {
    try {
      // Rate limit côté client (anti-spam basique)
      if (!clientRateLimit('contact-form', 60_000, 3)) {
        setError('Trop de tentatives. Veuillez réessayer dans une minute.')
        return
      }

      // Valider et sanitiser
      const sanitized = validateAndSanitizeContact(payload)

      // Soumettre (mock version pour démo)
      const result = await submitContactMock(sanitized)
      if (result.success) {
        setSubmitted(true)
        setError(null)
        reset()
        setTimeout(() => setSubmitted(false), 5000)
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erreur lors de la soumission'
      setError(message)
    }
  }

  if (submitted) {
    return (
      <Card className="bg-green-50 border-green-200">
        <div className="text-green-700">
          <h4 className="font-semibold">Merci !</h4>
          <p className="text-sm">Votre message a été reçu. Nous vous recontacterons bientôt.</p>
        </div>
      </Card>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="max-w-lg">
      <div className="space-y-4">
        <Input
          {...register('email')}
          type="email"
          label="Email *"
          placeholder="contact@example.com"
          error={errors.email?.message}
          disabled={isSubmitting}
        />

        <Input
          {...register('company')}
          label="Entreprise *"
          placeholder="Nom de l'entreprise"
          error={errors.company?.message}
          disabled={isSubmitting}
        />

        <Input
          {...register('phone')}
          type="tel"
          label="Téléphone *"
          placeholder="+33 1 23 45 67 89"
          error={errors.phone?.message}
          disabled={isSubmitting}
        />

        <div>
          <label htmlFor="message" className="block text-sm font-medium text-neutral-700 mb-1">
            Message *
          </label>
          <textarea
            id="message"
            {...register('message')}
            placeholder="Décrivez votre projet..."
            className="w-full rounded-md border border-neutral-200 px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500 focus-visible:outline-none disabled:bg-neutral-50"
            rows={5}
            disabled={isSubmitting}
          />
          {errors.message ? (
            <p className="mt-1 text-sm text-red-600">{errors.message.message}</p>
          ) : null}
        </div>

        {error ? (
          <div className="p-4 bg-red-50 border border-red-200 rounded-md text-sm text-red-700">
            {error}
          </div>
        ) : null}

        <Button
          type="submit"
          variant="primary"
          disabled={isSubmitting || !isValid}
          loading={isSubmitting}
        >
          {isSubmitting ? 'Envoi en cours...' : 'Envoyer'}
        </Button>
      </div>
    </form>
  )
}

export default ContactForm
