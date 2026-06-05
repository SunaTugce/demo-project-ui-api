import { Link } from 'react-router-dom'

interface PracticeCard {
  title: string
  description: string
  path: string
  category: string
}

const pages: PracticeCard[] = [
  // Auth
  { title: 'Test Login Page', category: 'Authentication', path: '/login', description: 'Practice automating login workflows with email and password authentication.' },
  { title: 'Test Register Page', category: 'Authentication', path: '/register', description: 'Practice automating user registration with form validation.' },
  { title: 'Forgot Password', category: 'Authentication', path: '/forgot-password', description: 'Practice automating the forgot password flow.' },
  { title: 'OTP Login', category: 'Authentication', path: '/otp-login', description: 'Practice automating one-time password authentication.' },
  // Forms
  { title: 'Web Inputs', category: 'Form Interactions', path: '/inputs', description: 'Practice with text, number, date, email, and other input types.' },
  { title: 'Form Validation', category: 'Form Interactions', path: '/form-validation', description: 'Practice validating forms with required fields and patterns.' },
  { title: 'Checkboxes', category: 'Form Interactions', path: '/checkboxes', description: 'Practice enabling and disabling checkboxes.' },
  { title: 'Radio Buttons', category: 'Form Interactions', path: '/radio-buttons', description: 'Practice selecting radio button options.' },
  { title: 'Dropdown List', category: 'Form Interactions', path: '/dropdown', description: 'Practice selecting options from dropdown menus.' },
  { title: 'Autocomplete', category: 'Form Interactions', path: '/autocomplete', description: 'Practice with typeahead/autocomplete inputs.' },
  // Dynamic
  { title: 'Dynamic Table', category: 'Dynamic Content', path: '/dynamic-table', description: 'Table with randomly generated data on each page load.' },
  { title: 'Dynamic Loading', category: 'Dynamic Content', path: '/dynamic-loading', description: 'Content that appears after a configurable delay.' },
  { title: 'Dynamic Controls', category: 'Dynamic Content', path: '/dynamic-controls', description: 'Controls that are enabled/disabled asynchronously.' },
  { title: 'Add/Remove Elements', category: 'Dynamic Content', path: '/add-remove-elements', description: 'Dynamically adding and removing DOM elements.' },
  { title: 'Notification Message', category: 'Dynamic Content', path: '/notification-message', description: 'Dynamic notification messages that appear and disappear.' },
  // Advanced UI
  { title: 'Drag and Drop', category: 'Advanced UI', path: '/drag-and-drop', description: 'Practice drag and drop interactions between containers.' },
  { title: 'Horizontal Slider', category: 'Advanced UI', path: '/horizontal-slider', description: 'Practice controlling range/slider inputs.' },
  { title: 'Hovers', category: 'Advanced UI', path: '/hovers', description: 'Practice hover interactions that reveal hidden content.' },
  { title: 'Key Presses', category: 'Advanced UI', path: '/key-presses', description: 'Practice detecting and verifying key press events.' },
  { title: 'Context Menu', category: 'Advanced UI', path: '/context-menu', description: 'Practice handling right-click context menus.' },
  { title: 'Infinite Scroll', category: 'Advanced UI', path: '/infinite-scroll', description: 'Practice scrolling that loads more content dynamically.' },
  // Files
  { title: 'File Upload', category: 'File Operations', path: '/upload', description: 'Practice uploading files via drag-and-drop or file picker.' },
  { title: 'File Download', category: 'File Operations', path: '/download', description: 'Practice downloading files and verifying downloads.' },
]

function HomePage() {
  const categories = [...new Set(pages.map(p => p.category))]

  return (
    <div data-testid="home-page">
      <div className="page-header">
        <h1 data-testid="page-title">Test Automation Practice Website</h1>
        <p>A collection of web pages and REST APIs designed for practicing test automation with Selenium, Playwright, Cypress, and more.</p>
      </div>

      <div className="alert alert-info" data-testid="api-info">
        <strong>REST API:</strong> Full CRUD API with Swagger docs available at{' '}
        <a href="/api/api-docs" target="_blank" rel="noopener noreferrer">/api/api-docs</a>.
        Demo credentials: <code>test@example.com</code> / <code>Password123!</code>
      </div>

      {categories.map(category => (
        <section key={category} style={{ marginBottom: '2rem' }}>
          <h2 style={{ marginBottom: '1rem', color: 'var(--gray-700)' }} data-testid={`category-${category.toLowerCase().replace(/\s+/g, '-')}`}>
            {category}
          </h2>
          <div className="grid grid-3">
            {pages.filter(p => p.category === category).map(page => (
              <div className="card" key={page.path} data-testid={`card-${page.path.slice(1)}`}>
                <h3>{page.title}</h3>
                <p>{page.description}</p>
                <Link to={page.path} className="btn btn-primary mt-2" data-testid={`link-${page.path.slice(1)}`}>
                  Try it out
                </Link>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}

export default HomePage
