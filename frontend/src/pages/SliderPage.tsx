import { useState } from 'react'

function SliderPage() {
  const [value, setValue] = useState(50)

  return (
    <div data-testid="slider-page" style={{ maxWidth: 500, margin: '0 auto' }}>
      <div className="page-header">
        <h1 data-testid="page-title">Horizontal Slider</h1>
        <p>Practice controlling range/slider inputs in automated tests.</p>
      </div>

      <div className="card">
        <div className="form-group">
          <label htmlFor="slider" className="form-label">Adjust the slider (0 - 100):</label>
          <input
            type="range"
            id="slider"
            min="0"
            max="100"
            step="1"
            value={value}
            onChange={e => setValue(parseInt(e.target.value))}
            style={{ width: '100%' }}
            data-testid="horizontal-slider"
          />
        </div>

        <div className="flex justify-between" style={{ fontSize: '0.85rem', color: 'var(--gray-500)' }}>
          <span>0</span>
          <span data-testid="slider-value" style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--primary)' }}>{value}</span>
          <span>100</span>
        </div>

        <div className="mt-2" style={{ height: 20, background: 'var(--gray-200)', borderRadius: 10, overflow: 'hidden' }}>
          <div style={{ width: `${value}%`, height: '100%', background: 'var(--primary)', transition: 'width 0.2s' }} data-testid="slider-progress" />
        </div>

        <div className="flex gap-1 mt-2">
          <button className="btn btn-outline" onClick={() => setValue(0)} data-testid="slider-min-btn">Min</button>
          <button className="btn btn-outline" onClick={() => setValue(50)} data-testid="slider-mid-btn">Mid</button>
          <button className="btn btn-outline" onClick={() => setValue(100)} data-testid="slider-max-btn">Max</button>
        </div>
      </div>
    </div>
  )
}

export default SliderPage
