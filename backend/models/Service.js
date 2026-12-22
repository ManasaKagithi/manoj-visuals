import mongoose from 'mongoose';

const serviceSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide a service name'],
    trim: true
  },
  slug: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  shortDescription: String,
  fullDescription: {
    type: String,
    required: [true, 'Please provide a full description']
  },
  coverImage: {
    url: String,
    publicId: String
  },
  icon: String, // Lucide icon name
  benefits: [String],
  workflow: [{
    step: Number,
    title: String,
    description: String
  }],
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

export default mongoose.model('Service', serviceSchema);