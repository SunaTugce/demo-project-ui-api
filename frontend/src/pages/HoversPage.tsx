import { useState } from 'react'

const users = [
  { name: 'User 1', detail: 'View profile of User 1', avatar: '👤' },
  { name: 'User 2', detail: 'View profile of User 2', avatar: '👩' },
  { name: 'User 3', detail: 'View profile of User 3', avatar: '👨' },
]

function HoversPage() {
  const [hovered, setHovered] = useState<number | null>(null)

  return (
    <div data-testid="hovers-page">
      <div className="page-header">
        <h1 data-testid="page-title">Hovers</h1>
        <p>Practice hover interactions that reveal hidden content.</p>
      </div>

      <div className="grid grid-3">
        {users.map((user, i) => (
          <div
            key={i}
            className="card"
            style={{ textAlign: 'center', position: 'relative', cursor: 'pointer' }}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
            data-testid={`hover-card-${i}`}
          >
            <div style={{ fontSize: '4rem', marginBottom: '0.5rem' }}>{user.avatar}</div>
            {hovered === i && (
              <div
                style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'rgba(0,0,0,0.8)', color: 'white', padding: '0.75rem', borderRadius: '0 0 var(--radius) var(--radius)' }}
                data-testid={`hover-content-${i}`}
              >
                <strong>{user.name}</strong>
                <br />
                <a href="#" style={{ color: '#93c5fd', fontSize: '0.85rem' }} data-testid={`hover-link-${i}`}>{user.detail}</a>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="alert alert-info mt-2" data-testid="hover-status">
        {hovered !== null ? `Hovering over: ${users[hovered].name}` : 'Hover over a card to see additional information'}
      </div>
    </div>
  )
}

export default HoversPage
