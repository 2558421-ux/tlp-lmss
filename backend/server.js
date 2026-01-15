// backend/server.js
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { sendWelcomeEmail, sendAdminNotification } from './emailService.js';

// Load backend/.env
dotenv.config();

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// --- Route to send welcome email ---
app.post('/api/send-welcome-email', async (req, res) => {
  const { email, name, role } = req.body;

  // --- Basic validation ---
  if (!email || !name || !role) {
    return res.status(400).json({
      success: false,
      error: 'Missing required fields: email, name, or role'
    });
  }

  try {
    // Send welcome email to learner
    await sendWelcomeEmail(email, name);

    // Notify admin of new registration
    await sendAdminNotification(name, email, role);

    console.log(`✅ Emails sent successfully to ${email} and admin.`);

    res.status(200).json({ success: true });
  } catch (error) {
    console.error("Email error:", error);

    // Send detailed error back to frontend for debugging
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to send emails'
    });
  }
});

// --- Start backend server ---
app.listen(PORT, () => {
  console.log(`Email server running on port ${PORT}`);
});
