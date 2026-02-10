/**
 * Footer avec informations de contact et liens utiles
 */
import React from 'react'
import { COMPANY } from '@constants/company'
import { NAVIGATION } from '@constants/navigation'

export const Footer: React.FC = () => {
  return (
    <footer className="bg-neutral-50 border-t mt-12">
      <div className="container-custom py-10 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <h4 className="font-semibold mb-2">{COMPANY.name}</h4>
          <p className="text-sm text-neutral-600">{COMPANY.address}</p>
          <p className="text-sm text-neutral-600 mt-2">{COMPANY.email} • {COMPANY.phone}</p>
        </div>
        <div>
          <h5 className="font-semibold mb-2">Menu</h5>
          <ul className="space-y-1">
            {NAVIGATION.map((n) => (
              <li key={n.id}>
                <a href={n.href} className="text-sm text-neutral-600 hover:text-primary-600">{n.label}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h5 className="font-semibold mb-2">Mentions</h5>
          <p className="text-sm text-neutral-600">© {new Date().getFullYear()} {COMPANY.name} — Tous droits réservés</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
