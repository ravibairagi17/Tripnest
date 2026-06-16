/**
 * Chatbot Service - Mock AI Assistant
 * Provides predefined responses for common user queries
 */

class ChatbotService {
  constructor() {
    this.responses = {
      booking: [
        {
          keywords: ['book', 'booking', 'reserve', 'reservation'],
          response: "To book a property, browse our listings and click on any property you like. You'll find a 'Book Now' button on the property details page. Fill in your check-in and check-out dates, and follow the simple booking process. Your reservation will be confirmed instantly!"
        },
        {
          keywords: ['cancel', 'cancellation'],
          response: "You can cancel your booking by going to your profile and viewing your bookings. Click on the booking you wish to cancel and select the cancel option. Free cancellation is available up to 24 hours before check-in."
        },
        {
          keywords: ['modify', 'change', 'update'],
          response: "To modify your booking, please contact our support team through the contact page or use the chat support. We'll help you change your dates or update your reservation details."
        }
      ],
      property: [
        {
          keywords: ['property', 'listing', 'house', 'apartment', 'room', 'villa'],
          response: "Our properties include cozy apartments, spacious villas, private rooms, and unique stays. Each listing includes detailed photos, amenities, location information, and guest reviews to help you make the best choice for your trip."
        },
        {
          keywords: ['amenities', 'facility', 'features'],
          response: "Properties on TripNest offer various amenities such as WiFi, kitchen, parking, pool, air conditioning, and more. You can filter listings by amenities to find exactly what you need for your stay."
        },
        {
          keywords: ['location', 'where', 'area'],
          response: "We have properties in various locations worldwide. Use our search bar to find properties in your desired destination. Each listing shows the exact location on a map for your convenience."
        }
      ],
      pricing: [
        {
          keywords: ['price', 'cost', 'expensive', 'cheap', 'affordable'],
          response: "Our prices vary based on property type, location, season, and duration of stay. You can use our price filter to find properties within your budget. We offer competitive rates with no hidden fees!"
        },
        {
          keywords: ['discount', 'offer', 'deal', 'promotion'],
          response: "We regularly offer special deals and discounts. Check our homepage for current promotions. Longer stays often come with better rates. Sign up for our newsletter to get exclusive offers!"
        },
        {
          keywords: ['fee', 'charge', 'extra'],
          response: "The price you see includes all standard fees. Some properties may have additional charges for extra services like cleaning fees or local taxes, which are clearly displayed before you complete your booking."
        }
      ],
      checkin: [
        {
          keywords: ['check-in', 'checkin', 'arrival', 'check in'],
          response: "Standard check-in time is 3:00 PM. Early check-in may be available upon request - contact the host directly through the messaging system. You'll receive check-in instructions 24 hours before your arrival."
        },
        {
          keywords: ['check-out', 'checkout', 'departure', 'check out'],
          response: "Standard check-out time is 11:00 AM. Late check-out can sometimes be arranged with the host. Please ensure the property is left in good condition and follow the check-out instructions provided."
        },
        {
          keywords: ['rules', 'policy', 'guidelines'],
          response: "Each property has its own house rules which are displayed on the listing page. Common rules include no smoking, no parties, and quiet hours. Please respect these rules to ensure a pleasant stay for everyone."
        }
      ],
      support: [
        {
          keywords: ['help', 'support', 'contact', 'assist'],
          response: "I'm here to help! You can reach our support team 24/7 through the contact page on our website, email us at support@tripnest.com, or call our helpline. We typically respond within 2 hours."
        },
        {
          keywords: ['problem', 'issue', 'complaint', 'trouble'],
          response: "I'm sorry to hear you're experiencing an issue. Please describe your problem in detail, and I'll do my best to help. For urgent matters, you can also contact our support team directly."
        },
        {
          keywords: ['feedback', 'review', 'suggestion'],
          response: "We love hearing from our guests! You can leave reviews for properties you've stayed at. For general feedback about TripNest, please use our contact form. Your input helps us improve!"
        }
      ],
      greeting: [
        {
          keywords: ['hello', 'hi', 'hey', 'greetings'],
          response: "Hello! Welcome to TripNest! I'm your AI assistant, here to help you with bookings, property information, pricing, check-in/out details, and any other questions you might have. How can I assist you today?"
        },
        {
          keywords: ['thanks', 'thank you', 'appreciate'],
          response: "You're welcome! I'm glad I could help. If you have any more questions, feel free to ask. Enjoy your experience with TripNest!"
        }
      ],
      general: [
        {
          keywords: ['what', 'how', 'can', 'do'],
          response: "I can help you with: 🏠 Finding and booking properties, 💰 Understanding pricing and fees, 📅 Check-in/check-out information, 📞 Contacting support, and much more! Just ask me anything about TripNest."
        }
      ]
    };
  }

  /**
   * Process user message and generate appropriate response
   * @param {string} message - User's message
   * @returns {string} - Bot's response
   */
  processMessage(message) {
    if (!message || typeof message !== 'string') {
      return this.getFallbackResponse();
    }

    const lowerMessage = message.toLowerCase().trim();

    // Check for empty message
    if (lowerMessage.length === 0) {
      return "Please type a message so I can help you!";
    }

    // Check each category for matching keywords
    for (const category of Object.values(this.responses)) {
      for (const item of category) {
        if (this.hasKeywordMatch(lowerMessage, item.keywords)) {
          return item.response;
        }
      }
    }

    // If no match found, return general response
    return this.getGeneralResponse();
  }

  /**
   * Check if message contains any of the keywords
   * @param {string} message - Lowercase message
   * @param {Array} keywords - Array of keywords to check
   * @returns {boolean}
   */
  hasKeywordMatch(message, keywords) {
    return keywords.some(keyword => message.includes(keyword.toLowerCase()));
  }

  /**
   * Get fallback response when no match is found
   * @returns {string}
   */
  getFallbackResponse() {
    const fallbackResponses = [
      "I'm not sure I understand. Could you please rephrase your question? I can help with bookings, properties, pricing, check-in/out, and support.",
      "I'm still learning! Could you provide more details? I'm here to help with anything related to TripNest.",
      "Let me help you better. Are you asking about bookings, properties, pricing, or need support?"
    ];
    return fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)];
  }

  /**
   * Get general information response
   * @returns {string}
   */
  getGeneralResponse() {
    return this.getFallbackResponse();
  }

  /**
   * Get welcome message
   * @returns {string}
   */
  getWelcomeMessage() {
    return "👋 Hi there! Welcome to TripNest! I'm your AI assistant. I can help you with:\n\n🏠 Booking properties\n📍 Property details\n💰 Pricing information\n📅 Check-in/check-out rules\n📞 Contact support\n\nHow can I help you today?";
  }
}

module.exports = new ChatbotService();
