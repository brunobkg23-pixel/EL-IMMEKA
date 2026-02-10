/**
 * Card générique avec header/body/footer slots
 */
import React from 'react'

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string
  footer?: React.ReactNode
}

/**
 * Composant `Card`.
 * Usage:
 * <Card title="Titre">Contenu</Card>
 */
export const Card: React.FC<CardProps> = ({ title, footer, children, className = '', ...rest }) => {
  return (
    <article className={`card ${className}`} {...rest}>
      {title ? <div className="card-header"><h3 className="text-lg font-semibold">{title}</h3></div> : null}
      <div className="card-body">{children}</div>
      {footer ? <div className="card-footer">{footer}</div> : null}
    </article>
  )
}

export default Card
