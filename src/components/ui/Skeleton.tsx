/**
 * Skeleton loader simple pour placeholders de chargement
 */
import React from 'react'

export interface SkeletonProps {
  width?: string | number
  height?: string | number
  className?: string
}

export const Skeleton: React.FC<SkeletonProps> = ({ width = '100%', height = '1rem', className = '' }) => {
  const style = { width, height }
  return <div className={`bg-neutral-100 rounded-md shimmer ${className}`} style={style} aria-hidden />
}

export default Skeleton
