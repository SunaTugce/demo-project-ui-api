import { useState, DragEvent } from 'react'

function DragDropPage() {
  const [listA, setListA] = useState(['Item 1', 'Item 2', 'Item 3', 'Item 4'])
  const [listB, setListB] = useState<string[]>([])
  const [dragging, setDragging] = useState<string | null>(null)

  const handleDragStart = (item: string) => {
    setDragging(item)
  }

  const handleDropA = (e: DragEvent) => {
    e.preventDefault()
    if (dragging && !listA.includes(dragging)) {
      setListA(prev => [...prev, dragging])
      setListB(prev => prev.filter(i => i !== dragging))
    }
    setDragging(null)
  }

  const handleDropB = (e: DragEvent) => {
    e.preventDefault()
    if (dragging && !listB.includes(dragging)) {
      setListB(prev => [...prev, dragging])
      setListA(prev => prev.filter(i => i !== dragging))
    }
    setDragging(null)
  }

  const handleDragOver = (e: DragEvent) => {
    e.preventDefault()
  }

  return (
    <div data-testid="drag-drop-page">
      <div className="page-header">
        <h1 data-testid="page-title">Drag and Drop</h1>
        <p>Practice drag and drop interactions. Drag items between Column A and Column B.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
        <div
          className="card"
          onDrop={handleDropA}
          onDragOver={handleDragOver}
          style={{ minHeight: 300, border: dragging ? '2px dashed var(--primary)' : undefined }}
          data-testid="column-a"
        >
          <h3 className="mb-2">Column A</h3>
          {listA.map(item => (
            <div
              key={item}
              draggable
              onDragStart={() => handleDragStart(item)}
              style={{ padding: '0.75rem', background: 'var(--gray-100)', borderRadius: 'var(--radius)', marginBottom: '0.5rem', cursor: 'grab', border: '1px solid var(--gray-200)' }}
              data-testid={`draggable-${item.toLowerCase().replace(/\s/g, '-')}`}
            >
              {item}
            </div>
          ))}
          {listA.length === 0 && <p style={{ color: 'var(--gray-500)', textAlign: 'center', padding: '2rem 0' }}>Drop items here</p>}
        </div>

        <div
          className="card"
          onDrop={handleDropB}
          onDragOver={handleDragOver}
          style={{ minHeight: 300, border: dragging ? '2px dashed var(--success)' : undefined }}
          data-testid="column-b"
        >
          <h3 className="mb-2">Column B</h3>
          {listB.map(item => (
            <div
              key={item}
              draggable
              onDragStart={() => handleDragStart(item)}
              style={{ padding: '0.75rem', background: '#ecfdf5', borderRadius: 'var(--radius)', marginBottom: '0.5rem', cursor: 'grab', border: '1px solid #a7f3d0' }}
              data-testid={`draggable-${item.toLowerCase().replace(/\s/g, '-')}`}
            >
              {item}
            </div>
          ))}
          {listB.length === 0 && <p style={{ color: 'var(--gray-500)', textAlign: 'center', padding: '2rem 0' }}>Drop items here</p>}
        </div>
      </div>

      <div className="alert alert-info mt-2" data-testid="drag-drop-status">
        Column A: {listA.length} items | Column B: {listB.length} items
      </div>
    </div>
  )
}

export default DragDropPage
