const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env'), quiet: true });
const express = require('express');
const mongoose = require('mongoose');
const requestRoutes = require('./routes/requestRoutes');
const errorHandler = require('./errorHandler');

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/helpDeskDB';

app.use(express.json());
app.use('/api/requests', requestRoutes);

// The same server also serves the built React app
app.use(express.static(path.join(__dirname, '..', 'client', 'dist')));
app.use(errorHandler);

mongoose.connect(MONGO_URI, { serverSelectionTimeoutMS: 10000 })
  .then(() => {
    console.log('MongoDB connected');
    app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
  })
  .catch(err => {
    console.error('MongoDB connection failed:', err.message);
    process.exit(1);
  });
