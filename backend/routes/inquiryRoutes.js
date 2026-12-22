import express from 'express';
import { 
  createInquiry, 
  getInquiries, 
  updateInquiryStatus, 
  deleteInquiry 
} from '../controllers/inquiryController.js';

const router = express.Router();

router.route('/')
  .post(createInquiry)
  .get(getInquiries); // Later: add auth middleware here

router.route('/:id')
  .patch(updateInquiryStatus) // Later: add auth middleware here
  .delete(deleteInquiry);     // Later: add auth middleware here

export default router;