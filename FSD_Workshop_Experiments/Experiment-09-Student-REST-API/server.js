const express = require('express');
const mongoose = require('mongoose');

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/studentDB';

app.use(express.json());

const Student = mongoose.model('Student', new mongoose.Schema({
  rollNo: { type: Number, required: true },
  name: { type: String, required: true, trim: true },
  age: { type: Number, required: true, min: 15, max: 100 },
  course: { type: String, required: true, trim: true }
}));

app.post('/students', async (req, res) => {
  res.status(201).json(await Student.create(req.body || {}));
});

app.get('/students', async (req, res) => {
  res.json(await Student.find());
});

app.put('/students/:id', async (req, res) => {
  const student = await Student.findByIdAndUpdate(req.params.id, req.body || {}, {
    returnDocument: 'after',
    runValidators: true
  });
  if (!student) return res.status(404).json({ message: 'Student not found' });
  res.json(student);
});

app.delete('/students/:id', async (req, res) => {
  const student = await Student.findByIdAndDelete(req.params.id);
  if (!student) return res.status(404).json({ message: 'Student not found' });
  res.json({ message: 'Student deleted successfully' });
});

// Express 5 sends errors from async routes here
app.use((err, req, res, next) => {
  const badInput = ['ValidationError', 'CastError'].includes(err.name) || err.status === 400;
  if (!badInput) console.error(err);
  res.status(badInput ? 400 : 500).json({ message: badInput ? err.message : 'Server error' });
});

mongoose.connect(MONGO_URI)
  .then(() => app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`)))
  .catch(err => {
    console.error('MongoDB connection failed:', err.message);
    process.exit(1);
  });
