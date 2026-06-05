import { useState } from 'react'

function AddRemoveElementsPage() {
  const [elements, setElements] = useState<string[]>([])

  const addElement = () => {
    setElements(prev => [...prev, `Element ${prev.length + 1}`])
  }

  const removeElement = (index: number) => {
    setElements(prev => prev.filter((_, i) => i !== index))
  }

  return (
    <div data-testid="add-remove-elements-page" style={{ maxWidth: 500, margin: '0 auto' }}>
      <div className="page-header">
        <h1 data-testid="page-title">Add/Remove Elements</h1>
        <p>Practice adding and removing DOM elements dynamically.</p>
      </div>

      <div className="card">
        <button className="btn btn-primary mb-2" onClick={addElement} data-testid="add-element-btn">
          Add Element
        </button>

        <div data-testid="elements-container">
          {elements.map((el, i) => (
            <div key={i} className="flex items-center justify-between" style={{ padding: '0.5rem', marginBottom: '0.5rem', background: 'var(--gray-100)', borderRadius: 'var(--radius)' }} data-testid={`element-${i}`}>
              <span data-testid={`element-text-${i}`}>{el}</span>
              <button className="btn btn-danger" onClick={() => removeElement(i)} data-testid={`delete-element-${i}`} style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem' }}>
                Delete
              </button>
            </div>
          ))}
        </div>

        {elements.length === 0 && (
          <p style={{ color: 'var(--gray-500)', textAlign: 'center', padding: '2rem 0' }} data-testid="no-elements-message">
            No elements added yet. Click "Add Element" to begin.
          </p>
        )}

        <div className="mt-2 alert alert-info" data-testid="element-count">
          Total elements: <strong>{elements.length}</strong>
        </div>
      </div>
    </div>
  )
}

export default AddRemoveElementsPage
