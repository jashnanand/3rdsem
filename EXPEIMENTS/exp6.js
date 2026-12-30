const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();

function sendHtml(res, fileName) {
  const filePath = path.join(__dirname, 'views', fileName);
  fs.readFile(filePath, 'utf8', (err, html) => {
    if (err) return res.status(500).send('Error loading page');
    res.type('html').send(html);
  });
}

app.get('/', (req, res) => sendHtml(res, 'index.html'));
app.get('/about', (req, res) => sendHtml(res, 'about.html'));
app.get('/contact', (req, res) => sendHtml(res, 'contact.html'));

app.listen(3002, () => console.log('Express HTML server on http://localhost:3002'));