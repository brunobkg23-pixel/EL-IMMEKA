/**
 * Error Boundary React pour capturer erreurs runtime et afficher UI de secours
 */
import React from 'react'

interface State {
  hasError: boolean
  error?: Error | null
}

export class ErrorBoundary extends React.Component<React.PropsWithChildren<Record<string, unknown>>, State> {
  constructor(props: React.PropsWithChildren<Record<string, unknown>>) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, info: React.ErrorInfo): void {
    // TODO: envoyer les logs à un service externe (Sentry, LogRocket)
    // console.error('ErrorBoundary caught', error, info)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="container-custom py-20 text-center">
          <h2 className="text-2xl font-semibold mb-4">Une erreur est survenue</h2>
          <p className="text-neutral-700 mb-6">Nous avons été informés et travaillons à une résolution.</p>
          <details className="text-sm text-neutral-500 whitespace-pre-wrap">
            {this.state.error?.message}
          </details>
        </div>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary
