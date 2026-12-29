const mongoose = require('mongoose');

const COURSES = ['CSE', 'IT', 'ECE', 'EE', 'ME', 'CE'];

const studentSchema = new mongoose.Schema({
  rollNo: { type: String, required: true, unique: true, trim: true, uppercase: true, maxlength: 20 },
  name: { type: String, required: true, trim: true, maxlength: 80 },
  email: {
    type: String,
    required: true,
    trim: true,
    lowercase: true,
    maxlength: 120,
    match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Enter a valid email address']
  },
  course: { type: String, required: true, enum: COURSES },
  semester: { type: Number, required: true, min: 1, max: 8 }
}, { timestamps: true });

module.exports = mongoose.model('Student', studentSchema);
