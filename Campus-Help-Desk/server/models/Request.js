const mongoose = require('mongoose');

const CATEGORIES = ['IT & Wi-Fi', 'Hostel', 'Academic', 'Library', 'Maintenance', 'Mess & Cafeteria', 'Other'];
const PRIORITIES = ['Low', 'Medium', 'High', 'Urgent'];
const STATUSES = ['Open', 'In Progress', 'Resolved'];

const requestSchema = new mongoose.Schema({
  studentName: { type: String, required: [true, 'Student name is required'], trim: true, maxlength: 80 },
  email: {
    type: String,
    required: [true, 'Email is required'],
    trim: true,
    lowercase: true,
    maxlength: 120,
    match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Enter a valid email address']
  },
  category: { type: String, required: [true, 'Category is required'], enum: CATEGORIES },
  problemDescription: {
    type: String,
    required: [true, 'Problem description is required'],
    trim: true,
    maxlength: 1000
  },
  priority: { type: String, enum: PRIORITIES, default: 'Medium' },
  status: { type: String, enum: STATUSES, default: 'Open' }
}, { timestamps: true });

module.exports = mongoose.model('Request', requestSchema);
module.exports.STATUSES = STATUSES;
