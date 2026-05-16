'use strict';

const express = require('express');
const jwt = require('jsonwebtoken');
const { z } = require('zod');
const User = require('../models/User');
const { sendOTP, sendPasswordResetOTP } = require('../lib/nodemailer');
const settings = require('../config/settings');

const router = express.Router();

// ── Validation schemas ───────────────────────────────────────────────────────

const registerSchema = z.object({
  name: z.string().min(2).max(80),
  email: z.string().email(),
  password: z.string().min(8).max(72),
  goal: z.string().min(2).max(120),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

const sendOTPSchema = z.object({
  email: z.string().email(),
});

const verifyOTPSchema = z.object({
  email: z.string().email(),
  otp: z.string().length(6),
});

const forgotPasswordSchema = z.object({
  email: z.string().email(),
});

const resetPasswordSchema = z.object({
  email: z.string().email(),
  otp: z.string().length(6),
  newPassword: z.string().min(8),
});

// ── Helpers ──────────────────────────────────────────────────────────────────

function signAppJwt(userId, email) {
  return jwt.sign(
    { sub: userId, email },
    settings.app.jwtSecret,
    { expiresIn: '7d' }
  );
}

// ── POST /auth/register ──────────────────────────────────────────────────────

router.post('/register', async (req, res) => {
  const parsed = registerSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(422).json({ error: 'Validation failed', details: parsed.error.flatten() });
  }

  const { name, email, password, goal } = parsed.data;

  try {
    // Check if user already exists
    const userExists = await User.findOne({ email });
    if (userExists && userExists.isVerified) {
      return res.status(409).json({ error: 'User already registered' });
    }

    // If user exists but not verified, update their info
    let user;
    if (userExists) {
      user = userExists;
      user.name = name;
      user.password = password;
      user.goal = goal;
    } else {
      // Create new user
      user = new User({
        name,
        email,
        password,
        goal
      });
    }

    // Generate and send OTP
    const otp = user.generateOTP();
    await user.save();

    try {
      await sendOTP(email, otp);
      return res.status(200).json({
        message: 'OTP sent to your email. Please verify to complete registration.',
        email: email
      });
    } catch (emailError) {
      console.error('Email sending failed:', emailError);
      return res.status(500).json({ error: 'Failed to send verification email. Please try again.' });
    }
  } catch (err) {
    console.error('[register] unexpected error:', err);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// ── POST /auth/login ─────────────────────────────────────────────────────────

router.post('/login', async (req, res) => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(422).json({ error: 'Validation failed', details: parsed.error.flatten() });
  }

  const { email, password } = parsed.data;

  try {
    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    // Check password
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const token = signAppJwt(user._id, user.email);

    return res.status(200).json({
      token,
      user: { id: user._id, name: user.name, email: user.email, goal: user.goal },
    });
  } catch (err) {
    console.error('[login] unexpected error:', err);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// ── POST /auth/send-otp ──────────────────────────────────────────────────────

router.post('/send-otp', async (req, res) => {
  const parsed = sendOTPSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(422).json({ error: 'Validation failed', details: parsed.error.flatten() });
  }

  const { email } = parsed.data;

  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Generate and send OTP
    const otp = user.generateOTP();
    await user.save();

    try {
      await sendOTP(email, otp);
      return res.status(200).json({
        message: 'OTP sent to your email',
        email: email
      });
    } catch (emailError) {
      console.error('Email sending failed:', emailError);
      return res.status(500).json({ error: 'Failed to send OTP email. Please try again.' });
    }
  } catch (err) {
    console.error('[send-otp] unexpected error:', err);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// ── POST /auth/verify-otp ────────────────────────────────────────────────────

router.post('/verify-otp', async (req, res) => {
  const parsed = verifyOTPSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(422).json({ error: 'Validation failed', details: parsed.error.flatten() });
  }

  const { email, otp } = parsed.data;

  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Verify OTP
    const isValid = user.verifyOTP(otp);
    if (!isValid) {
      return res.status(400).json({ error: 'Invalid or expired OTP' });
    }

    await user.save();

    const token = signAppJwt(user._id, user.email);

    return res.status(200).json({
      token,
      user: { id: user._id, name: user.name, email: user.email, goal: user.goal },
      message: 'Email verified successfully'
    });
  } catch (err) {
    console.error('[verify-otp] unexpected error:', err);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// ── POST /auth/forgot-password ───────────────────────────────────────────────

router.post('/forgot-password', async (req, res) => {
  const parsed = forgotPasswordSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(422).json({ error: 'Validation failed', details: parsed.error.flatten() });
  }

  const { email } = parsed.data;

  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Generate and send OTP for password reset
    const otp = user.generateOTP();
    await user.save();

    try {
      await sendPasswordResetOTP(email, otp);
      return res.status(200).json({
        message: 'Password reset OTP sent to your email',
        email: email
      });
    } catch (emailError) {
      console.error('Email sending failed:', emailError);
      return res.status(500).json({ error: 'Failed to send password reset email. Please try again.' });
    }
  } catch (err) {
    console.error('[forgot-password] unexpected error:', err);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// ── POST /auth/reset-password ────────────────────────────────────────────────

router.post('/reset-password', async (req, res) => {
  const parsed = resetPasswordSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(422).json({ error: 'Validation failed', details: parsed.error.flatten() });
  }

  const { email, otp, newPassword } = parsed.data;

  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Verify OTP
    const isValid = user.verifyOTP(otp);
    if (!isValid) {
      return res.status(400).json({ error: 'Invalid or expired OTP' });
    }

    // Update password
    user.password = newPassword;
    await user.save();

    return res.status(200).json({
      message: 'Password reset successfully'
    });
  } catch (err) {
    console.error('[reset-password] unexpected error:', err);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
