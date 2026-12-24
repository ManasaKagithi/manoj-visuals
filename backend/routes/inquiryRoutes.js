import express from 'express';
import {
  createInquiry,
  getInquiries,
  updateInquiryStatus,
  deleteInquiry
} from '../controllers/inquiryController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// PUBLIC - anyone can submit the contact form
router.post('/', createInquiry);

// ADMIN ONLY - view, change status, delete
router.get('/', protect, getInquiries);
router.patch('/:id', protect, updateInquiryStatus);
router.delete('/:id', protect, deleteInquiry);

export default router;