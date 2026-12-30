// server.js
const express = require('express');
const path = require('path');
const app = express();

app.get('/files/:file', (req, res) => {
  const fileName = path.basename(req.params.file);
  const filePath = path.join(__dirname, 'files', fileName);
  res.download(filePath, (err) => {
    if (err && !res.headersSent) {
      res.status(404).send('File not found');
    }
  });
});

app.listen(5000, () => console.log('Server running on port 5000'));
