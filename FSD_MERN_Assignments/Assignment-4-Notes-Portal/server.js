const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

app.get('/files/:file', (req, res) => {
  // basename() stops requests like ../../secret.txt from leaving the files folder
  const fileName = path.basename(req.params.file);
  const filePath = path.join(__dirname, 'files', fileName);
  res.download(filePath, err => {
    if (err && !res.headersSent) {
      res.status(404).send('File not found');
    }
  });
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
