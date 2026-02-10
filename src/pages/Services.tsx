/**
 * Page Services - listing des domaines
 */
import React from 'react'
import { SERVICES } from '@constants/services'
import { Card } from '@components/ui'

export const Services: React.FC = () => {
  return (
    <div className="container-custom py-12">
      <h1 className="text-3xl font-bold mb-6">Nos services</h1>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((s) => (
          <Card key={s.id} title={s.title} className="h-full">
            <p className="text-sm text-neutral-700 mb-3">{s.description}</p>
            <ul className="text-sm text-neutral-600 list-disc pl-5">
              {s.subServices.map((ss) => (
                <li key={ss.id}>{ss.title}</li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </div>
  )
}

export default Services
