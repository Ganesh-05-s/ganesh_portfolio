const express = require('express');
const router = express.Router();
const { sendContactEmail } = require('../controllers/contactController');
const { contactValidationRules, handleValidationErrors } = require('../middleware/validate');
const { contactLimiter } = require('../middleware/rateLimiter');

// POST /api/contact
// Apply rate limiting → validate → sanitize → send email
router.post(
  '/',
  contactLimiter,
  contactValidationRules,
  handleValidationErrors,
  sendContactEmail
);

module.exports = router;
