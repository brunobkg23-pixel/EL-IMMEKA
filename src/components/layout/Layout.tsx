/**
 * Layout principal qui encapsule Header, Footer et le contenu principal
 */
import React from 'react'
import Header from './Header'
import Footer from './Footer'

export const Layout: React.FC<React.PropsWithChildren<Record<string, unknown>>> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  )
}

export default Layout
