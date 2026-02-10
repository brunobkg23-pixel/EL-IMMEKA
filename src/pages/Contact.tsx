/**
 * Page Contact — formulaire sécurisé et coordonnées
 */
import React from 'react'
import { Card } from '@components/ui'
import { ContactForm } from '@components/forms'
import { COMPANY } from '@constants/company'

export const Contact: React.FC = () => {
  return (
    <div className="container-custom py-12">
      <h1 className="text-3xl font-bold mb-6">Contactez-nous</h1>
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <Card>
            <p className="text-neutral-700 mb-2 font-medium">Adresse</p>
            <p className="text-sm text-neutral-600">{COMPANY.address}</p>
            <p className="mt-4 text-neutral-700 font-medium">Email</p>
            <a href={`mailto:${COMPANY.email}`} className="text-sm text-primary-600 hover:underline">{COMPANY.email}</a>
            <p className="mt-4 text-neutral-700 font-medium">Téléphone</p>
            <a href={`tel:${COMPANY.phone}`} className="text-sm text-primary-600 hover:underline">{COMPANY.phone}</a>
          </Card>
        </div>
        <Card>
          <p className="text-neutral-700 font-medium mb-4">Formulaire de contact sécurisé</p>
          <ContactForm />
        </Card>
      </div>
    </div>
  )
}

export default Contact
