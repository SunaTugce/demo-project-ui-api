import { useState } from 'react'

const SUGGESTIONS = [
  'JavaScript', 'TypeScript', 'Python', 'Java', 'C#', 'C++', 'Go', 'Rust',
  'Ruby', 'PHP', 'Swift', 'Kotlin', 'Scala', 'Perl', 'Haskell', 'Elixir',
  'Dart', 'R', 'MATLAB', 'Julia', 'Lua', 'Objective-C', 'Assembly'
]

function AutocompletePage() {
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState('')
  const [showSuggestions, setShowSuggestions] = useState(false)

  const filtered = query.length > 0
    ? SUGGESTIONS.filter(s => s.toLowerCase().includes(query.toLowerCase()))
    : []

  const handleSelect = (value: string) => {
    setSelected(value)
    setQuery(value)
    setShowSuggestions(false)
  }

  return (
    <div data-testid="autocomplete-page" style={{ maxWidth: 500, margin: '0 auto' }}>
      <div className="page-header">
        <h1 data-testid="page-title">Autocomplete</h1>
        <p>Practice handling autocomplete/typeahead inputs in automated tests.</p>
      </div>

      <div className="card">
        <div className="form-group" style={{ position: 'relative' }}>
          <label htmlFor="autocomplete-input" className="form-label">Search Programming Languages:</label>
          <input
            type="text"
            id="autocomplete-input"
            className="form-control"
            placeholder="Start typing a language..."
            value={query}
            onChange={e => { setQuery(e.target.value); setShowSuggestions(true); setSelected(''); }}
            onFocus={() => setShowSuggestions(true)}
            onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
            autoComplete="off"
            data-testid="autocomplete-input"
          />
          {showSuggestions && filtered.length > 0 && (
            <ul
              style={{ position: 'absolute', top: '100%', left: 0, right: 0, background: 'white', border: '1px solid var(--gray-200)', borderRadius: 'var(--radius)', listStyle: 'none', maxHeight: 200, overflow: 'auto', zIndex: 10, boxShadow: 'var(--shadow-lg)' }}
              data-testid="autocomplete-suggestions"
            >
              {filtered.map(item => (
                <li
                  key={item}
                  onClick={() => handleSelect(item)}
                  style={{ padding: '0.5rem 0.75rem', cursor: 'pointer', borderBottom: '1px solid var(--gray-100)' }}
                  data-testid={`suggestion-${item.toLowerCase()}`}
                  onMouseEnter={e => (e.currentTarget.style.background = 'var(--gray-100)')}
                  onMouseLeave={e => (e.currentTarget.style.background = 'white')}
                >
                  {item}
                </li>
              ))}
            </ul>
          )}
          {showSuggestions && query.length > 0 && filtered.length === 0 && (
            <div style={{ position: 'absolute', top: '100%', left: 0, right: 0, background: 'white', border: '1px solid var(--gray-200)', borderRadius: 'var(--radius)', padding: '0.5rem 0.75rem', color: 'var(--gray-500)' }} data-testid="no-suggestions">
              No results found
            </div>
          )}
        </div>

        {selected && (
          <div className="alert alert-success" data-testid="autocomplete-result">
            Selected: <strong>{selected}</strong>
          </div>
        )}
      </div>
    </div>
  )
}

export default AutocompletePage
