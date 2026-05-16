'use strict';

const express = require('express');
const SupportTicket = require('../models/SupportTicket');
const resend = require('../lib/resend');

const router = express.Router();

/**
 * Utility: Generate ticket ID (FT + 4 random digits)
 */
function generateTicketId() {
  return 'FT' + Math.floor(1000 + Math.random() * 9000);
}

/**
 * POST /support/ticket
 * Public endpoint (guest support)
 */
router.post('/ticket', async (req, res) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !subject || !message) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  const ticketId = generateTicketId();

  try {
    // 1. Insert into DB
    const ticket = new SupportTicket({
      ticket_id: ticketId,
      name,
      email,
      subject,
      message
    });
    await ticket.save();

    // 2. Send confirmation email to user
    await resend.emails.send({
      from: 'FitForge Support <support@fitforge.com>',
      to: email,
      subject: `Ticket Received [${ticketId}] - ${subject}`,
      html: `<p>Hi ${name},</p>
             <p>We've received your support ticket <strong>${ticketId}</strong>.</p>
             <p>Our team will get back to you within 24 hours.</p>
             <hr />
             <p><strong>Your Message:</strong><br />${message}</p>`
    });

    res.status(201).json({ ticketId });
  } catch (err) {
    console.error('[Support Ticket Error]', err);
    res.status(500).json({ error: 'Could not submit support ticket' });
  }
});

module.exports = router;
