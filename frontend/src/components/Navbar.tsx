import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="navbar" data-testid="navbar">
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Link to="/" className="navbar-brand" data-testid="navbar-brand">
          Test Automation Practice
        </Link>
        <ul className="navbar-nav">
          <li><Link to="/" data-testid="nav-home">Home</Link></li>
          <li><Link to="/login" data-testid="nav-login">Login</Link></li>
          <li>
            <a href="/api/api-docs" target="_blank" rel="noopener noreferrer" data-testid="nav-api-docs">
              API Docs
            </a>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar
