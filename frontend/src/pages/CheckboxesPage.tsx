import { useState } from 'react'

function CheckboxesPage() {
  const [checkboxes, setCheckboxes] = useState([
    { id: 'cb1', label: 'Checkbox 1', checked: false },
    { id: 'cb2', label: 'Checkbox 2', checked: true },
    { id: 'cb3', label: 'Checkbox 3 (disabled)', checked: false, disabled: true },
    { id: 'cb4', label: 'Checkbox 4', checked: false },
  ])

  const toggleCheckbox = (id: string) => {
    setCheckboxes(prev => prev.map(cb => cb.id === id && !cb.disabled ? { ...cb, checked: !cb.checked } : cb))
  }

  const checkedCount = checkboxes.filter(cb => cb.checked).length

  return (
    <div data-testid="checkboxes-page" style={{ maxWidth: 500, margin: '0 auto' }}>
      <div className="page-header">
        <h1 data-testid="page-title">Checkboxes</h1>
        <p>Practice enabling and disabling checkboxes in automated tests.</p>
      </div>

      <div className="card">
        <h3 className="mb-2">Select options:</h3>
        {checkboxes.map(cb => (
          <div key={cb.id} style={{ marginBottom: '0.75rem' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: cb.disabled ? 'not-allowed' : 'pointer' }}>
              <input
                type="checkbox"
                checked={cb.checked}
                onChange={() => toggleCheckbox(cb.id)}
                disabled={cb.disabled}
                data-testid={`checkbox-${cb.id}`}
              />
              <span data-testid={`label-${cb.id}`}>{cb.label}</span>
            </label>
          </div>
        ))}

        <div className="mt-2 alert alert-info" data-testid="checkbox-result">
          <strong>Selected:</strong> {checkedCount} of {checkboxes.length} checkboxes are checked.
        </div>

        <div className="flex gap-1 mt-2">
          <button className="btn btn-primary" onClick={() => setCheckboxes(prev => prev.map(cb => cb.disabled ? cb : { ...cb, checked: true }))} data-testid="check-all-btn">Check All</button>
          <button className="btn btn-outline" onClick={() => setCheckboxes(prev => prev.map(cb => cb.disabled ? cb : { ...cb, checked: false }))} data-testid="uncheck-all-btn">Uncheck All</button>
        </div>
      </div>
    </div>
  )
}

export default CheckboxesPage
