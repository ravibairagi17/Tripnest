/**
 * Chatbot Widget JavaScript
 * Handles UI interactions and API calls for the chatbot
 */

(function() {
  'use strict';

  // DOM Elements
  const chatbotToggle = document.getElementById('chatbot-toggle');
  const chatbotWindow = document.getElementById('chatbot-window');
  const chatbotClose = document.getElementById('chatbot-close');
  const chatbotForm = document.getElementById('chatbot-form');
  const chatbotInput = document.getElementById('chatbot-input');
  const chatbotMessages = document.getElementById('chatbot-messages');
  const chatbotBadge = document.querySelector('.chatbot-badge');

  // State
  let isOpen = false;
  let isFirstOpen = true;

  // Initialize chatbot
  function init() {
    if (!chatbotToggle || !chatbotWindow) return;

    // Event Listeners
    chatbotToggle.addEventListener('click', toggleChatbot);
    chatbotClose.addEventListener('click', closeChatbot);
    chatbotForm.addEventListener('submit', handleSubmit);
    chatbotInput.addEventListener('keypress', handleKeyPress);

    // Close chatbot when clicking outside
    document.addEventListener('click', handleClickOutside);
  }

  // Toggle chatbot window
  function toggleChatbot() {
    isOpen = !isOpen;
    chatbotWindow.classList.toggle('active', isOpen);

    if (isOpen && isFirstOpen) {
      loadWelcomeMessage();
      isFirstOpen = false;
      hideBadge();
    }

    if (isOpen) {
      chatbotInput.focus();
    }
  }

  // Close chatbot window
  function closeChatbot() {
    isOpen = false;
    chatbotWindow.classList.remove('active');
  }

  // Handle click outside chatbot
  function handleClickOutside(event) {
    if (isOpen && !chatbotWindow.contains(event.target) && !chatbotToggle.contains(event.target)) {
      closeChatbot();
    }
  }

  // Handle key press in input
  function handleKeyPress(event) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      handleSubmit(event);
    }
  }

  // Handle form submission
  async function handleSubmit(event) {
    event.preventDefault();

    const message = chatbotInput.value.trim();
    if (!message) return;

    // Add user message to chat
    addMessage(message, 'user');
    chatbotInput.value = '';

    // Show loading indicator
    showLoading();

    try {
      // Send message to API
      const response = await fetch('/api/chatbot/message', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ message })
      });

      const data = await response.json();

      // Remove loading indicator
      hideLoading();

      if (data.success) {
        addMessage(data.response, 'bot');
      } else {
        addMessage('Sorry, I encountered an error. Please try again.', 'bot');
      }
    } catch (error) {
      console.error('Chatbot error:', error);
      hideLoading();
      addMessage('Sorry, I\'m having trouble connecting. Please try again later.', 'bot');
    }
  }

  // Load welcome message
  async function loadWelcomeMessage() {
    try {
      const response = await fetch('/api/chatbot/welcome');
      const data = await response.json();

      if (data.success) {
        addMessage(data.response, 'bot');
      }
    } catch (error) {
      console.error('Failed to load welcome message:', error);
      addMessage('👋 Hi there! Welcome to TripNest! How can I help you today?', 'bot');
    }
  }

  // Add message to chat
  function addMessage(text, type) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `chatbot-message ${type}`;
    messageDiv.textContent = text;
    chatbotMessages.appendChild(messageDiv);
    scrollToBottom();
  }

  // Show loading indicator
  function showLoading() {
    const loadingDiv = document.createElement('div');
    loadingDiv.className = 'chatbot-loading';
    loadingDiv.id = 'chatbot-loading';
    loadingDiv.innerHTML = `
      <div class="chatbot-loading-dot"></div>
      <div class="chatbot-loading-dot"></div>
      <div class="chatbot-loading-dot"></div>
    `;
    chatbotMessages.appendChild(loadingDiv);
    scrollToBottom();
  }

  // Hide loading indicator
  function hideLoading() {
    const loadingDiv = document.getElementById('chatbot-loading');
    if (loadingDiv) {
      loadingDiv.remove();
    }
  }

  // Scroll to bottom of messages
  function scrollToBottom() {
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
  }

  // Hide badge
  function hideBadge() {
    if (chatbotBadge) {
      chatbotBadge.classList.remove('visible');
    }
  }

  // Show badge
  function showBadge() {
    if (chatbotBadge) {
      chatbotBadge.classList.add('visible');
    }
  }

  // Initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Show badge after a delay to attract attention
  setTimeout(() => {
    if (!isOpen) {
      showBadge();
    }
  }, 3000);

})();
