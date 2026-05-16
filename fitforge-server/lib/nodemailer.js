'use strict';

const nodemailer = require('nodemailer');
const settings = require('../config/settings');

// Create transporter
let transporter;

const { host, port, user, pass } = settings.smtp;

if (user && pass && !user.includes('your_email') && !pass.includes('your_app_password')) {
  transporter = nodemailer.createTransport({
    host: host,
    port: port,
    secure: port === 465, // true for 465, false for other ports
    auth: {
      user: user,
      pass: pass,
    },
  });

  // Verify connection
  transporter.verify((error, success) => {
    if (error) {
      console.log('❌ SMTP connection error:', error.message);
    } else {
      console.log('✅ SMTP server is ready to take messages');
    }
  });
} else {
  // Create a dummy transporter for development
  transporter = {
    sendMail: async (mailOptions) => {
      console.log('\n📧 [DEV MODE] Email would be sent:');
      console.log('To:', mailOptions.to);
      console.log('Subject:', mailOptions.subject);
      console.log('--------------------------------------------------');
      // Extract OTP from HTML if possible for easy viewing in console
      const otpMatch = mailOptions.html.match(/>(\d{6})</);
      if (otpMatch) {
        console.log('🔑 OTP CODE:', otpMatch[1]);
      }
      console.log('--------------------------------------------------\n');
      return { messageId: 'dev-mode-' + Date.now() };
    }
  };
  console.log('📧 SMTP credentials not configured. Running in development mode (emails logged to console).');
}

/**
 * Common HTML Wrapper for Brand Consistency
 */
const getHtmlWrapper = (title, subtitle, content) => `
  <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; color: #333;">
    <div style="background: linear-gradient(135deg, #00FF87 0%, #00A3FF 100%); padding: 40px 20px; border-radius: 16px 16px 0 0; text-align: center;">
      <h1 style="color: white; margin: 0; font-size: 32px; font-weight: 800; letter-spacing: -1px;">FITFORGE</h1>
      <p style="color: white; margin: 5px 0 0 0; opacity: 0.9; font-size: 14px; font-weight: 600; text-transform: uppercase; letter-spacing: 2px;">Forge Your Best Self</p>
    </div>

    <div style="background: #ffffff; padding: 40px; border-radius: 0 0 16px 16px; text-align: center; border: 1px solid #e1e1e1; border-top: none; box-shadow: 0 10px 30px rgba(0,0,0,0.05);">
      <h2 style="color: #1a1a1a; margin-top: 0; font-size: 24px;">${title}</h2>
      <p style="color: #666; font-size: 16px; line-height: 1.6; margin-bottom: 30px;">
        ${subtitle}
      </p>

      ${content}

      <p style="color: #999; margin-top: 40px; font-size: 14px;">
        If you didn't request this email, you can safely ignore it.
      </p>
    </div>

    <div style="text-align: center; margin-top: 30px; color: #999; font-size: 12px;">
      <p>© ${new Date().getFullYear()} FitForge Performance. All rights reserved.</p>
      <p>Building elite athletes, one day at a time.</p>
    </div>
  </div>
`;

const sendOTP = async (email, otp) => {
  const content = `
    <div style="background: #f0fff4; color: #1a1a1a; padding: 30px; border-radius: 12px; border: 2px dashed #00FF87; display: inline-block;">
      <span style="font-size: 36px; font-weight: 800; letter-spacing: 8px; color: #00FF87;">${otp}</span>
    </div>
    <p style="color: #666; margin-top: 25px; font-size: 14px; font-weight: 600;">
      Valid for 10 minutes
    </p>
  `;

  const html = getHtmlWrapper(
    'Verify Your Email',
    'Welcome to FitForge! Use the verification code below to complete your registration and start your fitness journey.',
    content
  );

  const mailOptions = {
    from: `"FitForge" <${user || 'noreply@fitforge.com'}>`,
    to: email,
    subject: `[FitForge] Your Verification Code: ${otp}`,
    html: html,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('Error sending OTP email:', error);
    throw new Error('Failed to send OTP email');
  }
};

const sendPasswordResetOTP = async (email, otp) => {
  const content = `
    <div style="background: #fff5f5; color: #1a1a1a; padding: 30px; border-radius: 12px; border: 2px dashed #ff4d4d; display: inline-block;">
      <span style="font-size: 36px; font-weight: 800; letter-spacing: 8px; color: #ff4d4d;">${otp}</span>
    </div>
    <p style="color: #666; margin-top: 25px; font-size: 14px; font-weight: 600;">
      Valid for 10 minutes
    </p>
  `;

  const html = getHtmlWrapper(
    'Password Reset Request',
    'We received a request to reset your password. Use the code below to proceed with the reset.',
    content
  );

  const mailOptions = {
    from: `"FitForge" <${user || 'noreply@fitforge.com'}>`,
    to: email,
    subject: `[FitForge] Password Reset Code: ${otp}`,
    html: html,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('Error sending password reset OTP email:', error);
    throw new Error('Failed to send password reset OTP email');
  }
};

module.exports = {
  sendOTP,
  sendPasswordResetOTP,
};