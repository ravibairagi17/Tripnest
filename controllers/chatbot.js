const chatbotService = require('../utils/chatbotService');

/**
 * Chatbot Controller
 * Handles chatbot API requests
 */

exports.sendMessage = async (req, res) => {
  try {
    // Check if req.body exists
    if (!req.body) {
      console.error('Chatbot error: req.body is undefined');
      return res.status(400).json({
        success: false,
        error: 'Request body is missing'
      });
    }

    const { message } = req.body;

    if (!message) {
      return res.status(400).json({
        success: false,
        error: 'Message is required'
      });
    }

    // Process message through chatbot service
    const response = chatbotService.processMessage(message);

    res.json({
      success: true,
      response: response
    });
  } catch (error) {
    console.error('Chatbot error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to process message',
      details: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

exports.getWelcomeMessage = (req, res) => {
  try {
    const welcomeMessage = chatbotService.getWelcomeMessage();
    res.json({
      success: true,
      response: welcomeMessage
    });
  } catch (error) {
    console.error('Chatbot welcome error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to get welcome message',
      details: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};
