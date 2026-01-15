import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: 'smtp-relay.brevo.com',
  port: 587,
  secure: false,
  auth: {
    user: 'a00729001@smtp-brevo.com', // your Brevo login
    pass: 's1Bf0c9HkRmtF4hO', // your Brevo SMTP password
  },
});

export default transporter;
