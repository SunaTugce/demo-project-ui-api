import { useState, useEffect } from 'react'

function KeyPressesPage() {
  const [lastKey, setLastKey] = useState('')
  const [keyCode, setKeyCode] = useState('')
  const [keyHistory, setKeyHistory] = useState<string[]>([])

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      setLastKey(e.key)
      setKeyCode(e.code)
      setKeyHistory(prev => [`${e.key} (${e.code})`, ...prev].slice(0, 10))
    }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [])

  return (
    <div data-testid="key-presses-page" style={{ maxWidth: 500, margin: '0 auto' }}>
      <div className="page-header">
        <h1 data-testid="page-title">Key Presses</h1>
        <p>Press any key and see the result. Practice detecting key press events.</p>
      </div>

      <div className="card text-center">
        <p style={{ color: 'var(--gray-500)', marginBottom: '1rem' }}>Press any key on your keyboard</p>

        {lastKey ? (
          <div>
            <div style={{ fontSize: '3rem', fontWeight: 700, color: 'var(--primary)', padding: '1rem', background: 'var(--gray-100)', borderRadius: 'var(--radius)', display: 'inline-block', minWidth: 80 }} data-testid="last-key-display">
              {lastKey}
            </div>
            <p className="mt-1" data-testid="key-code-display">Key Code: <code>{keyCode}</code></p>
          </div>
        ) : (
          <div style={{ fontSize: '1.5rem', color: 'var(--gray-300)', padding: '2rem' }} data-testid="no-key-pressed">
            Waiting for key press...
          </div>
        )}
      </div>

      {keyHistory.length > 0 && (
        <div className="card">
          <h3 className="mb-1">Key History (last 10)</h3>
          <ul style={{ listStyle: 'none' }} data-testid="key-history">
            {keyHistory.map((k, i) => (
              <li key={i} style={{ padding: '0.25rem 0', borderBottom: '1px solid var(--gray-100)', fontSize: '0.9rem' }} data-testid={`key-history-${i}`}>
                {k}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

export default KeyPressesPage
