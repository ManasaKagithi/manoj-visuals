import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please provide a project title'],
    trim: true,
    maxlength: [100, 'Title cannot be more than 100 characters']
  },
  slug: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  description: {
    type: String,
    required: [true, 'Please provide a project description']
  },
  shortDescription: {
    type: String,
    maxlength: [200, 'Short description cannot be more than 200 characters']
  },
  category: {
    type: String,
    enum: ['3D Animation', 'CGI Environments', 'VFX', 'Film Editing', 'Motion Graphics'],
    required: [true, 'Please select a category']
  },
  thumbnail: {
    url: String,
    publicId: String
  },
  gallery: [{
    url: String,
    publicId: String
  }],
  video: {
    url: String,
    publicId: String
  },
  technologies: [String],
  client: String,
  completionDate: Date,
  isFeatured: {
    type: Boolean,
    default: false
  },
  isPublished: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true // Automatically adds createdAt and updatedAt
});

// Index for faster queries
// projectSchema.index({ slug: 1 });
projectSchema.index({ category: 1 });
projectSchema.index({ isFeatured: 1, isPublished: 1 });

export default mongoose.model('Project', projectSchema);