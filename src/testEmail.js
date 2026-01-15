import transporter from './utils/mailer.js';

async function sendTest() {
  try {
    await transporter.sendMail({
      from: '"TLP LMS" <retaildiumltd@gmail.com>',
      to: 'mayiselasamantha@gmail.com',
      subject: 'Brevo Test Successful',
      html: '<h2>Brevo is connected 🎉</h2><p>Your Node app can now send emails.</p>',
    });

    console.log('✅ Email sent successfully');
  } catch (error) {
    console.error('❌ Email failed:', error);
  }
}

sendTest();
