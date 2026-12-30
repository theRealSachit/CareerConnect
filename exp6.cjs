//experiment 6 server.js
const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3006;
const PAGES_DIR = path.join(__dirname, 'exp6-pages');

function sendHtml(res, fileName) {
  const filePath = path.join(PAGES_DIR, fileName);
  fs.readFile(filePath, 'utf-8', (err, html) => {
    if (err) {
      return res.status(500).send('Failed to load HTML file');
    }
    res.setHeader('Content-Type', 'text/html');
    res.status(200).send(html);
  });
}

app.get('/', (req, res) => sendHtml(res, 'home.html'));
app.get('/about', (req, res) => sendHtml(res, 'about.html'));
app.get('/contact', (req, res) => sendHtml(res, 'contact.html'));

app.use((req, res) => {
  res.status(404).send('<h1>404 - Page Not Found</h1>');
});

app.listen(PORT, () => {
  console.log(`Exp 6 server running at http://localhost:${PORT}`);
});