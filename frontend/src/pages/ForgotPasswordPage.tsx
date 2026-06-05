import { useState, FormEvent } from 'react'

function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState<'success' | 'danger'>('success')
  const [resetToken, setResetToken] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')
    setResetToken('')

    try {
      const res = await fetch('/api/users/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      })
      const data = await res.json()

      if (data.success) {
        setMessageType('success')
        setMessage('Password reset link has been sent to your email.')
        setResetToken(data.data.reset_token)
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
    <div data-testid="forgot-password-page" style={{ maxWidth: 450, margin: '0 auto' }}>
      <div className="page-header">
        <h1 data-testid="page-title">Forgot Password</h1>
        <p>Enter your email address and we'll send you a password reset link.</p>
      </div>

      {message && (
        <div className={`alert alert-${messageType}`} data-testid="forgot-password-message">
          {message}
        </div>
      )}

      {resetToken && (
        <div className="alert alert-info" data-testid="reset-token-display">
          <strong>Debug - Reset Token:</strong> <code data-testid="reset-token-value">{resetToken}</code>
          <br /><small>(This token is displayed here for testing purposes only)</small>
        </div>
      )}

      <div className="card">
        <form onSubmit={handleSubmit} data-testid="forgot-password-form">
          <div className="form-group">
            <label htmlFor="email" className="form-label">Email address</label>
            <input
              type="email"
              id="email"
              className="form-control"
              placeholder="Enter your registered email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              data-testid="forgot-password-email-input"
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading}
            data-testid="forgot-password-submit-btn"
            style={{ width: '100%' }}
          >
            {loading ? 'Sending...' : 'Send Reset Link'}
          </button>
        </form>

        <div className="mt-2 text-center" style={{ fontSize: '0.85rem' }}>
          <a href="/login" data-testid="back-to-login-link">Back to Login</a>
        </div>
      </div>
    </div>
  )
}

export default ForgotPasswordPage
