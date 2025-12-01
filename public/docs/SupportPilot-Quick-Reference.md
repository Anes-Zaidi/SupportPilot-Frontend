# SupportPilot - Quick Reference Guide

A quick reference for building and managing customer support copilots with SupportPilot.

---

## 🚀 Quick Start Checklist

- [ ] Create account and workspace
- [ ] Create first copilot
- [ ] Add FAQs to knowledge base
- [ ] Upload business files (optional)
- [ ] Configure business details
- [ ] Get API token
- [ ] Integrate widget on website
- [ ] Test in Playground
- [ ] Go live and monitor

---

## 📝 Creating a Copilot

### Required Information
- **Copilot Name**: Internal identifier
- **Language Preference**: `auto` or specific language
- **Use Emojis**: Toggle on/off

### Quick Steps
1. Dashboard → Copilots → Create Copilot
2. Fill in name and preferences
3. Click Create
4. Configure knowledge base

---

## 🔧 Configuration Options

### Basic Settings
- **Copilot Name**: Display name
- **Language**: Auto-detect or fixed
- **Emojis**: Enable/disable

### Custom Prompt (Advanced)
- Max 2000 characters
- Define identity, tone, capabilities
- Test in Playground

---

## 📚 Knowledge Base Quick Setup

### 1. FAQs
- Go to Knowledge Base → FAQs
- Click "Add FAQ"
- Enter question and answer
- Save

### 2. Files
- Go to Knowledge Base → Files
- Upload PDFs, docs, text files
- Wait for processing
- Files become searchable automatically

### 3. Business Details
- Go to Knowledge Base → Business Details
- Add contact info, policies, hours
- Format clearly with headings
- Save

---

## 🔑 API Token

### Getting Token
1. Settings → API Keys
2. View or generate token
3. Copy immediately (shown once)
4. Store securely

### Format
```
ecom_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

### Usage
```javascript
apiToken: 'ecom_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx'
```

---

## 🌐 Widget Integration

### Basic Code
```html
<script>
  window.ecomCopilotConfig = {
    apiToken: 'YOUR_API_TOKEN',
    copilotId: 'YOUR_COPILOT_ID',
    primaryColor: '#3b82f6',
  };
</script>
<script src="https://ecom-copilot-chat-web-widget.vercel.app/ecomcopilot/dist/ecomcopilot.min.js" async></script>
```

### Required Options
- `apiToken`: Your API token
- `copilotId`: Your copilot ID

### Common Optional Options
- `primaryColor`: Brand color (hex)
- `welcomeText`: Initial greeting
- `position`: `'left'` or `'right'`
- `suggestedQuestions`: Array of questions

---

## 🧪 Testing

### Playground
- Navigate to: `/dashboard/[business_id]/copilots/[id]/playground`
- Send test messages
- Check responses
- Review knowledge base usage

### What to Test
- Common questions
- Edge cases
- Different phrasings
- Unknown questions
- Multi-turn conversations

---

## 📊 Monitoring

### Key Metrics
- Total conversations
- Messages sent/received
- Response time
- Popular questions
- Knowledge base usage

### Access Points
- **Analytics**: `/dashboard/[business_id]/copilots/[id]/analytics`
- **Inbox**: `/dashboard/[business_id]/copilots/[id]/inbox`

---

## 🐛 Common Issues

### Widget Not Appearing
1. Check script loaded
2. Verify API token
3. Check console errors
4. Verify domain (if required)

### No Responses
1. Check API token
2. Verify copilot is active
3. Test in Playground
4. Check network connectivity

### Poor Answers
1. Improve knowledge base
2. Update business details
3. Refine custom prompt
4. Add more FAQs

---

## 🔗 Quick Links

### Dashboard URLs (Replace IDs)
- Copilots: `/dashboard/[business_id]/copilots`
- Create Copilot: `/dashboard/[business_id]/copilots` (click Create)
- Agent Settings: `/dashboard/[business_id]/copilots/[id]/agent-settings`
- Knowledge Base: `/dashboard/[business_id]/copilots/[id]/knowledge-base`
- FAQs: `/dashboard/[business_id]/copilots/[id]/knowledge-base/faq`
- Files: `/dashboard/[business_id]/copilots/[id]/knowledge-base/files`
- Business Details: `/dashboard/[business_id]/copilots/[id]/knowledge-base/business-details`
- Playground: `/dashboard/[business_id]/copilots/[id]/playground`
- Integrations: `/dashboard/[business_id]/copilots/[id]/integrations`
- Analytics: `/dashboard/[business_id]/copilots/[id]/analytics`
- Inbox: `/dashboard/[business_id]/copilots/[id]/inbox`
- API Keys: `/dashboard/[business_id]/settings/api-keys`

---

## 💡 Tips

### Knowledge Base
- Start with 10-20 common FAQs
- Upload product/service docs
- Keep business details current
- Regular updates improve responses

### Configuration
- Use auto language detection (recommended)
- Enable emojis for friendly tone
- Keep custom prompt focused
- Test changes in Playground

### Integration
- Test on multiple devices
- Use environment variables for tokens
- Monitor analytics regularly
- Start simple, add features gradually

---

## 📞 Support

- **Email**: support@ecomcopilot.net
- **Documentation**: Full guide available
- **Dashboard**: Inline help and tooltips

---

**Quick Reference Version 1.0**
*Last updated: 2024*

