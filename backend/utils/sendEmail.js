const nodemailer = require('nodemailer');
const path = require('path');

const sendEmail = async ({ to, subject, html }) => {
  const transporter = nodemailer.createTransport({
    service: process.env.EMAIL_SERVICE || 'gmail',
    auth: {
      user: process.env.EMAIL_USER || process.env.SMTP_EMAIL,
      pass: process.env.EMAIL_PASS || process.env.SMTP_PASSWORD,
    },
  });

  const mailOptions = {
    from: process.env.EMAIL_FROM || `"NeoTherapy Hospital" <${process.env.EMAIL_USER || process.env.SMTP_EMAIL}>`,
    to,
    subject,
    html,
    attachments: [
      {
        filename: 'logo.png',
        path: path.join(__dirname, '..', 'assets', 'logo.png'),
        cid: 'logo'
      },
      {
        filename: 'watermark.jpg',
        path: path.join(__dirname, '..', 'assets', 'watermark.jpg'),
        cid: 'watermark'
      }
    ]
  };

  try {
    await transporter.sendMail(mailOptions);
  } catch (err) {
    if (process.env.NODE_ENV !== 'production') {
      console.log(`[FAKED EMAIL TO ${to}] Subject: ${subject}`);
    } else {
      throw err;
    }
  }
};

module.exports = sendEmail;
