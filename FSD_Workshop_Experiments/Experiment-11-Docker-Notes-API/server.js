const express = require('express');
const mongoose = require('mongoose');

const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/notesDB';

app.use(express.json());

const Note = mongoose.model('Note', new mongoose.Schema({
  text: { type: String, required: true, trim: true }
}, { timestamps: true }));

app.get('/', (req, res) => {
  res.json({ message: 'Notes API is running', database: mongoose.STATES[mongoose.connection.readyState] });
});

app.get('/notes', async (req, res) => {
  res.json(await Note.find());
});

app.post('/notes', async (req, res) => {
  try {
    res.status(201).json(await Note.create(req.body || {}));
  } catch (err) {
    if (err.name !== 'ValidationError') throw err;
    res.status(400).json({ message: err.message });
  }
});

mongoose.connect(MONGO_URI)
  .then(() => app.listen(PORT, () => console.log(`Server running on port ${PORT}`)))
  .catch(err => {
    console.error('MongoDB connection failed:', err.message);
    process.exit(1);
  });

// Docker sends SIGTERM when the container is stopped
process.on('SIGTERM', () => process.exit(0));
