import { useState } from 'react'

function RadioButtonsPage() {
  const [color, setColor] = useState('')
  const [size, setSize] = useState('')
  const [language, setLanguage] = useState('')

  return (
    <div data-testid="radio-buttons-page" style={{ maxWidth: 500, margin: '0 auto' }}>
      <div className="page-header">
        <h1 data-testid="page-title">Radio Buttons</h1>
        <p>Practice selecting radio button options in automated tests.</p>
      </div>

      <div className="card">
        <h3 className="mb-1">Favorite Color</h3>
        {['Red', 'Blue', 'Green', 'Yellow'].map(c => (
          <label key={c} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', cursor: 'pointer' }}>
            <input type="radio" name="color" value={c.toLowerCase()} checked={color === c.toLowerCase()} onChange={e => setColor(e.target.value)} data-testid={`radio-color-${c.toLowerCase()}`} />
            {c}
          </label>
        ))}
        {color && <div className="valid-feedback" data-testid="color-result">Selected color: {color}</div>}
      </div>

      <div className="card">
        <h3 className="mb-1">T-Shirt Size</h3>
        {['Small', 'Medium', 'Large', 'XL'].map(s => (
          <label key={s} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', cursor: 'pointer' }}>
            <input type="radio" name="size" value={s.toLowerCase()} checked={size === s.toLowerCase()} onChange={e => setSize(e.target.value)} data-testid={`radio-size-${s.toLowerCase()}`} />
            {s}
          </label>
        ))}
        {size && <div className="valid-feedback" data-testid="size-result">Selected size: {size}</div>}
      </div>

      <div className="card">
        <h3 className="mb-1">Programming Language</h3>
        {[{ label: 'JavaScript', value: 'js' }, { label: 'Python', value: 'python' }, { label: 'Java', value: 'java' }, { label: 'C# (disabled)', value: 'csharp', disabled: true }].map(lang => (
          <label key={lang.value} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', cursor: lang.disabled ? 'not-allowed' : 'pointer', opacity: lang.disabled ? 0.5 : 1 }}>
            <input type="radio" name="language" value={lang.value} checked={language === lang.value} onChange={e => setLanguage(e.target.value)} disabled={lang.disabled} data-testid={`radio-lang-${lang.value}`} />
            {lang.label}
          </label>
        ))}
        {language && <div className="valid-feedback" data-testid="language-result">Selected: {language}</div>}
      </div>
    </div>
  )
}

export default RadioButtonsPage
