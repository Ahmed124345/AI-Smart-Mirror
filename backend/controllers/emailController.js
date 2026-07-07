const nodemailer = require('nodemailer');

// Configure nodemailer with your email service
const transporter = nodemailer.createTransport({
  service: process.env.EMAIL_SERVICE || 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// Send email
exports.sendEmail = async (req, res) => {
  try {
    const { to, subject, body, from } = req.body;

    if (!to || !subject || !body) {
      return res.status(400).json({ 
        error: 'To, subject, and body are required' 
      });
    }

    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      return res.status(400).json({
        error: 'Email service not configured. Please set EMAIL_USER and EMAIL_PASS in .env',
      });
    }

    const mailOptions = {
      from: from || process.env.EMAIL_USER,
      to,
      subject,
      html: body,
    };

    await transporter.sendMail(mailOptions);

    res.json({ message: 'Email sent successfully' });
  } catch (error) {
    console.error('Email error:', error);
    res.status(500).json({ error: error.message });
  }
};
