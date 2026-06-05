import { useState, FormEvent } from 'react'

function FormValidationPage() {
  const [submitted, setSubmitted] = useState(false)
  const [success, setSuccess] = useState(false)
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '', address: '', city: '', zip: '', country: '', agree: false
  })

  const errors: Record<string, string> = {}
  if (submitted) {
    if (!form.firstName.trim()) errors.firstName = 'First name is required'
    if (!form.lastName.trim()) errors.lastName = 'Last name is required'
    if (!form.email.trim()) errors.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errors.email = 'Invalid email format'
    if (!form.phone.trim()) errors.phone = 'Phone is required'
    else if (!/^\+?[\d\s\-()]{7,}$/.test(form.phone)) errors.phone = 'Invalid phone format'
    if (!form.address.trim()) errors.address = 'Address is required'
    if (!form.city.trim()) errors.city = 'City is required'
    if (!form.zip.trim()) errors.zip = 'ZIP code is required'
    else if (!/^\d{4,10}$/.test(form.zip)) errors.zip = 'Invalid ZIP code'
    if (!form.country) errors.country = 'Please select a country'
    if (!form.agree) errors.agree = 'You must agree to terms'
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    if (Object.keys(errors).length === 0) {
      setSuccess(true)
    } else {
      setSuccess(false)
    }
  }

  // Re-evaluate after setSubmitted
  const currentErrors: Record<string, string> = {}
  if (submitted) {
    if (!form.firstName.trim()) currentErrors.firstName = 'First name is required'
    if (!form.lastName.trim()) currentErrors.lastName = 'Last name is required'
    if (!form.email.trim()) currentErrors.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) currentErrors.email = 'Invalid email format'
    if (!form.phone.trim()) currentErrors.phone = 'Phone is required'
    else if (!/^\+?[\d\s\-()]{7,}$/.test(form.phone)) currentErrors.phone = 'Invalid phone format'
    if (!form.address.trim()) currentErrors.address = 'Address is required'
    if (!form.city.trim()) currentErrors.city = 'City is required'
    if (!form.zip.trim()) currentErrors.zip = 'ZIP code is required'
    else if (!/^\d{4,10}$/.test(form.zip)) currentErrors.zip = 'Invalid ZIP code'
    if (!form.country) currentErrors.country = 'Please select a country'
    if (!form.agree) currentErrors.agree = 'You must agree to terms'
  }

  const hasErrors = Object.keys(currentErrors).length > 0

  return (
    <div data-testid="form-validation-page" style={{ maxWidth: 600, margin: '0 auto' }}>
      <div className="page-header">
        <h1 data-testid="page-title">Form Validation</h1>
        <p>Practice form validation with required fields, pattern matching, and error messages.</p>
      </div>

      {success && !hasErrors && (
        <div className="alert alert-success" data-testid="form-success-message">
          Form submitted successfully!
        </div>
      )}

      <div className="card">
        <form onSubmit={handleSubmit} data-testid="validation-form" noValidate>
          <div className="grid grid-2">
            <div className="form-group">
              <label htmlFor="firstName" className="form-label">First Name *</label>
              <input type="text" id="firstName" className={`form-control ${submitted && currentErrors.firstName ? 'is-invalid' : ''}`} value={form.firstName} onChange={e => setForm({ ...form, firstName: e.target.value })} data-testid="input-first-name" />
              {currentErrors.firstName && <div className="invalid-feedback" data-testid="error-first-name">{currentErrors.firstName}</div>}
            </div>

            <div className="form-group">
              <label htmlFor="lastName" className="form-label">Last Name *</label>
              <input type="text" id="lastName" className={`form-control ${submitted && currentErrors.lastName ? 'is-invalid' : ''}`} value={form.lastName} onChange={e => setForm({ ...form, lastName: e.target.value })} data-testid="input-last-name" />
              {currentErrors.lastName && <div className="invalid-feedback" data-testid="error-last-name">{currentErrors.lastName}</div>}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="valEmail" className="form-label">Email *</label>
            <input type="email" id="valEmail" className={`form-control ${submitted && currentErrors.email ? 'is-invalid' : ''}`} value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} data-testid="input-email" />
            {currentErrors.email && <div className="invalid-feedback" data-testid="error-email">{currentErrors.email}</div>}
          </div>

          <div className="form-group">
            <label htmlFor="phone" className="form-label">Phone *</label>
            <input type="tel" id="phone" className={`form-control ${submitted && currentErrors.phone ? 'is-invalid' : ''}`} placeholder="+1 (555) 123-4567" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} data-testid="input-phone" />
            {currentErrors.phone && <div className="invalid-feedback" data-testid="error-phone">{currentErrors.phone}</div>}
          </div>

          <div className="form-group">
            <label htmlFor="address" className="form-label">Address *</label>
            <input type="text" id="address" className={`form-control ${submitted && currentErrors.address ? 'is-invalid' : ''}`} value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} data-testid="input-address" />
            {currentErrors.address && <div className="invalid-feedback" data-testid="error-address">{currentErrors.address}</div>}
          </div>

          <div className="grid grid-2">
            <div className="form-group">
              <label htmlFor="city" className="form-label">City *</label>
              <input type="text" id="city" className={`form-control ${submitted && currentErrors.city ? 'is-invalid' : ''}`} value={form.city} onChange={e => setForm({ ...form, city: e.target.value })} data-testid="input-city" />
              {currentErrors.city && <div className="invalid-feedback" data-testid="error-city">{currentErrors.city}</div>}
            </div>

            <div className="form-group">
              <label htmlFor="zip" className="form-label">ZIP Code *</label>
              <input type="text" id="zip" className={`form-control ${submitted && currentErrors.zip ? 'is-invalid' : ''}`} value={form.zip} onChange={e => setForm({ ...form, zip: e.target.value })} data-testid="input-zip" />
              {currentErrors.zip && <div className="invalid-feedback" data-testid="error-zip">{currentErrors.zip}</div>}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="country" className="form-label">Country *</label>
            <select id="country" className={`form-control ${submitted && currentErrors.country ? 'is-invalid' : ''}`} value={form.country} onChange={e => setForm({ ...form, country: e.target.value })} data-testid="select-country">
              <option value="">Select a country</option>
              <option value="US">United States</option>
              <option value="UK">United Kingdom</option>
              <option value="DE">Germany</option>
              <option value="FR">France</option>
              <option value="JP">Japan</option>
              <option value="AU">Australia</option>
            </select>
            {currentErrors.country && <div className="invalid-feedback" data-testid="error-country">{currentErrors.country}</div>}
          </div>

          <div className="form-group">
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
              <input type="checkbox" checked={form.agree} onChange={e => setForm({ ...form, agree: e.target.checked })} data-testid="checkbox-agree" />
              <span className="form-label" style={{ marginBottom: 0 }}>I agree to the terms and conditions *</span>
            </label>
            {currentErrors.agree && <div className="invalid-feedback" data-testid="error-agree">{currentErrors.agree}</div>}
          </div>

          <button type="submit" className="btn btn-primary" data-testid="submit-form-btn" style={{ width: '100%' }}>
            Submit Form
          </button>
        </form>
      </div>
    </div>
  )
}

export default FormValidationPage
