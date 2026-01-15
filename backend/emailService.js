// backend/emailService.js
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

// Load environment variables from backend/.env
dotenv.config();

// Create transporter using Brevo SMTP credentials from .env
const transporter = nodemailer.createTransport({
  host: "smtp-relay.brevo.com",
  port: 587,
  secure: false, // TLS
  auth: {
    user: process.env.SMTP_USER, // Brevo SMTP login from backend/.env
    pass: process.env.SMTP_PASS  // Brevo SMTP password from backend/.env
  }
});

// Send welcome email to learner
export const sendWelcomeEmail = async (to, name) => {
  return transporter.sendMail({
    from: `"TLP LMS" <${process.env.SMTP_USER}>`, // Must match SMTP login
    to,
    subject: 'Welcome to TLP LMS 🎓',
    html: `
      <h2>Welcome, ${name}!</h2>
      <p>Your account has been created successfully. 🎉</p>
      <p>Log in to start your learning journey!</p>
    `
  });
};

// Notify admin of new registration
export const sendAdminNotification = async (name, email, role) => {
  return transporter.sendMail({
    from: `"TLP LMS" <${process.env.SMTP_USER}>`, // Must match SMTP login
    to: 'info@tlpapp.co.za', // admin email
    subject: 'New Registration',
    html: `
      <h3>New ${role} registered</h3>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
    `
  });
};
