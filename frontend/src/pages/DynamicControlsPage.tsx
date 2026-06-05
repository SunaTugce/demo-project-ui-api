import { useState } from 'react'

function DynamicControlsPage() {
  const [checkboxVisible, setCheckboxVisible] = useState(true)
  const [inputEnabled, setInputEnabled] = useState(false)
  const [checked, setChecked] = useState(false)
  const [inputValue, setInputValue] = useState('')
  const [loadingCheckbox, setLoadingCheckbox] = useState(false)
  const [loadingInput, setLoadingInput] = useState(false)

  const toggleCheckbox = () => {
    setLoadingCheckbox(true)
    setTimeout(() => {
      setCheckboxVisible(prev => !prev)
      setLoadingCheckbox(false)
    }, 1500)
  }

  const toggleInput = () => {
    setLoadingInput(true)
    setTimeout(() => {
      setInputEnabled(prev => !prev)
      setLoadingInput(false)
    }, 1500)
  }

  return (
    <div data-testid="dynamic-controls-page" style={{ maxWidth: 500, margin: '0 auto' }}>
      <div className="page-header">
        <h1 data-testid="page-title">Dynamic Controls</h1>
        <p>Elements that are enabled/disabled and added/removed asynchronously.</p>
      </div>

      <div className="card">
        <h3 className="mb-1">Remove/Add Checkbox</h3>
        <div className="flex items-center gap-1" style={{ minHeight: 40 }}>
          {checkboxVisible && (
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <input type="checkbox" checked={checked} onChange={e => setChecked(e.target.checked)} data-testid="dynamic-checkbox" />
              <span>A checkbox</span>
            </label>
          )}
          {!checkboxVisible && <span data-testid="checkbox-gone-message" style={{ color: 'var(--gray-500)' }}>It's gone!</span>}
        </div>
        <button className="btn btn-outline mt-1" onClick={toggleCheckbox} disabled={loadingCheckbox} data-testid="toggle-checkbox-btn">
          {loadingCheckbox ? 'Wait...' : (checkboxVisible ? 'Remove' : 'Add')}
        </button>
        {loadingCheckbox && <span className="ml-1" data-testid="checkbox-loading" style={{ color: 'var(--gray-500)', marginLeft: '0.5rem' }}>Loading...</span>}
      </div>

      <div className="card">
        <h3 className="mb-1">Enable/Disable Input</h3>
        <div className="form-group">
          <input
            type="text"
            className="form-control"
            placeholder={inputEnabled ? 'Type here...' : 'Disabled input'}
            value={inputValue}
            onChange={e => setInputValue(e.target.value)}
            disabled={!inputEnabled}
            data-testid="dynamic-input"
          />
        </div>
        <button className="btn btn-outline" onClick={toggleInput} disabled={loadingInput} data-testid="toggle-input-btn">
          {loadingInput ? 'Wait...' : (inputEnabled ? 'Disable' : 'Enable')}
        </button>
        {loadingInput && <span data-testid="input-loading" style={{ color: 'var(--gray-500)', marginLeft: '0.5rem' }}>Loading...</span>}
        {inputEnabled && !loadingInput && <span data-testid="input-enabled-message" style={{ color: 'var(--success)', marginLeft: '0.5rem' }}>It's enabled!</span>}
      </div>
    </div>
  )
}

export default DynamicControlsPage
