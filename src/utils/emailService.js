import transporter from './mailer.js';

export const sendWelcomeEmail = async (to, name) => {
  return transporter.sendMail({
    from: '"TLP LMS" <no-reply@yourdomain.com>',
    to,
    subject: 'Welcome to TLP LMS 🎓',
    html: `
      <h2>Welcome, ${name}!</h2>
      <p>Your account has been created successfully.</p>
      <p>You can now log in and start learning.</p>
    `,
  });
};

export const sendAdminNotification = async (studentName, studentEmail) => {
  return transporter.sendMail({
    from: '"TLP LMS" <no-reply@yourdomain.com>',
    to: 'admin@yourdomain.com',
    subject: 'New Learner Registration',
    html: `
      <h3>New learner registered</h3>
      <p><strong>Name:</strong> ${studentName}</p>
      <p><strong>Email:</strong> ${studentEmail}</p>
    `,
  });
};
