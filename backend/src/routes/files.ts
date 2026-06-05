import { Router, Request, Response } from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { v4 as uuidv4 } from 'uuid';
import { AuthRequest, authMiddleware } from '../middleware/auth';

const router = Router();

const UPLOAD_DIR = path.join(__dirname, '../../uploads');

if (!fs.existsSync(UPLOAD_DIR)) {
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, UPLOAD_DIR),
  filename: (req, file, cb) => {
    const uniqueName = `${uuidv4()}${path.extname(file.originalname)}`;
    cb(null, uniqueName);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
  fileFilter: (req, file, cb) => {
    const allowed = ['.pdf', '.txt', '.csv', '.png', '.jpg', '.jpeg', '.gif', '.doc', '.docx', '.xlsx'];
    const ext = path.extname(file.originalname).toLowerCase();
    if (allowed.includes(ext)) {
      cb(null, true);
    } else {
      cb(new Error(`File type ${ext} is not allowed`));
    }
  }
});

// POST /api/files/upload
router.post('/upload', upload.single('file'), (req: Request, res: Response) => {
  if (!req.file) {
    res.status(400).json({
      success: false,
      status: 400,
      message: 'Please select a file to upload'
    });
    return;
  }

  res.status(201).json({
    success: true,
    status: 201,
    message: 'File uploaded successfully',
    data: {
      filename: req.file.filename,
      originalName: req.file.originalname,
      size: req.file.size,
      mimetype: req.file.mimetype
    }
  });
});

// GET /api/files/download/:filename
router.get('/download/:filename', (req: Request, res: Response) => {
  const filename = path.basename(req.params.filename);
  const filePath = path.join(UPLOAD_DIR, filename);

  if (!fs.existsSync(filePath)) {
    res.status(404).json({
      success: false,
      status: 404,
      message: 'File not found'
    });
    return;
  }

  res.download(filePath);
});

// GET /api/files/download-secure/:filename (requires auth)
router.get('/download-secure/:filename', authMiddleware, (req: AuthRequest, res: Response) => {
  const filename = path.basename(req.params.filename);
  const filePath = path.join(UPLOAD_DIR, filename);

  if (!fs.existsSync(filePath)) {
    res.status(404).json({
      success: false,
      status: 404,
      message: 'File not found'
    });
    return;
  }

  res.download(filePath);
});

// GET /api/files/list
router.get('/list', (req: Request, res: Response) => {
  const files = fs.readdirSync(UPLOAD_DIR).map(filename => {
    const stats = fs.statSync(path.join(UPLOAD_DIR, filename));
    return {
      filename,
      size: stats.size,
      createdAt: stats.birthtime.toISOString()
    };
  });

  res.json({
    success: true,
    status: 200,
    message: 'Files retrieved successfully',
    data: files
  });
});

export default router;
