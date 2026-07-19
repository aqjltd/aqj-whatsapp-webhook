const express = require('express');
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.json());

// ====== SETTINGS (edit these two lines) ======
const VERIFY_TOKEN = process.env.VERIFY_TOKEN || 'CHANGE_ME_TO_YOUR_OWN_SECRET';
// ==============================================

// Simple in-memory log so you can check /messages in a browser to see what's arrived.
// (This resets whenever the free server restarts - it's just for quick checking,
// not permanent storage. Long-term storage comes in a later step.)
let receivedMessages = [];

// --- Step 1: Meta calls this with a GET request to verify you own this URL ---
app.get('/webhook', (req, res) => {
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];

  if (mode === 'subscribe' && token === VERIFY_TOKEN) {
    console.log('Webhook verified successfully.');
    res.status(200).send(challenge);
  } else {
    console.log('Webhook verification failed. Token mismatch.');
    res.sendStatus(403);
  }
});

// --- Step 2: Meta calls this with a POST request whenever a message arrives ---
app.post('/webhook', (req, res) => {
  try {
    const entry = req.body.entry && req.body.entry[0];
    const changes = entry && entry.changes && entry.changes[0];
    const value = changes && changes.value;
    const messages = value && value.messages;

    if (messages && messages.length > 0) {
      messages.forEach((msg) => {
        const from = msg.from; // sender's phone number
        const type = msg.type; // text, image, document, etc.
        let content = '';

        if (type === 'text') {
          content = msg.text.body;
        } else if (type === 'document') {
          content = `[Document attached] filename: ${msg.document.filename}, media_id: ${msg.document.id}`;
        } else if (type === 'image') {
          content = `[Image attached] media_id: ${msg.image.id}`;
        } else {
          content = `[Unsupported message type: ${type}]`;
        }

        const record = {
          from,
          type,
          content,
          timestamp: new Date().toISOString()
        };

        receivedMessages.push(record);
        console.log('New message received:', record);
      });
    }

    // Always respond 200 quickly so Meta knows it was received
    res.sendStatus(200);
  } catch (err) {
    console.error('Error processing webhook:', err);
    res.sendStatus(500);
  }
});

// --- Quick check page: visit this URL in a browser to see recent messages ---
app.get('/messages', (req, res) => {
  res.json(receivedMessages.slice(-50)); // show last 50
});

// --- Health check root ---
app.get('/', (req, res) => {
  res.send('AQJ WhatsApp webhook is running.');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Webhook server listening on port ${PORT}`);
});
