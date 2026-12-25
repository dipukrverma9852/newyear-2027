require('dotenv').config();
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

const DATA_FILE = path.join(__dirname, 'wishes.json');

// Ensure file exists
if (!fs.existsSync(DATA_FILE)) fs.writeFileSync(DATA_FILE, '[]');

// POST /api/wishes — save wish
app.post('/api/wishes', (req, res) => {
  const { name, email, emoji, message } = req.body;
  if (!name || !message) {
    return res.status(400).json({ success: false, message: 'Name & message required' });
  }

  const wishes = JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
  wishes.push({
    id: Date.now(),
    name,
    email: email || '',
    emoji: emoji || '🎉',
    message,
    date: new Date().toISOString()
  });
  fs.writeFileSync(DATA_FILE, JSON.stringify(wishes, null, 2));

  console.log(`📩 New wish from ${name}: "${message}"`);
  res.json({ success: true, message: 'Wish received!' });
});

// GET /api/wishes — aap dekh sakte ho
app.get('/api/wishes', (req, res) => {
  const wishes = JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
  res.json({ success: true, wishes });
});

app.listen(5000, () => {
  console.log('🚀 Backend running on http://localhost:5000');
});