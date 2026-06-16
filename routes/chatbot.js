const express = require('express');
const router = express.Router();
const chatbotController = require('../controllers/chatbot');

/**
 * Chatbot Routes
 * API endpoints for chatbot functionality
 */

// Send message to chatbot
router.post('/message', chatbotController.sendMessage);

// Get welcome message
router.get('/welcome', chatbotController.getWelcomeMessage);

module.exports = router;
