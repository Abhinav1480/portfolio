const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Endpoint to handle contact form submissions
app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'All fields are required.' });
  }

  const newMessage = {
    id: Date.now(),
    name,
    email,
    message,
    date: new Date().toISOString()
  };

  const messagesFilePath = path.join(__dirname, 'messages.json');

  // Read existing messages
  fs.readFile(messagesFilePath, 'utf8', (err, data) => {
    let messages = [];
    if (!err && data) {
      try {
        messages = JSON.parse(data);
      } catch (parseErr) {
        console.error('Error parsing messages.json:', parseErr);
      }
    }

    // Append new message
    messages.push(newMessage);

    // Save back to file
    fs.writeFile(messagesFilePath, JSON.stringify(messages, null, 2), (writeErr) => {
      if (writeErr) {
        console.error('Error saving message:', writeErr);
        return res.status(500).json({ error: 'Failed to save message.' });
      }

      res.status(200).json({ success: true, message: 'Message received successfully!' });
    });
  });
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
