/**
 * Page À propos
 */
import React from 'react'
import { COMPANY } from '@constants/company'

export const About: React.FC = () => {
  return (
    <div className="container-custom py-12">
      <h1 className="text-3xl font-bold mb-4">À propos de {COMPANY.name}</h1>
      <p className="text-neutral-700 mb-4">EL IMMEKA fournit des solutions informatiques critiques en mettant l'accent sur la sécurité, la résilience et l'excellence opérationnelle.</p>
      <p className="text-neutral-600">Contact : {COMPANY.email} — {COMPANY.phone}</p>
    </div>
  )
}

export default About
