import { useState, useEffect, useRef, useCallback } from 'react'

function InfiniteScrollPage() {
  const [items, setItems] = useState<string[]>(() => Array.from({ length: 20 }, (_, i) => `Item ${i + 1}`))
  const [loading, setLoading] = useState(false)
  const loaderRef = useRef<HTMLDivElement>(null)

  const loadMore = useCallback(() => {
    setLoading(true)
    setTimeout(() => {
      setItems(prev => {
        const start = prev.length + 1
        const newItems = Array.from({ length: 10 }, (_, i) => `Item ${start + i}`)
        return [...prev, ...newItems]
      })
      setLoading(false)
    }, 1000)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && !loading) {
        loadMore()
      }
    }, { threshold: 0.1 })

    if (loaderRef.current) observer.observe(loaderRef.current)
    return () => observer.disconnect()
  }, [loading, loadMore])

  return (
    <div data-testid="infinite-scroll-page" style={{ maxWidth: 600, margin: '0 auto' }}>
      <div className="page-header">
        <h1 data-testid="page-title">Infinite Scroll</h1>
        <p>Scroll down to load more items automatically. Practice handling lazy-loaded content.</p>
      </div>

      <div className="card" style={{ maxHeight: 500, overflow: 'auto' }} data-testid="scroll-container">
        {items.map((item, i) => (
          <div key={i} style={{ padding: '0.75rem', borderBottom: '1px solid var(--gray-200)' }} data-testid={`scroll-item-${i}`}>
            {item}
          </div>
        ))}

        <div ref={loaderRef} data-testid="scroll-loader" style={{ padding: '1rem', textAlign: 'center' }}>
          {loading && <span data-testid="scroll-loading">Loading more items...</span>}
        </div>
      </div>

      <div className="alert alert-info mt-2" data-testid="scroll-count">
        Total items loaded: <strong>{items.length}</strong>
      </div>
    </div>
  )
}

export default InfiniteScrollPage
