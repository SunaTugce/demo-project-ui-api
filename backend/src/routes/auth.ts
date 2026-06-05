import { Router, Response } from 'express';
import bcrypt from 'bcryptjs';
import { v4 as uuidv4 } from 'uuid';
import db from '../config/database';
import { AuthRequest, authMiddleware, generateToken } from '../middleware/auth';

const router = Router();

// POST /api/users/register
router.post('/register', (req: AuthRequest, res: Response) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    res.status(400).json({
      success: false,
      status: 400,
      message: 'Please provide name, email, and password'
    });
    return;
  }

  if (password.length < 6) {
    res.status(400).json({
      success: false,
      status: 400,
      message: 'Password must be at least 6 characters'
    });
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    res.status(400).json({
      success: false,
      status: 400,
      message: 'Please provide a valid email address'
    });
    return;
  }

  const existingUser = db.prepare('SELECT id FROM users WHERE email = ?').get(email);
  if (existingUser) {
    res.status(409).json({
      success: false,
      status: 409,
      message: 'An account already exists with the same email address'
    });
    return;
  }

  const hashedPassword = bcrypt.hashSync(password, 10);
  const id = uuidv4();

  db.prepare('INSERT INTO users (id, name, email, password) VALUES (?, ?, ?, ?)').run(id, name, email, hashedPassword);

  res.status(201).json({
    success: true,
    status: 201,
    message: 'User account created successfully',
    data: { id, name, email }
  });
});

// POST /api/users/login
router.post('/login', (req: AuthRequest, res: Response) => {
  const { email, password } = req.body;

  if (!email || !password) {
    res.status(400).json({
      success: false,
      status: 400,
      message: 'Please provide email and password'
    });
    return;
  }

  const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email) as any;
  if (!user) {
    res.status(401).json({
      success: false,
      status: 401,
      message: 'Incorrect email address or password'
    });
    return;
  }

  const isMatch = bcrypt.compareSync(password, user.password);
  if (!isMatch) {
    res.status(401).json({
      success: false,
      status: 401,
      message: 'Incorrect email address or password'
    });
    return;
  }

  const token = generateToken(user.id, user.email);

  res.json({
    success: true,
    status: 200,
    message: 'Login successful',
    data: {
      id: user.id,
      name: user.name,
      email: user.email,
      token
    }
  });
});

// GET /api/users/profile
router.get('/profile', authMiddleware, (req: AuthRequest, res: Response) => {
  const user = db.prepare('SELECT id, name, email, phone, company, created_at, updated_at FROM users WHERE id = ?').get(req.userId) as any;

  if (!user) {
    res.status(404).json({
      success: false,
      status: 404,
      message: 'User not found'
    });
    return;
  }

  res.json({
    success: true,
    status: 200,
    message: 'Profile retrieved successfully',
    data: user
  });
});

// PATCH /api/users/profile
router.patch('/profile', authMiddleware, (req: AuthRequest, res: Response) => {
  const { name, phone, company } = req.body;

  const updates: string[] = [];
  const values: any[] = [];

  if (name !== undefined) { updates.push('name = ?'); values.push(name); }
  if (phone !== undefined) { updates.push('phone = ?'); values.push(phone); }
  if (company !== undefined) { updates.push('company = ?'); values.push(company); }

  if (updates.length === 0) {
    res.status(400).json({
      success: false,
      status: 400,
      message: 'Please provide at least one field to update'
    });
    return;
  }

  updates.push("updated_at = datetime('now')");
  values.push(req.userId);

  db.prepare(`UPDATE users SET ${updates.join(', ')} WHERE id = ?`).run(...values);

  const user = db.prepare('SELECT id, name, email, phone, company, created_at, updated_at FROM users WHERE id = ?').get(req.userId) as any;

  res.json({
    success: true,
    status: 200,
    message: 'Profile updated successfully',
    data: user
  });
});

