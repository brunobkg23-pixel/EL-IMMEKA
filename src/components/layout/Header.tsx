/**
 * Header responsive avec navigation et CTA
 */
import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { NAVIGATION } from '@constants/navigation'
import { COMPANY } from '@constants/company'
import { Button } from '@components/ui'

export const Header: React.FC = () => {
  const [open, setOpen] = useState(false)
  return (
    <header className="bg-white border-b">
      <div className="container-custom flex items-center justify-between py-4">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-r from-primary-600 to-primary-700 rounded-full flex items-center justify-center text-white font-bold">E</div>
          <div className="hidden md:block">
            <div className="text-lg font-semibold">{COMPANY.name}</div>
            <div className="text-xs text-neutral-500">Solutions informatiques B2B</div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          {NAVIGATION.map((item) => (
            <Link key={item.id} to={item.href} className="text-neutral-700 hover:text-primary-600">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Link to="/contact">
            <Button variant="ghost">Contact</Button>
          </Link>
          <Link to="/contact">
            <Button variant="primary">Demander un devis</Button>
          </Link>
        </div>

        <div className="md:hidden">
          <button
            aria-label="Ouvrir le menu"
            className="p-2 rounded-md text-neutral-700"
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open ? (
        <div className="md:hidden border-t">
          <div className="container-custom py-4 flex flex-col gap-3">
            {NAVIGATION.map((item) => (
              <Link key={item.id} to={item.href} onClick={() => setOpen(false)} className="py-2 text-neutral-700">
                {item.label}
              </Link>
            ))}
            <div className="flex gap-2 pt-2">
              <Link to="/contact" onClick={() => setOpen(false)} className="w-full">
                <Button variant="primary" className="w-full">Demander un devis</Button>
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  )
}

export default Header
