import { Router, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import db from '../config/database';
import { AuthRequest, authMiddleware } from '../middleware/auth';

const router = Router();

const VALID_CATEGORIES = ['Home', 'Work', 'Personal'];

// POST /api/notes
router.post('/', authMiddleware, (req: AuthRequest, res: Response) => {
  const { title, description, category } = req.body;

  if (!title) {
    res.status(400).json({
      success: false,
      status: 400,
      message: 'Title is required'
    });
    return;
  }

  if (category && !VALID_CATEGORIES.includes(category)) {
    res.status(400).json({
      success: false,
      status: 400,
      message: `Category must be one of: ${VALID_CATEGORIES.join(', ')}`
    });
    return;
  }

  const id = uuidv4();
  const noteCategory = category || 'Home';
  const noteDescription = description || '';

  db.prepare('INSERT INTO notes (id, user_id, title, description, category) VALUES (?, ?, ?, ?, ?)').run(id, req.userId, title, noteDescription, noteCategory);

  const note = db.prepare('SELECT * FROM notes WHERE id = ?').get(id);

  res.status(201).json({
    success: true,
    status: 201,
    message: 'Note successfully created',
    data: note
  });
});

// GET /api/notes
router.get('/', authMiddleware, (req: AuthRequest, res: Response) => {
  const { category } = req.query;

  let notes;
  if (category && VALID_CATEGORIES.includes(category as string)) {
    notes = db.prepare('SELECT * FROM notes WHERE user_id = ? AND category = ? ORDER BY created_at DESC').all(req.userId, category);
  } else {
    notes = db.prepare('SELECT * FROM notes WHERE user_id = ? ORDER BY created_at DESC').all(req.userId);
  }

  res.json({
    success: true,
    status: 200,
    message: 'Notes retrieved successfully',
    data: notes
  });
});

// GET /api/notes/:id
router.get('/:id', authMiddleware, (req: AuthRequest, res: Response) => {
  const note = db.prepare('SELECT * FROM notes WHERE id = ? AND user_id = ?').get(req.params.id, req.userId);

  if (!note) {
    res.status(404).json({
      success: false,
      status: 404,
      message: 'Note not found'
    });
    return;
  }

  res.json({
    success: true,
    status: 200,
    message: 'Note retrieved successfully',
    data: note
  });
});

// PUT /api/notes/:id
router.put('/:id', authMiddleware, (req: AuthRequest, res: Response) => {
  const { title, description, category, completed } = req.body;

  const existing = db.prepare('SELECT * FROM notes WHERE id = ? AND user_id = ?').get(req.params.id, req.userId) as any;
  if (!existing) {
    res.status(404).json({
      success: false,
      status: 404,
      message: 'Note not found'
    });
    return;
  }

  if (category && !VALID_CATEGORIES.includes(category)) {
    res.status(400).json({
      success: false,
      status: 400,
      message: `Category must be one of: ${VALID_CATEGORIES.join(', ')}`
    });
    return;
  }

  const updatedTitle = title || existing.title;
  const updatedDescription = description !== undefined ? description : existing.description;
  const updatedCategory = category || existing.category;
  const updatedCompleted = completed !== undefined ? (completed ? 1 : 0) : existing.completed;

  db.prepare("UPDATE notes SET title = ?, description = ?, category = ?, completed = ?, updated_at = datetime('now') WHERE id = ?").run(updatedTitle, updatedDescription, updatedCategory, updatedCompleted, req.params.id);

  const note = db.prepare('SELECT * FROM notes WHERE id = ?').get(req.params.id);

  res.json({
    success: true,
    status: 200,
    message: 'Note successfully updated',
    data: note
  });
});

// PATCH /api/notes/:id
router.patch('/:id', authMiddleware, (req: AuthRequest, res: Response) => {
  const { completed } = req.body;

  const existing = db.prepare('SELECT * FROM notes WHERE id = ? AND user_id = ?').get(req.params.id, req.userId);
  if (!existing) {
    res.status(404).json({
      success: false,
      status: 404,
      message: 'Note not found'
    });
    return;
  }

  if (completed === undefined) {
    res.status(400).json({
      success: false,
      status: 400,
      message: 'Please provide the completed status'
    });
    return;
  }

  db.prepare("UPDATE notes SET completed = ?, updated_at = datetime('now') WHERE id = ?").run(completed ? 1 : 0, req.params.id);

  const note = db.prepare('SELECT * FROM notes WHERE id = ?').get(req.params.id);

  res.json({
    success: true,
    status: 200,
    message: 'Note completed status updated successfully',
    data: note
  });
});

// DELETE /api/notes/:id
router.delete('/:id', authMiddleware, (req: AuthRequest, res: Response) => {
  const existing = db.prepare('SELECT * FROM notes WHERE id = ? AND user_id = ?').get(req.params.id, req.userId);
  if (!existing) {
    res.status(404).json({
      success: false,
      status: 404,
      message: 'Note not found'
    });
    return;
  }

  db.prepare('DELETE FROM notes WHERE id = ?').run(req.params.id);

  res.json({
    success: true,
    status: 200,
    message: 'Note successfully deleted'
  });
});

export default router;
