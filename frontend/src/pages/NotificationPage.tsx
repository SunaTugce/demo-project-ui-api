import { useState, useCallback } from 'react'

function NotificationPage() {
  const [notifications, setNotifications] = useState<{ id: number; text: string; type: string }[]>([])
  const [counter, setCounter] = useState(0)

  const messages = [
    { text: 'Action successful!', type: 'success' },
    { text: 'Something went wrong.', type: 'danger' },
    { text: 'Please review your input.', type: 'warning' },
    { text: 'New information available.', type: 'info' },
  ]

  const showNotification = useCallback(() => {
    const msg = messages[Math.floor(Math.random() * messages.length)]
    const id = counter + 1
    setCounter(id)
    setNotifications(prev => [...prev, { id, ...msg }])

    // Auto-dismiss after 5 seconds
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id))
    }, 5000)
  }, [counter])

  const dismissNotification = (id: number) => {
    setNotifications(prev => prev.filter(n => n.id !== id))
  }

  return (
    <div data-testid="notification-page" style={{ maxWidth: 600, margin: '0 auto' }}>
      <div className="page-header">
        <h1 data-testid="page-title">Notification Messages</h1>
        <p>Dynamic notification messages that appear and disappear. Auto-dismiss after 5 seconds.</p>
      </div>

      <button className="btn btn-primary mb-2" onClick={showNotification} data-testid="show-notification-btn">
        Show Notification
      </button>

      <div data-testid="notifications-container">
        {notifications.map(n => (
          <div key={n.id} className={`alert alert-${n.type} flex justify-between items-center`} data-testid={`notification-${n.id}`}>
            <span data-testid={`notification-text-${n.id}`}>{n.text}</span>
            <button onClick={() => dismissNotification(n.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.2rem' }} data-testid={`dismiss-${n.id}`}>
              ×
            </button>
          </div>
        ))}
      </div>

      {notifications.length === 0 && (
        <p style={{ color: 'var(--gray-500)', textAlign: 'center', padding: '2rem 0' }} data-testid="no-notifications">
          No notifications. Click the button to trigger one.
        </p>
      )}
    </div>
  )
}

export default NotificationPage
