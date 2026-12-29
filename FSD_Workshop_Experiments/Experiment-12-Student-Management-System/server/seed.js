// Adds sample students. Existing roll numbers are left unchanged.
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env'), quiet: true });
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const Student = require('./models/Student');

const samples = [
  { rollNo: 'CSE101', name: 'Aarav Sharma', email: 'aarav@example.com', course: 'CSE', semester: 5 },
  { rollNo: 'CSE102', name: 'Meera Nair', email: 'meera@example.com', course: 'CSE', semester: 3 },
  { rollNo: 'IT101', name: 'Diya Patel', email: 'diya@example.com', course: 'IT', semester: 5 },
  { rollNo: 'ECE101', name: 'Kabir Singh', email: 'kabir@example.com', course: 'ECE', semester: 7 },
  { rollNo: 'ME101', name: 'Rohit Verma', email: 'rohit@example.com', course: 'ME', semester: 1 }
];

async function seed() {
  await connectDB();
  let added = 0;
  for (const sample of samples) {
    if (await Student.findOne({ rollNo: sample.rollNo })) continue;
    await Student.create(sample);
    added++;
  }
  console.log(`Added ${added} sample students`);
}

seed()
  .catch(err => {
    console.error('Seeding failed:', err.message);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
