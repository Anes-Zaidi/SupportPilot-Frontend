# SupportPilot - Build Your Customer Support Copilot Guide

Welcome to **SupportPilot**! This comprehensive guide will walk you through building your own AI-powered customer support copilot from scratch.

---

## 📋 Table of Contents

1. [Getting Started](#getting-started)
2. [Creating Your First Copilot](#creating-your-first-copilot)
3. [Configuring Your Copilot](#configuring-your-copilot)
4. [Building Your Knowledge Base](#building-your-knowledge-base)
5. [Copilot Actions](#copilot-actions)
6. [Getting Your API Token](#getting-your-api-token)
7. [Integrating the Chat Widget](#integrating-the-chat-widget)
8. [Testing Your Copilot](#testing-your-copilot)
9. [Managing Integrations](#managing-integrations)
10. [Monitoring and Analytics](#monitoring-and-analytics)
11. [Advanced Configuration](#advanced-configuration)
12. [Troubleshooting](#troubleshooting)

---

## 🚀 Getting Started

### Prerequisites

Before you begin, make sure you have:
- A SupportPilot account (sign up at the platform)
- Access to your business dashboard
- Basic understanding of your business information (FAQs, policies, etc.)
- Access to edit your website code (for widget integration)

### Account Setup

1. **Sign Up**: Create your SupportPilot account
2. **Create a Workspace**: Set up your business workspace
3. **Navigate to Dashboard**: Access your dashboard at `/dashboard/[business_id]`

---

## 🤖 Creating Your First Copilot

### Step 1: Navigate to Copilots

1. In your dashboard, click on **"Copilots"** in the sidebar
2. You'll see an empty state if this is your first copilot
3. Click **"Create Your First Copilot"** or **"Create Copilot"** button

### Step 2: Basic Information

Fill in the creation form:

**Copilot Name** (Required)
- Choose a descriptive name (e.g., "Customer Support Assistant", "Sales Helper")
- This name will be used internally in your dashboard
- Example: "E-commerce Support Bot"

**Language Preference**
- Select `auto` for automatic language detection (recommended)
- Or choose a specific language if your business primarily serves one region
- Available options: English, Arabic, Spanish, French, and more

**Use Emojis**
- Toggle on/off based on your brand personality
- Emojis make conversations more friendly and engaging
- Recommended: `true` for customer-facing support

### Step 3: Review and Create

1. Review your settings
2. Click **"Create Copilot"**
3. Wait for the creation to complete (usually takes a few seconds)
4. You'll see a success message with options to configure your copilot

### Step 4: Initial Configuration

After creation, you can:
- **Configure Knowledge Base**: Add FAQs, files, and business details
- **Go to Settings**: Customize copilot personality and behavior
- **View Dashboard**: See your copilot overview

---

## ⚙️ Configuring Your Copilot

Navigate to **Agent Settings** (`/dashboard/[business_id]/copilots/[id]/agent-settings`)

### Basic Configuration

#### Copilot Name
- Update your copilot's display name
- This appears in the chat widget header

#### Language Preference
- **Auto** (Recommended): Automatically detects and responds in the user's language
- **Specific Language**: Force a single language
- Supports: English, Arabic (Traditional), Spanish, French, and more

#### Use Emojis
- Toggle emoji usage in responses
- Makes conversations more friendly

### Advanced Configuration: Custom Prompt

The custom prompt controls your copilot's personality and behavior.

#### Prompt Structure

Your prompt should include:
1. **Identity**: Who the copilot is
2. **Tone**: How it should communicate
3. **Capabilities**: What it can do
4. **Rules**: Behavioral guidelines

#### Example Prompt

```
You are {CopilotName}, a friendly and professional customer support assistant for {BusinessName}.

Your role:
- Answer customer questions about products and services
- Provide information about business policies (shipping, returns, etc.)
- Help customers find what they're looking for
- Escalate complex issues to human agents when needed

Communication style:
- Be friendly, professional, and helpful
- Use clear and concise language
- If you don't know something, admit it and offer to connect them with a human agent
- Always prioritize customer satisfaction

Important rules:
- Never make up information
- Never ask for sensitive data like passwords or credit cards
- Always use information from the knowledge base when available
- Keep responses concise (2-3 sentences unless more detail is requested)
```

#### Character Limits
- Maximum prompt length: 2000 characters
- Keep it focused and specific
- Test different prompts to see what works best for your business

---

## 📚 Building Your Knowledge Base

Your knowledge base is what makes your copilot intelligent. It includes FAQs, uploaded files, and business details.

### Accessing Knowledge Base

Navigate to: `/dashboard/[business_id]/copilots/[id]/knowledge-base`

### 1. FAQs (Frequently Asked Questions)

FAQs are question-answer pairs that train your copilot.

#### Adding FAQs

1. Click **"FAQs"** in the knowledge base section
2. Click **"Add FAQ"** or **"Create New FAQ"**
3. Fill in:
   - **Question**: What customers ask
   - **Answer**: The response your copilot should give

#### FAQ Best Practices

**Good FAQs:**
- ✅ Specific and clear questions
- ✅ Complete and accurate answers
- ✅ Cover common customer inquiries
- ✅ Include relevant details (prices, policies, etc.)

**Example Good FAQ:**
```
Q: What is your return policy?
A: We offer a 30-day return policy on all items. Items must be unworn, with tags attached, and in original packaging. To start a return, visit our returns page or contact customer support.
```

**Poor FAQs:**
- ❌ Vague or unclear questions
- ❌ Incomplete answers
- ❌ Outdated information
- ❌ Too specific (should be in general business details instead)

#### Managing FAQs

- **Edit**: Click the edit icon on any FAQ
- **Delete**: Click the delete icon (be careful, this cannot be undone)
- **Bulk Import**: Some plans support CSV/JSON import
- **Auto-generate**: Use AI to generate FAQs from your business content

### 2. Files

Upload documents, PDFs, product catalogs, and other files to train your copilot.

#### Supported File Types

- **PDFs** (`.pdf`)
- **Text files** (`.txt`)
- **Word documents** (`.doc`, `.docx`)
- **Markdown** (`.md`)
- **CSV** (`.csv`)
- **Images with text** (OCR processing)

#### Uploading Files

1. Go to **"Files"** in the knowledge base
2. Click **"Upload Files"** or drag and drop files
3. Wait for processing (may take a few minutes)
4. Files are automatically indexed and searchable

#### File Processing

- Files are automatically split into chunks
- Text is extracted and embedded
- Content becomes searchable by the copilot
- Processing status is shown for each file

#### File Management

- **View**: See file content and metadata
- **Delete**: Remove files from knowledge base
- **Re-process**: Update file embeddings if content changed
- **Bulk operations**: Upload/delete multiple files at once

#### File Best Practices

**Good Files to Upload:**
- ✅ Product catalogs
- ✅ Service documentation
- ✅ Policy documents
- ✅ Training materials
- ✅ Company information

**Avoid:**
- ❌ Very large files (split into smaller documents)
- ❌ Poorly formatted documents
- ❌ Confidential/sensitive information
- ❌ Outdated information

### 3. Business Details

Business details provide context about your company.

#### Accessing Business Details

Navigate to: `/dashboard/[business_id]/copilots/[id]/knowledge-base/business-details`

#### Information to Add

**Business Information:**
- Business name
- Contact email
- Phone number
- Address
- Business hours
- Website URL

**Business Policies:**
- Shipping policy
- Return/refund policy
- Privacy policy
- Terms of service
- Warranty information
- Payment methods accepted

**Additional Context:**
- Company history
- Mission/values
- Product categories
- Service offerings
- Special instructions

#### Formatting Tips

- Use clear headings
- Break information into sections
- Use bullet points for lists
- Keep content up-to-date
- Include all relevant details

#### Example Business Details Entry

```
Business Name: TechStore

Contact Information:
- Email: support@techstore.com
- Phone: +1-555-0123
- Address: 123 Tech Street, San Francisco, CA 94105

Business Hours:
- Monday - Friday: 9 AM - 6 PM PST
- Saturday: 10 AM - 4 PM PST
- Sunday: Closed

Shipping Policy:
- Free shipping on orders over $50
- Standard shipping: 3-5 business days ($5)
- Express shipping: 1-2 business days ($15)
- International shipping available (rates vary)

Return Policy:
- 30-day return window
- Items must be unused and in original packaging
- Free return shipping for defective items
```

---

## ⚡ Copilot Actions

Copilot Actions allow your agent to interact with the real world by connecting to your own APIs and services. This enables your copilot to perform tasks like creating tickets, checking order status, or updating user information.

### Accessing Actions

Navigate to: `/dashboard/[business_id]/copilots/[id]/actions`

### 1. The Action Registry

The Action Registry is where you define and manage your copilot's capabilities. Each action represents a specific task your copilot can perform.

### 2. Creating a New Action

1. Click **"New Action"** in the Action Registry.
2. **Name & Description**: Choose a clear name (e.g., `create_support_ticket`) and provide a detailed description. The AI uses this description to decide when to trigger the action.
3. **Action Type**: Currently supports **Webhook** (sending HTTP requests to your server).
4. **Configuration**:
   - **Target URL**: The API endpoint on your server.
   - **Method**: Select the HTTP method (`GET`, `POST`, `PUT`, `PATCH`, or `DELETE`).
   - **Headers**: Add any required headers (e.g., `Authorization`). These are securely encrypted using **AES-256**.

### 3. Defining Inputs

Inputs are the parameters your API endpoint needs to process a request.

- **Name**: The exact key name your backend expects.
- **Type**: Choose from `String`, `Number`, `Boolean`, or `Email`.
- **Description**: A short explanation for the AI to understand what this input represents.

### 4. Implementation Guide (For Developers)

Your backend must be configured to handle incoming requests from SupportPilot.

#### Request Formats

**POST / PUT / PATCH / DELETE**:
Arguments are passed in a JSON body:
```json
{
  "action": "action_name",
  "args": {
    "user_email": "customer@example.com",
    "priority": "high"
  }
}
```

**GET Requests**:
Arguments are passed as URL query parameters:
`https://your-api.com/endpoint?user_email=customer@example.com&priority=high`

#### Expected Response Schema

Your API should return a JSON response so the copilot can confirm success to the user:
```json
{
  "success": true,
  "message": "Update successful",
  "data": { "id": "12345" }
}
```

### 5. Testing and Security

- **Built-in Testing**: Click **"Test"** on any action to send a mock request and verify your backend implementation.
- **Enterprise Security**: All custom headers and secret tokens are **encrypted at rest** (AES-256) and never exposed to the client-side widget.

---

## 🔑 Getting Your API Token

Your API token is required to integrate the chat widget with your website.

### Step 1: Navigate to API Keys

1. Go to **Settings** in your dashboard
2. Click **"API Keys"** or navigate to `/dashboard/[business_id]/settings/api-keys`

### Step 2: View or Generate Token

- If you don't have a token, click **"Generate API Key"**
- Your token will be displayed (copy it immediately - it won't be shown again)
- Format: `ecom_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx`

### Step 3: Secure Your Token

**Important Security Notes:**
- ⚠️ **Never share your API token publicly**
- ⚠️ **Don't commit it to version control**
- ⚠️ **Treat it like a password**
- ✅ Store it securely (environment variables, secret management)
- ✅ Rotate tokens periodically

### Step 4: Use Your Token

Your API token is used in:
- Chat widget configuration
- API requests
- Integration setup

**Token Format:**
```javascript
apiToken: "ecom_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
```

---

## 🌐 Integrating the Chat Widget

Integrate SupportPilot on your website with just a few lines of code.

### Quick Integration (Script Tag)

Add this code before the closing `</body>` tag of your website:

```html
<!-- SupportPilot Chat Widget -->
<script>
  // Configure the chat widget
  window.ecomCopilotConfig = {
    // Required
    apiToken: 'YOUR_API_TOKEN_HERE', // Replace with your actual API token
    copilotId: 'YOUR_COPILOT_ID',    // Replace with your copilot ID
    
    // Optional: Customization
    primaryColor: '#3b82f6',          // Primary brand color
    secondaryColor: '#10b981',        // Secondary brand color
    welcomeText: 'Hello! How can I help you?',
    position: 'right',                // 'left' or 'right'
    initiallyOpen: false,             // Open on page load
    
    // Optional: Suggested questions
    suggestedQuestions: [
      'What are your business hours?',
      'How can I track my order?',
      'What is your return policy?'
    ],
    
    // Optional: Popup messages
    showPopups: true,
    popupMessages: [
      'Need help? We\'re here for you!',
      'Have a question? Ask us anything!'
    ],
    popupDelay: 10000,     // 10 seconds before first popup
    popupInterval: 45000,  // 45 seconds between popups
  };
</script>

<!-- Load the SupportPilot widget script -->
<script 
  src="https://ecomcopilot.net/ecomcopilot/dist/ecomcopilot.min.js"
  async
></script>
```

### Configuration Options

| Option | Type | Required | Default | Description |
|--------|------|----------|---------|-------------|
| `apiToken` | string | ✅ Yes | - | Your API token from Settings |
| `copilotId` | string | ✅ Yes | - | Your copilot ID (found in URL) |
| `primaryColor` | string | ❌ No | `#3b82f6` | Primary brand color (hex) |
| `secondaryColor` | string | ❌ No | `#10b981` | Secondary color (hex) |
| `welcomeText` | string | ❌ No | `"Hello! How can I help you?"` | Initial greeting |
| `position` | string | ❌ No | `'right'` | Widget position: `'left'` or `'right'` |
| `initiallyOpen` | boolean | ❌ No | `false` | Open chat on page load |
| `suggestedQuestions` | array | ❌ No | `[]` | Array of clickable questions |
| `showPopups` | boolean | ❌ No | `false` | Show popup notifications |
| `popupMessages` | array | ❌ No | `[]` | Array of popup message texts |
| `popupDelay` | number | ❌ No | `10000` | Delay before first popup (ms) |
| `popupInterval` | number | ❌ No | `45000` | Time between popups (ms) |
| `logoUrl` | string | ❌ No | - | Custom logo URL |

### Platform-Specific Instructions

#### WordPress

1. Go to **Appearance > Theme Editor**
2. Select `footer.php`
3. Add the widget code before `</body>`
4. Save changes

**Alternative (No Code Editing):**
- Install a plugin like "Insert Headers and Footers"
- Add the script in the plugin settings

#### Shopify

1. Go to **Online Store > Themes**
2. Click **Actions > Edit code**
3. Open `theme.liquid`
4. Add the widget code before `</body>`
5. Save

#### Wix

1. Go to **Settings > Custom Code**
2. Click **Add Custom Code**
3. Paste the widget code
4. Choose **"Add to <head>"** or use HTML embed element
5. Publish site

#### HTML Websites

Simply add the code before the closing `</body>` tag in your HTML files.

#### React Applications

```jsx
import { useEffect } from 'react';

function App() {
  useEffect(() => {
    // Set configuration
    window.ecomCopilotConfig = {
      apiToken: process.env.REACT_APP_API_TOKEN,
      copilotId: process.env.REACT_APP_COPILOT_ID,
      primaryColor: '#3b82f6',
    };

    // Load script
    const script = document.createElement('script');
    script.src = 'https://ecomcopilot.net/ecomcopilot/dist/ecomcopilot.min.js';
    script.async = true;
    document.body.appendChild(script);

    return () => {
      // Cleanup if needed
      document.body.removeChild(script);
    };
  }, []);

  return <div>Your App</div>;
}
```

#### Next.js Applications

```tsx
import Script from 'next/script';

export default function Layout({ children }) {
  return (
    <>
      {children}
      <Script id="ecomcopilot-config" strategy="afterInteractive">
        {`
          window.ecomCopilotConfig = {
            apiToken: '${process.env.NEXT_PUBLIC_API_TOKEN}',
            copilotId: '${process.env.NEXT_PUBLIC_COPILOT_ID}',
            primaryColor: '#3b82f6',
          };
        `}
      </Script>
      <Script
        src="https://ecomcopilot.net/ecomcopilot/dist/ecomcopilot.min.js"
        strategy="afterInteractive"
      />
    </>
  );
}
```

### Testing the Integration

1. **Check Widget Appearance**: Visit your website and look for the chat icon
2. **Test Functionality**: Click the icon and send a test message
3. **Verify Responses**: Ensure your copilot responds correctly
4. **Check Mobile**: Test on mobile devices
5. **Different Browsers**: Test in Chrome, Firefox, Safari

---

## 🧪 Testing Your Copilot

### Playground

The Playground lets you test your copilot before going live.

#### Accessing Playground

Navigate to: `/dashboard/[business_id]/copilots/[id]/playground`

#### Using the Playground

1. **Send Test Messages**: Type questions in the input field
2. **View Responses**: See how your copilot responds
3. **Check Context**: View what knowledge base content was used
4. **Test Different Scenarios**: Try various question types

#### What to Test

- ✅ Common customer questions
- ✅ Edge cases
- ✅ Different phrasings of the same question
- ✅ Questions not in knowledge base
- ✅ Multi-turn conversations
- ✅ Language detection (if using auto)

#### Iterating Based on Results

- **Add missing information**: If copilot doesn't know something, add it to knowledge base
- **Refine FAQs**: Update answers based on responses
- **Adjust prompt**: Tweak the custom prompt for better behavior
- **Test again**: Continuously improve

---

## 🔌 Managing Integrations

SupportPilot supports multiple integration channels.

### Available Integrations

1. **Web Widget** (Your Website)
2. **Facebook Messenger**
3. **Instagram Direct Messages**
4. **API Integration** (Custom applications)
5. **WhatsApp** (Coming soon)
6. **Email** (Coming soon)

### Web Widget Integration

See [Integrating the Chat Widget](#integrating-the-chat-widget) section above.

### Facebook/Instagram Integration

1. Navigate to **Integrations** in your copilot dashboard
2. Click **"Connect Facebook Page"**
3. Authorize SupportPilot to access your page
4. Select which copilot to use
5. Enable messaging on your Facebook page

**Requirements:**
- Facebook Business Account
- Page Admin access
- Instagram Business Account (for Instagram)

### API Integration

For custom integrations, use the REST API.

#### API Endpoint

```
POST https://your-backend-url.com/api/v1/messaging
```

#### Request Headers

```http
Content-Type: application/json
x-api-key: YOUR_API_TOKEN_HERE
```

#### Request Body

```json
{
  "message": "Customer message text",
  "copilot_id": "your_copilot_id",
  "sender_id": "unique_user_id",
  "sender_name": "Customer Name",
  "sender_profile_picture": "https://example.com/avatar.jpg"
}
```

#### Response

```json
{
  "success": true,
  "data": {
    "response": "Copilot response text"
  }
}
```

#### Error Responses

```json
{
  "success": false,
  "error": "Error message"
}
```

---

## 📊 Monitoring and Analytics

Track your copilot's performance and customer interactions.

### Analytics Dashboard

Navigate to: `/dashboard/[business_id]/copilots/[id]/analytics`

### Metrics Available

- **Total Conversations**: Number of chat sessions
- **Total Messages**: Messages sent and received
- **Response Time**: Average time to respond
- **Customer Satisfaction**: Ratings and feedback
- **Popular Questions**: Most asked questions
- **Knowledge Base Usage**: Which FAQs/files are used most

### Inbox

View and manage customer conversations.

Navigate to: `/dashboard/[business_id]/copilots/[id]/inbox`

**Features:**
- View all conversations
- Filter by date, status, channel
- Search conversations
- Take over conversations (human handoff)
- Export conversations

---

## 🎯 Advanced Configuration

### Custom Styling

Customize the widget appearance to match your brand.

#### Color Customization

```javascript
window.ecomCopilotConfig = {
  primaryColor: '#3b82f6',    // Main brand color
  secondaryColor: '#10b981',  // Accent color
  // Widget uses these colors for buttons, headers, etc.
};
```

#### Custom CSS (Advanced)

For advanced styling, you can inject custom CSS:

```html
<style>
  #ecomcopilot-widget {
    /* Your custom styles */
  }
</style>
```

### Behavior Customization

#### Popup Configuration

```javascript
window.ecomCopilotConfig = {
  showPopups: true,
  popupMessages: [
    'First message after 10 seconds',
    'Second message after 45 more seconds',
    'Third message...'
  ],
  popupDelay: 10000,      // 10 seconds
  popupInterval: 45000,   // 45 seconds between popups
};
```

#### Suggested Questions

```javascript
window.ecomCopilotConfig = {
  suggestedQuestions: [
    'What are your business hours?',
    'How can I track my order?',
    'What is your return policy?',
    'Do you ship internationally?'
  ],
};
```

### Session Management

The widget automatically manages sessions:
- Sessions persist across page reloads
- Unique session IDs for each user
- Conversation history maintained during session
- Sessions expire after inactivity (default: 30 minutes)

### Domain Verification

For security, verify your domains:
1. Go to **Settings > Domains**
2. Add your website domains
3. Verify ownership
4. Widget will only work on verified domains

---

## 🐛 Troubleshooting

### Widget Not Appearing

**Problem**: Chat icon doesn't show on website

**Solutions**:
1. ✅ Check script is loaded (inspect page source)
2. ✅ Verify API token is correct
3. ✅ Check browser console for errors
4. ✅ Ensure domain is verified (if required)
5. ✅ Try different browser
6. ✅ Disable ad blockers temporarily

### Widget Not Responding

**Problem**: Clicking widget doesn't open chat

**Solutions**:
1. ✅ Check JavaScript errors in console
2. ✅ Verify script loaded correctly
3. ✅ Check network requests (F12 > Network tab)
4. ✅ Ensure API token is valid
5. ✅ Check if copilot is active

### Copilot Not Responding

**Problem**: Messages sent but no response

**Solutions**:
1. ✅ Check API token is correct
2. ✅ Verify copilot is active in dashboard
3. ✅ Check network connectivity
4. ✅ View backend logs (if you have access)
5. ✅ Test in Playground first

### Poor Quality Responses

**Problem**: Copilot gives incorrect or irrelevant answers

**Solutions**:
1. ✅ Improve knowledge base (add more FAQs/files)
2. ✅ Update business details
3. ✅ Refine custom prompt
4. ✅ Review and update existing FAQs
5. ✅ Test in Playground to identify gaps

### Integration Errors

**Problem**: Facebook/Instagram integration not working

**Solutions**:
1. ✅ Verify page access permissions
2. ✅ Re-authenticate connection
3. ✅ Check Facebook page settings
4. ✅ Ensure webhook is properly configured
5. ✅ Contact support if issue persists

### Performance Issues

**Problem**: Slow responses or widget loading slowly

**Solutions**:
1. ✅ Check internet connection
2. ✅ Optimize knowledge base (remove unused content)
3. ✅ Reduce file sizes
4. ✅ Check backend server status
5. ✅ Consider upgrading plan for better performance

### API Errors

**Problem**: Getting 401/403/500 errors

**Solutions**:
- **401 Unauthorized**: Check API token is correct
- **403 Forbidden**: Verify domain is authorized
- **500 Internal Server Error**: Check backend status, contact support
- **Rate Limit**: Reduce request frequency

---

## 📚 Best Practices

### Knowledge Base

- ✅ **Keep it updated**: Regularly update FAQs and business details
- ✅ **Be comprehensive**: Cover all common customer questions
- ✅ **Be specific**: Clear, detailed answers work better
- ✅ **Organize well**: Use consistent formatting
- ✅ **Test regularly**: Use Playground to verify responses

### Copilot Configuration

- ✅ **Clear identity**: Define who the copilot is
- ✅ **Consistent tone**: Match your brand voice
- ✅ **Realistic expectations**: Set boundaries clearly
- ✅ **Regular reviews**: Update prompt based on performance

### Integration

- ✅ **Test thoroughly**: Test on multiple devices/browsers
- ✅ **Monitor performance**: Check analytics regularly
- ✅ **Handle errors gracefully**: Provide fallback options
- ✅ **Keep it simple**: Don't over-customize initially

### Maintenance

- ✅ **Regular updates**: Keep knowledge base current
- ✅ **Monitor conversations**: Review inbox regularly
- ✅ **Gather feedback**: Ask customers for input
- ✅ **Iterate**: Continuously improve based on data

---

## 🆘 Getting Help

### Support Resources

- **Documentation**: This guide and other docs
- **Dashboard Help**: Tooltips and inline help
- **Email Support**: support@ecomcopilot.net
- **Community Forum**: (if available)

### Common Questions

**Q: How many copilots can I create?**
A: Depends on your plan. Check your usage in the dashboard.

**Q: Can I use the same copilot on multiple websites?**
A: Yes, use the same API token and copilot ID.

**Q: How long does it take to process uploaded files?**
A: Usually a few minutes, depends on file size.

**Q: Can I edit FAQs after adding them?**
A: Yes, you can edit or delete FAQs anytime.

**Q: Is there a limit to knowledge base size?**
A: Depends on your plan. Check plan limits in dashboard.

---

## 🎉 Next Steps

Now that you've built your copilot:

1. ✅ **Test thoroughly** in Playground
2. ✅ **Integrate** on your website
3. ✅ **Monitor** analytics and conversations
4. ✅ **Iterate** based on customer interactions
5. ✅ **Expand** to more channels (Facebook, Instagram)
6. ✅ **Optimize** knowledge base continuously

---

**Congratulations!** You've built your AI-powered customer support copilot! 🚀

---

*Last updated: 30/11/2025*

