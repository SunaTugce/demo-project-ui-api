import { useState } from 'react'

function WebInputsPage() {
  const [values, setValues] = useState({
    text: '', number: '', password: '', date: '', email: '', url: '', tel: '', color: '#000000', range: '50', textarea: ''
  })

  const handleChange = (field: string, value: string) => {
    setValues(prev => ({ ...prev, [field]: value }))
  }

  return (
    <div data-testid="web-inputs-page">
      <div className="page-header">
        <h1 data-testid="page-title">Web Inputs</h1>
        <p>Practice interacting with various HTML input types.</p>
      </div>

      <div className="card">
        <div className="grid grid-2">
          <div className="form-group">
            <label htmlFor="input-text" className="form-label">Text Input</label>
            <input type="text" id="input-text" className="form-control" placeholder="Enter text" value={values.text} onChange={e => handleChange('text', e.target.value)} data-testid="input-text" />
            {values.text && <div className="valid-feedback" data-testid="text-display">Value: {values.text}</div>}
          </div>

          <div className="form-group">
            <label htmlFor="input-number" className="form-label">Number Input</label>
            <input type="number" id="input-number" className="form-control" placeholder="Enter number" value={values.number} onChange={e => handleChange('number', e.target.value)} min="0" max="100" data-testid="input-number" />
            {values.number && <div className="valid-feedback" data-testid="number-display">Value: {values.number}</div>}
          </div>

          <div className="form-group">
            <label htmlFor="input-password" className="form-label">Password Input</label>
            <input type="password" id="input-password" className="form-control" placeholder="Enter password" value={values.password} onChange={e => handleChange('password', e.target.value)} data-testid="input-password" />
            {values.password && <div className="valid-feedback" data-testid="password-display">Length: {values.password.length}</div>}
          </div>

          <div className="form-group">
            <label htmlFor="input-date" className="form-label">Date Input</label>
            <input type="date" id="input-date" className="form-control" value={values.date} onChange={e => handleChange('date', e.target.value)} data-testid="input-date" />
            {values.date && <div className="valid-feedback" data-testid="date-display">Value: {values.date}</div>}
          </div>

          <div className="form-group">
            <label htmlFor="input-email" className="form-label">Email Input</label>
            <input type="email" id="input-email" className="form-control" placeholder="Enter email" value={values.email} onChange={e => handleChange('email', e.target.value)} data-testid="input-email" />
            {values.email && <div className="valid-feedback" data-testid="email-display">Value: {values.email}</div>}
          </div>

          <div className="form-group">
            <label htmlFor="input-url" className="form-label">URL Input</label>
            <input type="url" id="input-url" className="form-control" placeholder="https://example.com" value={values.url} onChange={e => handleChange('url', e.target.value)} data-testid="input-url" />
          </div>

          <div className="form-group">
            <label htmlFor="input-tel" className="form-label">Phone Input</label>
            <input type="tel" id="input-tel" className="form-control" placeholder="+1 (555) 123-4567" value={values.tel} onChange={e => handleChange('tel', e.target.value)} data-testid="input-tel" />
          </div>

          <div className="form-group">
            <label htmlFor="input-color" className="form-label">Color Input</label>
            <input type="color" id="input-color" value={values.color} onChange={e => handleChange('color', e.target.value)} data-testid="input-color" style={{ width: '100%', height: '38px' }} />
            <div className="valid-feedback" data-testid="color-display">Value: {values.color}</div>
          </div>

          <div className="form-group">
            <label htmlFor="input-range" className="form-label">Range Input (0-100)</label>
            <input type="range" id="input-range" min="0" max="100" value={values.range} onChange={e => handleChange('range', e.target.value)} data-testid="input-range" style={{ width: '100%' }} />
            <div className="valid-feedback" data-testid="range-display">Value: {values.range}</div>
          </div>

          <div className="form-group">
            <label htmlFor="input-textarea" className="form-label">Textarea</label>
            <textarea id="input-textarea" className="form-control" rows={3} placeholder="Enter multi-line text" value={values.textarea} onChange={e => handleChange('textarea', e.target.value)} data-testid="input-textarea" />
            {values.textarea && <div className="valid-feedback" data-testid="textarea-display">Characters: {values.textarea.length}</div>}
          </div>
        </div>

        <button className="btn btn-outline mt-2" onClick={() => setValues({ text: '', number: '', password: '', date: '', email: '', url: '', tel: '', color: '#000000', range: '50', textarea: '' })} data-testid="clear-all-btn">
          Clear All
        </button>
      </div>
    </div>
  )
}

export default WebInputsPage
