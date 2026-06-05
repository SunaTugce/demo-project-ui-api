# Test Automation Practice

A self-contained web application designed for practicing test automation (UI and API). Built with Node.js/Express backend and React frontend.

## Quick Start

### Option 1: Docker Compose (Recommended)

```bash
docker-compose up --build
```

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001
- **Swagger Docs**: http://localhost:3001/api/api-docs

### Option 2: Local Development

#### Backend
```bash
cd backend
npm install
npm run seed   # Create demo user and sample data
npm run dev    # Starts on port 3001
```

#### Frontend
```bash
cd frontend
npm install
npm run dev    # Starts on port 3000 (proxies /api to backend)
```

## Demo Credentials

| Email | Password |
|-------|----------|
| test@example.com | Password123! |

## Features

### REST API (Swagger Documented)
- **Health Check** — `GET /api/health-check`
- **User Auth** — Register, Login, Profile, Forgot Password, Change Password
- **Notes CRUD** — Create, Read, Update, Delete notes with categories
- **File Operations** — Upload, Download, Secure Download
- **Utilities** — Random Number, IP Address, HTTP Status Codes, Dynamic Data

### UI Pages for Test Automation

#### Authentication
- Login Page — `/login`
- Register Page — `/register`
- Forgot Password — `/forgot-password`
- OTP Login — `/otp-login`

#### Form Interactions
- Web Inputs (text, number, date, email, etc.) — `/inputs`
- Form Validation — `/form-validation`
- Checkboxes — `/checkboxes`
- Radio Buttons — `/radio-buttons`
- Dropdown Lists — `/dropdown`
- Autocomplete — `/autocomplete`

#### Dynamic Content
- Dynamic Table — `/dynamic-table`
- Dynamic Loading (configurable delay) — `/dynamic-loading`
- Dynamic Controls — `/dynamic-controls`
- Add/Remove Elements — `/add-remove-elements`
- Notification Messages — `/notification-message`

#### Advanced UI Interactions
- Drag and Drop — `/drag-and-drop`
- Horizontal Slider — `/horizontal-slider`
- Hovers — `/hovers`
- Key Presses — `/key-presses`
- Context Menu — `/context-menu`
- Infinite Scroll — `/infinite-scroll`

#### File Operations
- File Upload — `/upload`
- File Download — `/download`

## Test Automation Ready

All interactive elements include `data-testid` attributes for stable test selectors. The application is designed to work with:

- **Selenium WebDriver**
- **Playwright**
- **Cypress**
- **WebdriverIO**
- **Postman** (API testing)
- **REST Assured** (API testing)

## Tech Stack

- **Backend**: Node.js, Express, TypeScript, SQLite (better-sqlite3), JWT
- **Frontend**: React, Vite, TypeScript, React Router
- **Infrastructure**: Docker, Docker Compose, Nginx

## API Authentication

1. Login via `POST /api/users/login` with email and password
2. Receive a JWT token in the response
3. Include the token in subsequent requests via `x-auth-token` header

## Project Structure

```
├── docker-compose.yml
├── backend/
│   ├── src/
│   │   ├── index.ts          # Express server entry
│   │   ├── seed.ts           # Database seeding script
│   │   ├── config/           # Database config
│   │   ├── middleware/       # Auth & error handling
│   │   ├── routes/           # API route handlers
│   │   └── swagger/          # OpenAPI specification
│   └── uploads/              # File upload storage
├── frontend/
│   ├── src/
│   │   ├── App.tsx           # Router setup
│   │   ├── pages/            # Page components
│   │   └── components/       # Shared components
│   └── nginx.conf            # Production proxy config
└── README.md
```
