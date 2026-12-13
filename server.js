// server.js
const express = require('express');
const { sanitizeEnv } = require('./src/sanitizer');

const app = express();
const PORT = 3000;

// Middleware to parse plain text bodies
app.use(express.text());

// POST /sanitize endpoint
app.post('/sanitize', (req, res) => {
  try {
    const rawText = req.body;

    // Check if body is empty
    if (!rawText || rawText.trim() === '') {
      return res.status(400).json({
        error: 'Empty request body. Please send .env file content as plain text.'
      });
    }

    // Sanitize the input
    const result = sanitizeEnv(rawText);

    // Return the result
    res.json(result);
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({
      error: 'Internal server error'
    });
  }
});

// Health check endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Env-Sanitizer API is running',
    endpoints: {
      'POST /sanitize': 'Sanitize .env file content'
    }
  });
});

// Start the server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});