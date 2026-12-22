import express from 'express';
import { uploadMedia } from '../controllers/mediaController.js';
import { upload } from '../middleware/upload.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Upload single file (image or video)
router.post('/upload', protect, upload.single('file'), uploadMedia);

export default router;