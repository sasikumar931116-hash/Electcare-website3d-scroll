import { Component } from 'react'

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error, info) {
    console.error('Uncaught application error:', error, info)
  }

  handleReload = () => {
    this.setState({ hasError: false })
    window.location.assign('/')
  }

  render() {
    if (this.state.hasError) {
      return (
        <section
          className="section min-h-screen flex items-center justify-center text-center"
          style={{ background: '#041d35', color: '#ffffff' }}
        >
          <div className="container max-w-xl">
            <span
              style={{
                display: 'inline-block',
                marginBottom: '1rem',
                padding: '0.35rem 0.9rem',
                borderRadius: '999px',
                border: '1px solid rgba(0,166,80,0.55)',
                color: '#00A650',
                fontSize: '0.78rem',
                fontWeight: 700,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
              }}
            >
              System Recovery
            </span>
            <h1 style={{ color: '#ffffff', fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '0.75rem' }}>
              Something tripped unexpectedly
            </h1>
            <p style={{ color: '#dce6f0', margin: '0 auto 1.5rem' }}>
              Please refresh or return to the Electcare homepage. If the issue persists, reach us at +91 8870719804.
            </p>
            <button
              type="button"
              onClick={this.handleReload}
              className="btn-primary"
            >
              Return to Home
            </button>
          </div>
        </section>
      )
    }

    return this.props.children
  }
}
