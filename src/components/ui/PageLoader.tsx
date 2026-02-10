/**
 * Composant PageLoader : skeleton loaders pour améliorer la perception du chargement
 */
import React from 'react'
import { Skeleton } from '@components/ui'

export interface PageLoaderProps {
  variant?: 'hero' | 'grid' | 'default'
}

/**
 * Affiche un placeholder de chargement stylisé selon le type de page
 */
export const PageLoader: React.FC<PageLoaderProps> = ({ variant = 'default' }) => {
  if (variant === 'hero') {
    return (
      <div className="container-custom py-12">
        <Skeleton height="3rem" className="mb-4" />
        <Skeleton height="1.5rem" className="mb-8 w-3/4" />
        <Skeleton height="2.5rem" width="150px" />
      </div>
    )
  }

  if (variant === 'grid') {
    return (
      <div className="container-custom py-12">
        <Skeleton height="2rem" className="mb-8" />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="space-y-3">
              <Skeleton height="150px" />
              <Skeleton height="1rem" />
              <Skeleton height="1rem" width="80%" />
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="container-custom py-12 space-y-4">
      <Skeleton height="2rem" />
      <Skeleton height="1rem" />
      <Skeleton height="1rem" width="90%" />
    </div>
  )
}

export default PageLoader
