import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import connectDB from './config/db.js';

// Import Routes
import projectRoutes from './routes/projectRoutes.js';
import serviceRoutes from './routes/serviceRoutes.js';
import inquiryRoutes from './routes/inquiryRoutes.js';
import authRoutes from './routes/authRoutes.js';
import mediaRoutes from './routes/mediaRoutes.js';

// Import Middleware
import { protect } from './middleware/auth.js';

dotenv.config();
connectDB();

const app = express();

// ============ MIDDLEWARE ============
app.use(helmet());
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Rate limiter for contact form (anti-spam)
const inquiryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // 5 submissions per IP per 15 minutes
  message: { success: false, message: 'Too many inquiries from this IP, please try again later.' },
  standardHeaders: true,
  legacyHeaders: false,
});

// ============ ROUTES ============
app.get('/', (req, res) => {
  res.json({ success: true, message: '🎬 MANOJ VISUALS API is running' });
});

app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'OK' });
});

// Public Routes
app.use('/api/auth', authRoutes);
app.use('/api/media', protect, mediaRoutes); 

// Public contact form (rate limited but NOT auth-protected)
app.use('/api/inquiries', inquiryLimiter, inquiryRoutes);

// Protected Routes (Admin Only)
app.use('/api/projects', protect, projectRoutes);
app.use('/api/services', protect, serviceRoutes);

// ============ ERROR HANDLERS ============
app.use((req, res) => res.status(404).json({ success: false, message: 'Route not found' }));
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || 'Server Error'
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));