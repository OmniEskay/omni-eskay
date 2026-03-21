const nodemailer = require('nodemailer');
const { EMAIL_USER, EMAIL_PASS } = require('../config/env');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: EMAIL_USER,
    pass: EMAIL_PASS,
  },
});

const sendContactEmail = async (name, email, message) => {
  const mailOptions = {
    from: EMAIL_USER,
    to: EMAIL_USER,
    subject: `Portfolio Contact: ${name}`,
    text: `From: ${name}\nEmail: ${email}\n\n${message}`,
  };

  await transporter.sendMail(mailOptions);
};

module.exports = { sendContactEmail };
