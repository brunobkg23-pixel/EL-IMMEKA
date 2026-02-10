import React, { Suspense, lazy } from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from '@components/layout/Layout'
import { Skeleton } from '@components/ui'

const Home = lazy(() => import('./pages/Home'))
const Services = lazy(() => import('./pages/Services'))
const Portfolio = lazy(() => import('./pages/Portfolio'))
const About = lazy(() => import('./pages/About'))
const Contact = lazy(() => import('./pages/Contact'))

/**
 * Root App : définit le routing et la structure globale
 */
export default function App(): JSX.Element {
  return (
    <Layout>
      <Suspense fallback={<div className="container-custom py-12"><Skeleton height="2rem" className="mb-4" /><Skeleton height="1rem" /></div>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Suspense>
    </Layout>
  )
}
