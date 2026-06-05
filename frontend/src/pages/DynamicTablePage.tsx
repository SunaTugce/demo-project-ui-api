import { useState, useEffect } from 'react'

interface TableRow {
  id: string; name: string; age: number; email: string; city: string; salary: number; department: string; active: boolean
}

function DynamicTablePage() {
  const [data, setData] = useState<TableRow[]>([])
  const [sortCol, setSortCol] = useState<keyof TableRow>('name')
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc')

  const generateData = () => {
    const names = ['Alice Johnson', 'Bob Smith', 'Charlie Brown', 'Diana Prince', 'Edward Norton', 'Fiona Apple', 'George Wilson', 'Hannah Montana', 'Ivan Petrov', 'Julia Roberts']
    const cities = ['New York', 'London', 'Paris', 'Tokyo', 'Berlin', 'Sydney', 'Toronto', 'Mumbai']
    const depts = ['Engineering', 'Marketing', 'Sales', 'HR', 'Finance']

    const rows: TableRow[] = Array.from({ length: 10 }, (_, i) => ({
      id: `row-${i + 1}`,
      name: names[Math.floor(Math.random() * names.length)],
      age: Math.floor(Math.random() * 40) + 22,
      email: `user${Math.floor(Math.random() * 999)}@example.com`,
      city: cities[Math.floor(Math.random() * cities.length)],
      salary: Math.floor(Math.random() * 80000) + 40000,
      department: depts[Math.floor(Math.random() * depts.length)],
      active: Math.random() > 0.3
    }))
    setData(rows)
  }

  useEffect(() => { generateData() }, [])

  const handleSort = (col: keyof TableRow) => {
    if (sortCol === col) setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    else { setSortCol(col); setSortDir('asc') }
  }

  const sorted = [...data].sort((a, b) => {
    const aVal = a[sortCol]
    const bVal = b[sortCol]
    if (typeof aVal === 'number' && typeof bVal === 'number') return sortDir === 'asc' ? aVal - bVal : bVal - aVal
    return sortDir === 'asc' ? String(aVal).localeCompare(String(bVal)) : String(bVal).localeCompare(String(aVal))
  })

  return (
    <div data-testid="dynamic-table-page">
      <div className="page-header">
        <h1 data-testid="page-title">Dynamic Table</h1>
        <p>Table with randomly generated data on each load. Click column headers to sort.</p>
      </div>

      <button className="btn btn-primary mb-2" onClick={generateData} data-testid="refresh-table-btn">Refresh Data</button>

      <div className="card table-container">
        <table data-testid="dynamic-table">
          <thead>
            <tr>
              {(['name', 'age', 'email', 'city', 'salary', 'department', 'active'] as (keyof TableRow)[]).map(col => (
                <th key={col} onClick={() => handleSort(col)} style={{ cursor: 'pointer' }} data-testid={`th-${col}`}>
                  {col.charAt(0).toUpperCase() + col.slice(1)} {sortCol === col ? (sortDir === 'asc' ? '↑' : '↓') : ''}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sorted.map((row, i) => (
              <tr key={row.id} data-testid={`table-row-${i}`}>
                <td data-testid={`cell-name-${i}`}>{row.name}</td>
                <td data-testid={`cell-age-${i}`}>{row.age}</td>
                <td data-testid={`cell-email-${i}`}>{row.email}</td>
                <td data-testid={`cell-city-${i}`}>{row.city}</td>
                <td data-testid={`cell-salary-${i}`}>${row.salary.toLocaleString()}</td>
                <td data-testid={`cell-dept-${i}`}>{row.department}</td>
                <td data-testid={`cell-active-${i}`}><span className={`badge ${row.active ? 'badge-success' : 'badge-danger'}`}>{row.active ? 'Active' : 'Inactive'}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default DynamicTablePage
