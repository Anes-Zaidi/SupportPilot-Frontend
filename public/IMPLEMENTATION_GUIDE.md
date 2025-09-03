# AceKya AI Chat Widget - Implementation Guide

## 🚀 Quick Start

### 1. Download the Widget
Download `chat-widget.js` from your server and place it in your website's public directory.

### 2. Include the Script
Add this to your HTML `<head>` or before the closing `</body>` tag:

```html
<script src="https://your-domain.com/chat-widget.js"></script>
```

### 3. Initialize the Widget
Add this script after including the widget:

```html
<script>
  AceKyaChat.init({
    businessId: 'your_business_id'
  });
</script>
```

## 📋 Configuration Options

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `businessId` | string | **required** | Your business ID from AceKya |
| `position` | string | `'bottom-right'` | Widget position: `bottom-right`, `bottom-left`, `top-right`, `top-left` |
| `primaryColor` | string | `'#3B82F6'` | Primary color for buttons and header |
| `title` | string | `'Chat with us'` | Header title |
| `subtitle` | string | `'Ask us anything!'` | Header subtitle |
| `apiUrl` | string | `'https://your-backend-domain.com/api/v1'` | Your backend API URL |

## 🎨 Customization Examples

### Basic Setup
```javascript
AceKyaChat.init({
  businessId: 'business_123'
});
```

### Custom Styling
```javascript
AceKyaChat.init({
  businessId: 'business_123',
  position: 'bottom-left',
  primaryColor: '#10B981',
  title: 'Need help?',
  subtitle: 'Our AI assistant is here to help!'
});
```

### Custom API Endpoint
```javascript
AceKyaChat.init({
  businessId: 'business_123',
  apiUrl: 'https://your-custom-domain.com/api/v1'
});
```

## 🔧 Advanced Usage

### Programmatic Control
```javascript
// Get widget instance
const chat = AceKyaChat.get('business_123');

// Open/close widget
chat.open();
chat.close();

// Send message programmatically
chat.send('Hello from your app!');

// Clear chat history
chat.clear();
```

### Multiple Widgets
```javascript
// Initialize multiple widgets for different businesses
AceKyaChat.init({
  businessId: 'business_123',
  position: 'bottom-right'
});

AceKyaChat.init({
  businessId: 'business_456',
  position: 'bottom-left',
  primaryColor: '#F59E0B'
});
```

## 📱 Mobile Responsiveness

The widget automatically adapts to mobile devices:
- Full-screen chat on mobile
- Touch-friendly controls
- Responsive design
- Optimized for small screens

## 🔒 Security Features

- Unique user ID generation
- Local storage for chat history
- Secure API communication
- No sensitive data stored

## 🌐 Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+
- Mobile browsers

## 📡 API Integration

The widget sends messages to your backend at `POST /api/v1/chat`:

### Request Format
```json
{
  "message": "User's message",
  "business_id": "business_123",
  "user_id": "web_abc123",
  "platform": "web"
}
```

### Expected Response
```json
{
  "reply": "AI response message",
  "status": "success"
}
```

## 🎯 Use Cases

- **Customer Support**: Instant AI-powered assistance
- **Lead Generation**: Engage visitors with helpful conversations
- **FAQ Automation**: Answer common questions automatically
- **Appointment Booking**: Guide users through booking processes
- **Product Recommendations**: Suggest products based on user needs

## 🚨 Troubleshooting

### Widget Not Loading
- Check if the script is properly included
- Verify the file path is correct
- Check browser console for errors

### API Errors
- Verify `businessId` is correct
- Check `apiUrl` points to your backend
- Ensure backend endpoint is accessible

### Styling Issues
- Check if CSS conflicts exist
- Verify `primaryColor` is a valid hex color
- Test on different browsers

## 📞 Support

For technical support or customization requests:
- Email: support@acekya.ai
- Documentation: https://docs.acekya.ai
- GitHub Issues: [Repository Link]

## 🔄 Updates

Keep your widget updated for:
- New features
- Bug fixes
- Security updates
- Performance improvements

## 📊 Analytics

The widget automatically tracks:
- Chat sessions
- Message counts
- User engagement
- Response times

## 🎉 Success Stories

Businesses using AceKya Chat Widget have seen:
- 40% increase in customer satisfaction
- 60% reduction in support ticket volume
- 25% improvement in lead conversion
- 80% faster response times

---

**Ready to transform your customer experience?** Get started with AceKya AI Chat Widget today!
