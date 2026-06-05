import { useState } from 'react'

function DynamicLoadingPage() {
  const [loading, setLoading] = useState(false)
  const [content, setContent] = useState('')
  const [delay, setDelay] = useState('3000')

  const loadContent = () => {
    setLoading(true)
    setContent('')
    const ms = parseInt(delay) || 3000
    setTimeout(() => {
      setContent('Hello World! This content was loaded dynamically after a delay.')
      setLoading(false)
    }, ms)
  }

  return (
    <div data-testid="dynamic-loading-page" style={{ maxWidth: 600, margin: '0 auto' }}>
      <div className="page-header">
        <h1 data-testid="page-title">Dynamic Loading</h1>
        <p>Content that appears after a configurable delay. Practice waiting for elements.</p>
      </div>

      <div className="card">
        <div className="form-group">
          <label htmlFor="delay-input" className="form-label">Delay (milliseconds):</label>
          <input
            type="number"
            id="delay-input"
            className="form-control"
            value={delay}
            onChange={e => setDelay(e.target.value)}
            min="500"
            max="10000"
            step="500"
            data-testid="delay-input"
          />
        </div>

        <button className="btn btn-primary" onClick={loadContent} disabled={loading} data-testid="start-loading-btn">
          {loading ? 'Loading...' : 'Start Loading'}
        </button>

        <div className="mt-2" style={{ minHeight: 80 }}>
          {loading && (
            <div data-testid="loading-indicator" style={{ textAlign: 'center', padding: '1rem' }}>
              <div style={{ width: 40, height: 40, border: '4px solid var(--gray-200)', borderTop: '4px solid var(--primary)', borderRadius: '50%', animation: 'spin 1s linear infinite', margin: '0 auto' }} />
              <p className="mt-1" style={{ color: 'var(--gray-500)' }}>Loading... please wait</p>
            </div>
          )}
          {content && (
            <div className="alert alert-success" data-testid="loaded-content">
              {content}
            </div>
          )}
        </div>
      </div>

      <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
    </div>
  )
}

export default DynamicLoadingPage
