import { useState, useEffect } from 'react'

function ContextMenuPage() {
  const [menuVisible, setMenuVisible] = useState(false)
  const [menuPos, setMenuPos] = useState({ x: 0, y: 0 })
  const [lastAction, setLastAction] = useState('')

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault()
    setMenuPos({ x: e.clientX, y: e.clientY })
    setMenuVisible(true)
  }

  const handleMenuAction = (action: string) => {
    setLastAction(action)
    setMenuVisible(false)
  }

  useEffect(() => {
    const close = () => setMenuVisible(false)
    document.addEventListener('click', close)
    return () => document.removeEventListener('click', close)
  }, [])

  return (
    <div data-testid="context-menu-page" style={{ maxWidth: 600, margin: '0 auto' }}>
      <div className="page-header">
        <h1 data-testid="page-title">Context Menu</h1>
        <p>Practice handling custom right-click context menus.</p>
      </div>

      <div
        className="card"
        onContextMenu={handleContextMenu}
        style={{ minHeight: 250, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px dashed var(--gray-300)', cursor: 'context-menu' }}
        data-testid="context-menu-area"
      >
        <p style={{ color: 'var(--gray-500)', fontSize: '1.1rem' }}>Right-click in this area to see the custom context menu</p>
      </div>

      {menuVisible && (
        <div
          style={{ position: 'fixed', top: menuPos.y, left: menuPos.x, background: 'white', border: '1px solid var(--gray-200)', borderRadius: 'var(--radius)', boxShadow: 'var(--shadow-lg)', zIndex: 1000, minWidth: 150 }}
          data-testid="context-menu"
        >
          {['Cut', 'Copy', 'Paste', 'Delete', 'Select All'].map(action => (
            <div
              key={action}
              onClick={() => handleMenuAction(action)}
              style={{ padding: '0.5rem 1rem', cursor: 'pointer', borderBottom: '1px solid var(--gray-100)', fontSize: '0.9rem' }}
              data-testid={`menu-item-${action.toLowerCase().replace(/\s/g, '-')}`}
              onMouseEnter={e => (e.currentTarget.style.background = 'var(--gray-100)')}
              onMouseLeave={e => (e.currentTarget.style.background = 'white')}
            >
              {action}
            </div>
          ))}
        </div>
      )}

      {lastAction && (
        <div className="alert alert-info mt-2" data-testid="context-menu-result">
          Last action: <strong>{lastAction}</strong>
        </div>
      )}
    </div>
  )
}

export default ContextMenuPage
