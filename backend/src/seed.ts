import bcrypt from 'bcryptjs';
import { v4 as uuidv4 } from 'uuid';
import db, { initializeDatabase } from './config/database';

initializeDatabase();

const DEMO_USER_ID = uuidv4();
const DEMO_EMAIL = 'test@example.com';
const DEMO_PASSWORD = 'Password123!';

// Check if demo user exists
const existingUser = db.prepare('SELECT id FROM users WHERE email = ?').get(DEMO_EMAIL);

if (!existingUser) {
  const hashedPassword = bcrypt.hashSync(DEMO_PASSWORD, 10);

  db.prepare('INSERT INTO users (id, name, email, password, phone, company) VALUES (?, ?, ?, ?, ?, ?)').run(
    DEMO_USER_ID, 'Test User', DEMO_EMAIL, hashedPassword, '+1234567890', 'Test Corp'
  );

  // Create sample notes
  const sampleNotes = [
    { title: 'Complete API testing', description: 'Write automated tests for all API endpoints using Postman or REST client', category: 'Work' },
    { title: 'Learn Playwright', description: 'Follow the Playwright documentation to learn UI test automation', category: 'Personal' },
    { title: 'Grocery shopping', description: 'Buy milk, eggs, bread, and vegetables from the store', category: 'Home' },
    { title: 'Code review', description: 'Review pull requests from the team and provide feedback', category: 'Work' },
    { title: 'Exercise routine', description: 'Go for a 30-minute run in the morning and do stretching', category: 'Personal' },
    { title: 'Fix kitchen sink', description: 'Call the plumber to fix the leaking kitchen sink', category: 'Home' },
  ];

  const insertNote = db.prepare('INSERT INTO notes (id, user_id, title, description, category, completed) VALUES (?, ?, ?, ?, ?, ?)');

  for (const note of sampleNotes) {
    insertNote.run(uuidv4(), DEMO_USER_ID, note.title, note.description, note.category, Math.random() > 0.5 ? 1 : 0);
  }

  console.log('✅ Seed data created successfully!');
  console.log(`   Demo user: ${DEMO_EMAIL} / ${DEMO_PASSWORD}`);
} else {
  console.log('ℹ️  Demo user already exists, skipping seed.');
}
