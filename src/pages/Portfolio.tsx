/**
 * Page Portfolio - grille de projets
 */
import React from 'react'
import { PROJECTS } from '@constants/projects'
import { Card } from '@components/ui'

export const Portfolio: React.FC = () => {
  return (
    <div className="container-custom py-12">
      <h1 className="text-3xl font-bold mb-6">Portfolio</h1>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.map((p) => (
          <Card key={p.id} title={p.title} className="h-full">
            <p className="text-sm text-neutral-700 mb-3">{p.summary}</p>
            <div className="flex gap-2 flex-wrap">
              {p.tags.map((t) => (
                <span key={t} className="text-xs bg-neutral-100 px-2 py-1 rounded">{t}</span>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}

export default Portfolio
