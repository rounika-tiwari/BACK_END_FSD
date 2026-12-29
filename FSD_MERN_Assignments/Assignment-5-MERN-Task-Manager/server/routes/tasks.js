const express = require('express');
const Task = require('../models/Task');

const router = express.Router();

// Invalid input is the client's fault (400); anything else is ours (500)
function sendError(res, err) {
  if (err.name === 'ValidationError' || err.name === 'CastError') {
    return res.status(400).json({ message: err.message });
  }
  console.error(err);
  res.status(500).json({ message: 'Server error' });
}

// Only accept the fields a user is allowed to set
function pickFields(body = {}) {
  const fields = {};
  for (const key of ['title', 'subject', 'dueDate', 'priority', 'completed']) {
    if (body[key] !== undefined) fields[key] = body[key];
  }
  return fields;
}

router.get('/', async (req, res) => {
  try {
    res.json(await Task.find().sort({ dueDate: 1 }));
  } catch (err) {
    sendError(res, err);
  }
});

router.post('/', async (req, res) => {
  try {
    res.status(201).json(await Task.create(pickFields(req.body)));
  } catch (err) {
    sendError(res, err);
  }
});

router.put('/:id', async (req, res) => {
  try {
    const task = await Task.findByIdAndUpdate(req.params.id, pickFields(req.body), {
      returnDocument: 'after',
      runValidators: true
    });
    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json(task);
  } catch (err) {
    sendError(res, err);
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json({ message: 'Task deleted successfully' });
  } catch (err) {
    sendError(res, err);
  }
});

module.exports = router;
