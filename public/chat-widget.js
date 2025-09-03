/**
 * AceKya AI Chat Widget
 * A modern, responsive chat widget for websites
 * 
 * Usage:
 * <script src="https://your-domain.com/chat-widget.js"></script>
 * <script>
 *   AceKyaChat.init({
 *     businessId: 'your_business_id',
 *     position: 'bottom-right', // bottom-right, bottom-left, top-right, top-left
 *     theme: 'light', // light, dark
 *     primaryColor: '#3B82F6',
 *     title: 'Chat with us',
 *     subtitle: 'Ask us anything!'
 *   });
 * </script>
 */

(function() {
  'use strict';

  // Chat Widget Class
  class AceKyaChatWidget {
    constructor(config) {
      this.config = {
        businessId: '',
        position: 'bottom-right',
        theme: 'light',
        primaryColor: '#3B82F6',
        title: 'Chat with us',
        subtitle: 'Ask us anything!',
        apiUrl: 'https://your-backend-domain.com/api/v1',
        ...config
      };
      
      this.isOpen = false;
      this.messages = [];
      this.currentUser = null;
      this.init();
    }

    init() {
      this.createStyles();
      this.createWidget();
      this.bindEvents();
      this.loadChatHistory();
    }

    createStyles() {
      const styleId = 'acekya-chat-widget-styles';
      if (document.getElementById(styleId)) return;

      const styles = `
        .acekya-chat-widget {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          position: fixed;
          z-index: 999999;
          transition: all 0.3s ease;
        }

        .acekya-chat-widget.acekya-chat-widget--bottom-right {
          bottom: 20px;
          right: 20px;
        }

        .acekya-chat-widget.acekya-chat-widget--bottom-left {
          bottom: 20px;
          left: 20px;
        }

        .acekya-chat-widget.acekya-chat-widget--top-right {
          top: 20px;
          right: 20px;
        }

        .acekya-chat-widget.acekya-chat-widget--top-left {
          top: 20px;
          left: 20px;
        }

        .acekya-chat-widget__toggle {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background: ${this.config.primaryColor};
          color: white;
          border: none;
          cursor: pointer;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 24px;
          transition: all 0.3s ease;
        }

        .acekya-chat-widget__toggle:hover {
          transform: scale(1.1);
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2);
        }

        .acekya-chat-widget__container {
          position: absolute;
          bottom: 80px;
          right: 0;
          width: 350px;
          height: 500px;
          background: white;
          border-radius: 16px;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15);
          display: none;
          flex-direction: column;
          overflow: hidden;
          border: 1px solid #e5e7eb;
        }

        .acekya-chat-widget__container.acekya-chat-widget__container--open {
          display: flex;
        }

        .acekya-chat-widget__header {
          background: ${this.config.primaryColor};
          color: white;
          padding: 20px;
          border-radius: 16px 16px 0 0;
        }

        .acekya-chat-widget__header h3 {
          margin: 0 0 4px 0;
          font-size: 18px;
          font-weight: 600;
        }

        .acekya-chat-widget__header p {
          margin: 0;
          font-size: 14px;
          opacity: 0.9;
        }

        .acekya-chat-widget__close {
          position: absolute;
          top: 16px;
          right: 16px;
          background: none;
          border: none;
          color: white;
          cursor: pointer;
          font-size: 20px;
          opacity: 0.8;
          transition: opacity 0.2s ease;
        }

        .acekya-chat-widget__close:hover {
          opacity: 1;
        }

        .acekya-chat-widget__messages {
          flex: 1;
          padding: 20px;
          overflow-y: auto;
          background: #f9fafb;
        }

        .acekya-chat-widget__message {
          margin-bottom: 16px;
          display: flex;
          align-items: flex-start;
        }

        .acekya-chat-widget__message--user {
          justify-content: flex-end;
        }

        .acekya-chat-widget__message--bot {
          justify-content: flex-start;
        }

        .acekya-chat-widget__message-content {
          max-width: 80%;
          padding: 12px 16px;
          border-radius: 18px;
          font-size: 14px;
          line-height: 1.4;
        }

        .acekya-chat-widget__message--user .acekya-chat-widget__message-content {
          background: ${this.config.primaryColor};
          color: white;
          border-bottom-right-radius: 6px;
        }

        .acekya-chat-widget__message--bot .acekya-chat-widget__message-content {
          background: white;
          color: #374151;
          border: 1px solid #e5e7eb;
          border-bottom-left-radius: 6px;
        }

        .acekya-chat-widget__input-container {
          padding: 20px;
          background: white;
          border-top: 1px solid #e5e7eb;
        }

        .acekya-chat-widget__input-wrapper {
          display: flex;
          gap: 8px;
        }

        .acekya-chat-widget__input {
          flex: 1;
          padding: 12px 16px;
          border: 1px solid #d1d5db;
          border-radius: 24px;
          font-size: 14px;
          outline: none;
          transition: border-color 0.2s ease;
        }

        .acekya-chat-widget__input:focus {
          border-color: ${this.config.primaryColor};
        }

        .acekya-chat-widget__send {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: ${this.config.primaryColor};
          color: white;
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s ease;
        }

        .acekya-chat-widget__send:hover {
          transform: scale(1.05);
        }

        .acekya-chat-widget__send:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .acekya-chat-widget__typing {
          padding: 12px 16px;
          background: white;
          border: 1px solid #e5e7eb;
          border-radius: 18px;
          border-bottom-left-radius: 6px;
          color: #6b7280;
          font-size: 14px;
          display: none;
        }

        .acekya-chat-widget__typing.acekya-chat-widget__typing--active {
          display: block;
        }

        .acekya-chat-widget__typing-dots {
          display: inline-block;
        }

        .acekya-chat-widget__typing-dots::after {
          content: '';
          animation: typing 1.4s infinite;
        }

        @keyframes typing {
          0%, 20% { content: ''; }
          40% { content: '.'; }
          60% { content: '..'; }
          80%, 100% { content: '...'; }
        }

        .acekya-chat-widget__welcome {
          text-align: center;
          padding: 40px 20px;
          color: #6b7280;
        }

        .acekya-chat-widget__welcome h4 {
          margin: 0 0 8px 0;
          color: #374151;
          font-size: 16px;
        }

        .acekya-chat-widget__welcome p {
          margin: 0;
          font-size: 14px;
        }

        @media (max-width: 480px) {
          .acekya-chat-widget__container {
            width: calc(100vw - 40px);
            height: calc(100vh - 120px);
            bottom: 80px;
            right: 20px;
            left: 20px;
          }
        }
      `;

      const styleElement = document.createElement('style');
      styleElement.id = styleId;
      styleElement.textContent = styles;
      document.head.appendChild(styleElement);
    }

    createWidget() {
      const widget = document.createElement('div');
      widget.className = `acekya-chat-widget acekya-chat-widget--${this.config.position}`;
      widget.innerHTML = `
        <button class="acekya-chat-widget__toggle" aria-label="Open chat">
          💬
        </button>
        <div class="acekya-chat-widget__container">
          <div class="acekya-chat-widget__header">
            <button class="acekya-chat-widget__close" aria-label="Close chat">×</button>
            <h3>${this.config.title}</h3>
            <p>${this.config.subtitle}</p>
          </div>
          <div class="acekya-chat-widget__messages">
            <div class="acekya-chat-widget__welcome">
              <h4>👋 Welcome!</h4>
              <p>How can I help you today?</p>
            </div>
          </div>
          <div class="acekya-chat-widget__typing">
            <span class="acekya-chat-widget__typing-dots">Bot is typing</span>
          </div>
          <div class="acekya-chat-widget__input-container">
            <div class="acekya-chat-widget__input-wrapper">
              <input 
                type="text" 
                class="acekya-chat-widget__input" 
                placeholder="Type your message..."
                maxlength="500"
              >
              <button class="acekya-chat-widget__send" aria-label="Send message">
                ➤
              </button>
            </div>
          </div>
        </div>
      `;

      this.widget = widget;
      this.toggle = widget.querySelector('.acekya-chat-widget__toggle');
      this.container = widget.querySelector('.acekya-chat-widget__container');
      this.close = widget.querySelector('.acekya-chat-widget__close');
      this.messagesContainer = widget.querySelector('.acekya-chat-widget__messages');
      this.input = widget.querySelector('.acekya-chat-widget__input');
      this.send = widget.querySelector('.acekya-chat-widget__send');
      this.typing = widget.querySelector('.acekya-chat-widget__typing');

      document.body.appendChild(widget);
    }

    bindEvents() {
      this.toggle.addEventListener('click', () => this.toggleChat());
      this.close.addEventListener('click', () => this.closeChat());
      this.send.addEventListener('click', () => this.sendMessage());
      this.input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') this.sendMessage();
      });

      // Close on outside click
      document.addEventListener('click', (e) => {
        if (!this.widget.contains(e.target)) {
          this.closeChat();
        }
      });
    }

    toggleChat() {
      if (this.isOpen) {
        this.closeChat();
      } else {
        this.openChat();
      }
    }

    openChat() {
      this.isOpen = true;
      this.container.classList.add('acekya-chat-widget__container--open');
      this.input.focus();
    }

    closeChat() {
      this.isOpen = false;
      this.container.classList.remove('acekya-chat-widget__container--open');
    }

    async sendMessage() {
      const message = this.input.value.trim();
      if (!message) return;

      // Add user message
      this.addMessage(message, 'user');
      this.input.value = '';

      // Show typing indicator
      this.showTyping(true);

      try {
        // Send to backend
        const response = await this.sendToBackend(message);
        this.addMessage(response.reply || 'Sorry, I couldn\'t process your message.', 'bot');
      } catch (error) {
        console.error('Chat error:', error);
        this.addMessage('Sorry, something went wrong. Please try again.', 'bot');
      } finally {
        this.showTyping(false);
      }
    }

    async sendToBackend(message) {
      const response = await fetch(`${this.config.apiUrl}/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: message,
          business_id: this.config.businessId,
          user_id: this.currentUser || this.generateUserId(),
          platform: 'web'
        })
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    }

    addMessage(content, type) {
      const messageElement = document.createElement('div');
      messageElement.className = `acekya-chat-widget__message acekya-chat-widget__message--${type}`;
      
      messageElement.innerHTML = `
        <div class="acekya-chat-widget__message-content">
          ${this.escapeHtml(content)}
        </div>
      `;

      this.messagesContainer.appendChild(messageElement);
      this.scrollToBottom();

      // Store message
      this.messages.push({
        type,
        content,
        timestamp: new Date().toISOString()
      });

      // Save to localStorage
      this.saveChatHistory();
    }

    showTyping(show) {
      if (show) {
        this.typing.classList.add('acekya-chat-widget__typing--active');
      } else {
        this.typing.classList.remove('acekya-chat-widget__typing--active');
      }
    }

    scrollToBottom() {
      this.messagesContainer.scrollTop = this.messagesContainer.scrollHeight;
    }

    generateUserId() {
      if (!this.currentUser) {
        this.currentUser = 'web_' + Math.random().toString(36).substr(2, 9);
        localStorage.setItem('acekya_chat_user_id', this.currentUser);
      }
      return this.currentUser;
    }

    loadChatHistory() {
      const saved = localStorage.getItem(`acekya_chat_history_${this.config.businessId}`);
      if (saved) {
        try {
          this.messages = JSON.parse(saved);
          this.messages.forEach(msg => {
            if (msg.type !== 'welcome') {
              this.addMessage(msg.content, msg.type);
            }
          });
        } catch (e) {
          console.error('Error loading chat history:', e);
        }
      }

      // Load user ID
      const userId = localStorage.getItem('acekya_chat_user_id');
      if (userId) {
        this.currentUser = userId;
      }
    }

    saveChatHistory() {
      try {
        localStorage.setItem(
          `acekya_chat_history_${this.config.businessId}`, 
          JSON.stringify(this.messages)
        );
      } catch (e) {
        console.error('Error saving chat history:', e);
      }
    }

    escapeHtml(text) {
      const div = document.createElement('div');
      div.textContent = text;
      return div.innerHTML;
    }

    // Public methods
    open() {
      this.openChat();
    }

    close() {
      this.closeChat();
    }

    send(message) {
      this.input.value = message;
      this.sendMessage();
    }

    clear() {
      this.messages = [];
      this.messagesContainer.innerHTML = `
        <div class="acekya-chat-widget__welcome">
          <h4>👋 Welcome!</h4>
          <p>How can I help you today?</p>
        </div>
      `;
      this.saveChatHistory();
    }
  }

  // Global namespace
  window.AceKyaChat = {
    instances: new Map(),

    init(config) {
      if (!config.businessId) {
        console.error('AceKya Chat Widget: businessId is required');
        return;
      }

      const instance = new AceKyaChatWidget(config);
      this.instances.set(config.businessId, instance);
      return instance;
    },

    get(businessId) {
      return this.instances.get(businessId);
    },

    open(businessId) {
      const instance = this.instances.get(businessId);
      if (instance) instance.open();
    },

    close(businessId) {
      const instance = this.instances.get(businessId);
      if (instance) instance.close();
    }
  };

})();
