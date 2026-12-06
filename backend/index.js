import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import path from 'path';
import process from 'process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, '.env') });

const app = express();
const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID;

if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) {
  console.warn('Contact service is missing its Telegram environment configuration.');
}

app.use(express.json({ limit: '16kb' }));
app.use(cors({ origin: true, credentials: false }));

async function sendTelegramMessage(text) {
  if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) {
    throw new Error('Contact service is not configured.');
  }

  const response = await fetch('https://api.telegram.org/bot' + TELEGRAM_BOT_TOKEN + '/sendMessage', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: TELEGRAM_CHAT_ID, text }),
  });

  const result = await response.json().catch(() => ({}));
  if (!response.ok || result.ok !== true) {
    console.error('Telegram API request failed.');
    throw new Error('Unable to deliver the message.');
  }

  return result;
}

app.get('/api/health', (req, res) => {
  res.json({ ok: true, service: 'portfolio-contact', timestamp: new Date().toISOString() });
});

app.post(['/api/send-message', '/send-message'], async (req, res) => {
  try {
    const message = req.body && req.body.text;
    if (typeof message !== 'string' || !message.trim() || message.length > 4000) {
      return res.status(400).json({ ok: false, error: 'Please provide a valid message.' });
    }

    await sendTelegramMessage(message.trim());
    return res.json({ ok: true });
  } catch (error) {
    console.error('Send-message endpoint failed:', error.message);
    return res.status(500).json({ ok: false, error: 'Unable to send the message right now.' });
  }
});

app.post('/api/contact', async (req, res) => {
  try {
    const body = req.body || {};
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const telegramUsername = typeof body.telegram_username === 'string' ? body.telegram_username.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (!name || !email || !message) {
      return res.status(400).json({ ok: false, error: 'Name, email, and message are required.' });
    }

    if (name.length > 100 || email.length > 254 || telegramUsername.length > 64 || message.length > 4000) {
      return res.status(400).json({ ok: false, error: 'One or more fields are too long.' });
    }

    const emailIsValid = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(email);
    if (!emailIsValid) {
      return res.status(400).json({ ok: false, error: 'Please provide a valid email address.' });
    }

    const lines = [
      'New portfolio contact',
      'Name: ' + name,
      'Email: ' + email,
    ];
    if (telegramUsername) lines.push('Telegram: ' + telegramUsername);
    lines.push('', message);

    await sendTelegramMessage(lines.join('\n'));
    return res.json({ ok: true });
  } catch (error) {
    console.error('Contact endpoint failed:', error.message);
    return res.status(500).json({ ok: false, error: 'Unable to send your message right now.' });
  }
});

if (process.env.VERCEL !== '1') {
  const port = process.env.PORT || 3001;
  app.listen(port, () => {
    console.log('Portfolio contact API listening on port ' + port);
  });
}

export default app;
