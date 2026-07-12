const rateLimit = require('express-rate-limit');

/**
 * Rate limiter for the contact endpoint.
 * Allows max 5 requests per IP per 15 minutes to prevent spam.
 */
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5,
  message: {
    success: false,
    message: 'Too many messages sent from this IP. Please try again after 15 minutes.',
  },
  standardHeaders: true,
  legacyHeaders: false,
});

module.exports = { contactLimiter };
