const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const port = 3000;
const DATA_FILE = path.join(__dirname, 'data', 'feedback.json');

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

function readFeedback() {
  if (!fs.existsSync(DATA_FILE)) return [];
  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
}

function writeFeedback(items) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(items, null, 2));
}

app.get('/api/feedback', (req, res) => {
  const items = readFeedback();
  res.json(items);
});

app.post('/api/feedback', (req, res) => {
  const { name, email, comment } = req.body;

  if (!name || !email || !comment) {
    return res.status(400).json({ ok: false, message: 'Заполни все поля' });
  }

  const items = readFeedback();
  items.push({
    name,
    email,
    comment,
    createdAt: new Date().toISOString()
  });
  writeFeedback(items);

  res.json({ ok: true, message: 'Спасибо! Сообщение сохранено.' });
});

app.listen(port, () => {
  console.log('http://localhost:' + port);
});
