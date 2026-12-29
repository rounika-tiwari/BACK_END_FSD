const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env'), quiet: true });
const express = require('express');
const connectDB = require('./config/db');
const bookRoutes = require('./routes/bookRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use('/api/books', bookRoutes);

app.use((err, req, res, next) => {
  const badInput = ['ValidationError', 'CastError'].includes(err.name) || err.status === 400;
  if (!badInput) console.error(err);
  res.status(badInput ? 400 : 500).json({ message: badInput ? err.message : 'Server error' });
});

connectDB()
  .then(() => app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`)))
  .catch(err => {
    console.error('Could not start:', err.message);
    process.exit(1);
  });
