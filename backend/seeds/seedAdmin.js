import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Admin from '../models/Admin.js';

dotenv.config();

const seedAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB Connected');

    // Remove any existing admin so we get a clean, single login
    await Admin.deleteMany({});
    console.log('🗑️  Cleared old admins');

    // Create YOUR admin with YOUR email + password
    const admin = await Admin.create({
      name: 'Manoj Reddy',
      email: 'erlamanojreddy@gmail.com',   // your login email
      password: 'manoj123',                 // your login password (min 6 chars)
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