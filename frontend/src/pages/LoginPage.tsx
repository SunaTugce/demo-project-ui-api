import { useState, FormEvent } from 'react'

function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState<'success' | 'danger'>('success')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')

    try {
      const res = await fetch('/api/users/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      })
      const data = await res.json()

      if (data.success) {
        setMessageType('success')
        setMessage(`Login successful! Token: ${data.data.token.substring(0, 20)}...`)
        localStorage.setItem('token', data.data.token)
        localStorage.setItem('user', JSON.stringify(data.data))
      } else {
        setMessageType('danger')
        setMessage(data.message)
      }
    } catch {
      setMessageType('danger')
      setMessage('Network error. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div data-testid="login-page" style={{ maxWidth: 450, margin: '0 auto' }}>
      <div className="page-header">
        <h1 data-testid="page-title">Test Login Page</h1>
        <p>Practice automating login scenarios. Use credentials: test@example.com / Password123!</p>
      </div>

      {message && (
        <div className={`alert alert-${messageType}`} data-testid="login-message">
          {message}
        </div>
      )}

      <div className="card">
        <form onSubmit={handleSubmit} data-testid="login-form">
          <div className="form-group">
            <label htmlFor="email" className="form-label" data-testid="email-label">Email address</label>
            <input
              type="email"
              id="email"
              className="form-control"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              data-testid="login-email-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password" className="form-label" data-testid="password-label">Password</label>
            <input
              type="password"
              id="password"
              className="form-control"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              data-testid="login-password-input"
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading}
            data-testid="login-submit-btn"
            style={{ width: '100%' }}
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <div className="mt-2 text-center" style={{ fontSize: '0.85rem' }}>
          <a href="/forgot-password" data-testid="forgot-password-link">Forgot Password?</a>
          {' | '}
          <a href="/register" data-testid="register-link">Create an account</a>
        </div>
      </div>
    </div>
  )
}

export default LoginPage
