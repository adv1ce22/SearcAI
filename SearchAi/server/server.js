// server.js
const express = require('express');
const axios = require('axios');
const path = require('path');
require('dotenv').config(); // для .env файла

const app = express();
const PORT = process.env.PORT || 3000;

// Замените на свой API-ключ (лучше через .env)
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

if (!OPENAI_API_KEY) {
  console.warn('⚠️  OPENAI_API_KEY не задан в .env');
}

app.use(express.static('.')); // раздача HTML/CSS/JS из корня
app.use(express.json());

app.post('/api/ai', async (req, res) => {
  const { message } = req.body;

  if (!OPENAI_API_KEY) {
    return res.json({ reply: 'ИИ недоступен: не задан API-ключ.' });
  }

  if (!message) {
    return res.status(400).json({ error: 'Сообщение отсутствует' });
  }

  try {
    const response = await axios.post(
      'https://api.openai.com/v1/chat/completions',
      {
        model: 'gpt-3.5-turbo',
        messages: [{ role: 'user', content: message }],
        max_tokens: 500
      },
      {
        headers: {
          'Authorization': `Bearer ${OPENAI_API_KEY}`,
          'Content-Type': 'application/json'
        }
      }
    );

    const reply = response.data.choices[0].message.content.trim();
    res.json({ reply });
  } catch (error) {
    console.error('Ошибка OpenAI:', error.response?.data || error.message);
    res.status(500).json({ reply: 'Извините, ИИ временно недоступен.' });
  }
});

app.listen(PORT, () => {
  console.log(`✅ Сервер запущен: http://localhost:${PORT}`);
});