// POST /api/users/forgot-password
router.post('/forgot-password', (req: AuthRequest, res: Response) => {
  const { email } = req.body;

  if (!email) {
    res.status(400).json({
      success: false,
      status: 400,
      message: 'Please provide an email address'
    });
    return;
  }

  const user = db.prepare('SELECT id FROM users WHERE email = ?').get(email) as any;
  if (!user) {
    res.status(404).json({
      success: false,
      status: 404,
      message: 'No account found with the given email address'
    });
    return;
  }

  const resetToken = uuidv4();
  const expires = Date.now() + 3600000; // 1 hour

  db.prepare('UPDATE users SET reset_token = ?, reset_token_expires = ? WHERE id = ?').run(resetToken, expires, user.id);

  res.json({
    success: true,
    status: 200,
    message: 'Password reset link sent to email',
    data: { reset_token: resetToken }
  });
});

// POST /api/users/verify-reset-password-token
router.post('/verify-reset-password-token', (req: AuthRequest, res: Response) => {
  const { token } = req.body;

  if (!token) {
    res.status(400).json({
      success: false,
      status: 400,
      message: 'Please provide a reset token'
    });
    return;
  }

  const user = db.prepare('SELECT id FROM users WHERE reset_token = ? AND reset_token_expires > ?').get(token, Date.now()) as any;

  if (!user) {
    res.status(401).json({
      success: false,
      status: 401,
      message: 'The provided token is invalid or has expired'
    });
    return;
  }

  res.json({
    success: true,
    status: 200,
    message: 'Token is valid'
  });
});

// POST /api/users/reset-password
router.post('/reset-password', (req: AuthRequest, res: Response) => {
  const { token, newPassword } = req.body;

  if (!token || !newPassword) {
    res.status(400).json({
      success: false,
      status: 400,
      message: 'Please provide token and new password'
    });
    return;
  }

  if (newPassword.length < 6) {
    res.status(400).json({
      success: false,
      status: 400,
      message: 'Password must be at least 6 characters'
    });
    return;
  }

  const user = db.prepare('SELECT id FROM users WHERE reset_token = ? AND reset_token_expires > ?').get(token, Date.now()) as any;

  if (!user) {
    res.status(401).json({
      success: false,
      status: 401,
      message: 'The provided token is invalid or has expired'
    });
    return;
  }

  const hashedPassword = bcrypt.hashSync(newPassword, 10);
  db.prepare('UPDATE users SET password = ?, reset_token = NULL, reset_token_expires = NULL WHERE id = ?').run(hashedPassword, user.id);

  res.json({
    success: true,
    status: 200,
    message: 'Password reset successfully'
  });
});

// POST /api/users/change-password
router.post('/change-password', authMiddleware, (req: AuthRequest, res: Response) => {
  const { currentPassword, newPassword } = req.body;

  if (!currentPassword || !newPassword) {
    res.status(400).json({
      success: false,
      status: 400,
      message: 'Please provide current and new password'
    });
    return;
  }

  if (newPassword.length < 6) {
    res.status(400).json({
      success: false,
      status: 400,
      message: 'New password must be at least 6 characters'
    });
    return;
  }

  const user = db.prepare('SELECT password FROM users WHERE id = ?').get(req.userId) as any;
  const isMatch = bcrypt.compareSync(currentPassword, user.password);

  if (!isMatch) {
    res.status(400).json({
      success: false,
      status: 400,
      message: 'Current password is incorrect'
    });
    return;
  }

  const hashedPassword = bcrypt.hashSync(newPassword, 10);
  db.prepare('UPDATE users SET password = ? WHERE id = ?').run(hashedPassword, req.userId);

  res.json({
    success: true,
    status: 200,
    message: 'Password changed successfully'
  });
});

// DELETE /api/users/logout
router.delete('/logout', authMiddleware, (req: AuthRequest, res: Response) => {
  res.json({
    success: true,
    status: 200,
    message: 'User has been successfully logged out'
  });
});

// DELETE /api/users/delete-account
router.delete('/delete-account', authMiddleware, (req: AuthRequest, res: Response) => {
  db.prepare('DELETE FROM notes WHERE user_id = ?').run(req.userId);
  db.prepare('DELETE FROM users WHERE id = ?').run(req.userId);

  res.json({
    success: true,
    status: 200,
    message: 'Account deleted successfully'
  });
});

export default router;
