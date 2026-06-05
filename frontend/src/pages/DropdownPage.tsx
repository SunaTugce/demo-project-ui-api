import { useState } from 'react'

function DropdownPage() {
  const [single, setSingle] = useState('')
  const [multi, setMulti] = useState<string[]>([])

  const fruits = ['Apple', 'Banana', 'Cherry', 'Date', 'Elderberry', 'Fig', 'Grape']
  const countries = ['United States', 'United Kingdom', 'Germany', 'France', 'Japan', 'Australia', 'Canada', 'Brazil']

  return (
    <div data-testid="dropdown-page" style={{ maxWidth: 500, margin: '0 auto' }}>
      <div className="page-header">
        <h1 data-testid="page-title">Dropdown List</h1>
        <p>Practice selecting options from dropdown menus.</p>
      </div>

      <div className="card">
        <h3 className="mb-1">Single Select Dropdown</h3>
        <div className="form-group">
          <label htmlFor="fruit-select" className="form-label">Select a fruit:</label>
          <select id="fruit-select" className="form-control" value={single} onChange={e => setSingle(e.target.value)} data-testid="select-fruit">
            <option value="">-- Please select --</option>
            {fruits.map(f => <option key={f} value={f.toLowerCase()}>{f}</option>)}
          </select>
        </div>
        {single && <div className="alert alert-info" data-testid="single-result">You selected: <strong>{single}</strong></div>}
      </div>

      <div className="card">
        <h3 className="mb-1">Multi-Select Dropdown</h3>
        <div className="form-group">
          <label htmlFor="country-select" className="form-label">Select countries (hold Ctrl/Cmd to select multiple):</label>
          <select
            id="country-select"
            className="form-control"
            multiple
            size={5}
            value={multi}
            onChange={e => setMulti(Array.from(e.target.selectedOptions, opt => opt.value))}
            data-testid="select-country-multi"
          >
            {countries.map(c => <option key={c} value={c.toLowerCase().replace(/\s+/g, '-')}>{c}</option>)}
          </select>
        </div>
        {multi.length > 0 && (
          <div className="alert alert-info" data-testid="multi-result">
            Selected ({multi.length}): <strong>{multi.join(', ')}</strong>
          </div>
        )}
      </div>
    </div>
  )
}

export default DropdownPage
