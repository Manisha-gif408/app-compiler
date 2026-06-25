require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

console.log('Starting server...');
console.log('Key exists:', !!process.env.GITHUB_TOKEN);

const { runPipeline } = require('./pipeline');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

app.get('/health', (req, res) => {
  res.json({ 
    status: 'running',
    keyExists: !!process.env.GITHUB_TOKEN
  });
});

app.post('/generate', async (req, res) => {
  try {
    const { prompt } = req.body;
    if (!prompt) return res.status(400).json({ error: 'Prompt required' });
    const result = await runPipeline(prompt);
    res.json(result);
  } catch (err) {
    console.error('Error:', err);
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log('Server running at http://localhost:' + PORT);
});

process.on('uncaughtException', (err) => {
  console.error('UNCAUGHT ERROR:', err.message);
});