import { useState, FormEvent } from 'react'

function OtpLoginPage() {
  const [email, setEmail] = useState('')
  const [otp, setOtp] = useState('')
  const [generatedOtp, setGeneratedOtp] = useState('')
  const [step, setStep] = useState<'email' | 'otp'>('email')
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState<'success' | 'danger'>('success')

  const handleRequestOtp = (e: FormEvent) => {
    e.preventDefault()
    if (!email) {
      setMessageType('danger')
      setMessage('Please enter your email')
      return
    }
    // Generate a random 6-digit OTP
    const code = Math.floor(100000 + Math.random() * 900000).toString()
    setGeneratedOtp(code)
    setStep('otp')
    setMessage('')
  }

  const handleVerifyOtp = (e: FormEvent) => {
    e.preventDefault()
    if (otp === generatedOtp) {
      setMessageType('success')
      setMessage('OTP verified successfully! You are now logged in.')
    } else {
      setMessageType('danger')
      setMessage('Invalid OTP code. Please try again.')
    }
  }

  return (
    <div data-testid="otp-login-page" style={{ maxWidth: 450, margin: '0 auto' }}>
      <div className="page-header">
        <h1 data-testid="page-title">OTP Login</h1>
        <p>Practice one-time password authentication flow.</p>
      </div>

      {message && (
        <div className={`alert alert-${messageType}`} data-testid="otp-message">
          {message}
        </div>
      )}

      {step === 'otp' && generatedOtp && (
        <div className="alert alert-warning" data-testid="otp-debug-panel">
          <strong>Debug - Your OTP Code:</strong> <code data-testid="otp-code">{generatedOtp}</code>
          <br /><small>(Displayed here for test automation purposes)</small>
        </div>
      )}

      <div className="card">
        {step === 'email' ? (
          <form onSubmit={handleRequestOtp} data-testid="otp-email-form">
            <div className="form-group">
              <label htmlFor="email" className="form-label">Email address</label>
              <input
                type="email"
                id="email"
                className="form-control"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                data-testid="otp-email-input"
              />
            </div>
            <button type="submit" className="btn btn-primary" data-testid="otp-request-btn" style={{ width: '100%' }}>
              Request OTP
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} data-testid="otp-verify-form">
            <p className="mb-2" style={{ fontSize: '0.9rem', color: 'var(--gray-500)' }}>
              An OTP has been sent to <strong data-testid="otp-target-email">{email}</strong>
            </p>
            <div className="form-group">
              <label htmlFor="otp" className="form-label">Enter OTP Code</label>
              <input
                type="text"
                id="otp"
                className="form-control"
                placeholder="Enter 6-digit OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                maxLength={6}
                data-testid="otp-code-input"
              />
            </div>
            <button type="submit" className="btn btn-primary" data-testid="otp-verify-btn" style={{ width: '100%' }}>
              Verify OTP
            </button>
            <button
              type="button"
              className="btn btn-outline mt-1"
              onClick={() => { setStep('email'); setMessage(''); setGeneratedOtp(''); setOtp(''); }}
              data-testid="otp-back-btn"
              style={{ width: '100%' }}
            >
              Back
            </button>
          </form>
        )}
      </div>
    </div>
  )
}

export default OtpLoginPage
