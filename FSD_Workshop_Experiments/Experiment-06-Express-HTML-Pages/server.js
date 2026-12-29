const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

function sendPage(res, fileName, status = 200) {
  fs.readFile(path.join(__dirname, 'views', fileName), 'utf8', (err, html) => {
    if (err) return res.status(500).send('Could not read the page');
    res.status(status).type('html').send(html);
  });
}

app.get('/', (req, res) => sendPage(res, 'home.html'));
app.get('/about', (req, res) => sendPage(res, 'about.html'));
app.get('/contact', (req, res) => sendPage(res, 'contact.html'));
app.use((req, res) => sendPage(res, '404.html', 404));

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
