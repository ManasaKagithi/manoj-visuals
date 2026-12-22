import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Admin from '../models/Admin.js';

dotenv.config();

const seedAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB Connected');

    // Check if admin already exists
    const existingAdmin = await Admin.findOne({ email: 'admin@manojvisuals.com' });
    if (existingAdmin) {
      console.log('⚠️ Admin already exists');
      process.exit();
    }

    // Create admin
    const admin = await Admin.create({
      name: 'Manoj Admin',
      email: 'admin@manojvisuals.com',
      password: 'Admin123!', // Change this later
      role: 'superadmin'
    });

    console.log('✅ Admin Created:', admin.email);
    process.exit();
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
};

seedAdmin();