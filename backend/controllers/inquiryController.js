import Inquiry from '../models/Inquiry.js';
import { sendInquiryNotification } from '../services/emailService.js';

// @desc    Submit contact form (Public)
// @route   POST /api/inquiries
export const createInquiry = async (req, res) => {
  try {
    const inquiry = await Inquiry.create(req.body);
    
    // Send email notification in the background (don't await it)
    sendInquiryNotification(req.body).catch(err => console.error('Email error:', err));

    res.status(201).json({ 
      success: true, 
      message: 'Inquiry submitted successfully. We will get back to you soon!',
      data: inquiry 
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc    Get all inquiries (Admin only)
// @route   GET /api/inquiries
export const getInquiries = async (req, res) => {
  try {
    const inquiries = await Inquiry.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: inquiries.length, data: inquiries });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update inquiry status (Admin only)
// @route   PATCH /api/inquiries/:id
export const updateInquiryStatus = async (req, res) => {
  try {
    const inquiry = await Inquiry.findByIdAndUpdate(
      req.params.id, 
      { status: req.body.status, isRead: true }, 
      { new: true, runValidators: true }
    );
    if (!inquiry) return res.status(404).json({ success: false, message: 'Inquiry not found' });
    res.status(200).json({ success: true, data: inquiry });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete inquiry (Admin only)
// @route   DELETE /api/inquiries/:id
export const deleteInquiry = async (req, res) => {
  try {
    const inquiry = await Inquiry.findByIdAndDelete(req.params.id);
    if (!inquiry) return res.status(404).json({ success: false, message: 'Inquiry not found' });
    res.status(200).json({ success: true, message: 'Inquiry deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};