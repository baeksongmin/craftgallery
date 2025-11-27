# CraftGallery AI Chatbox

## Overview
The CraftGallery AI Chatbox is an intelligent assistant powered by Google's Gemini AI that helps users navigate the website, learn about Malaysian crafts, and get assistance with various queries.

## Features

### 🤖 AI-Powered Assistance
- **Website Navigation Help**: Guides users through different sections of CraftGallery
- **Craft Information**: Provides detailed information about Malaysian handicrafts
- **Artisan Stories**: Shares information about local craftsmen and their work
- **General Support**: Answers questions about crafting techniques, materials, and traditions

### 💬 Interactive Chat Interface
- **Floating Chat Button**: Always accessible from any page
- **Minimizable**: Can be collapsed to save screen space
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Typing Indicators**: Shows when AI is processing responses

### 🎯 Smart Suggestions
- Pre-built suggestion buttons for common questions:
  - "Tell me about CraftGallery"
  - "What crafts do you have?"
  - "How to navigate the website?"
  - "Tell me about Malaysian crafts"

### 🔧 Technical Features
- **Gemini API Integration**: Uses Google's latest AI model for intelligent responses
- **Real-time Communication**: Instant responses to user queries
- **Error Handling**: Graceful fallbacks when API calls fail
- **Cross-page Compatibility**: Works on all CraftGallery pages

## Implementation

### Files Created
1. **`ai-chatbox.html`** - Dedicated AI assistant page
2. **`ai-chatbox-component.js`** - Reusable chatbox component
3. **`README-AI-CHATBOX.md`** - This documentation

### Files Modified
1. **`jss.js`** - Added navigation links to AI chatbox
2. **`index.html`** - Included AI chatbox component script

## Usage

### For Users
1. **Access**: Click the chat button (💬) in the bottom-right corner of any page
2. **Ask Questions**: Type your question in the chat input
3. **Use Suggestions**: Click suggestion buttons for quick access to common topics
4. **Minimize**: Click the chat button again to minimize the chatbox

### For Developers
1. **Include Component**: Add `<script src="ai-chatbox-component.js"></script>` to any page
2. **Auto-initialization**: Component automatically initializes on all pages except `ai-chatbox.html`
3. **Manual Control**: Use `new CraftGalleryAIChatbox()` for custom initialization

## API Configuration

### Gemini API Setup
- **API Key**: Configured in `ai-chatbox-component.js`
- **Endpoint**: Uses Gemini 2.0 Flash model for optimal performance
- **Rate Limits**: Follows Google's API usage guidelines

### Prompt Engineering
The AI is trained with specific context about:
- CraftGallery website structure and features
- Malaysian handicraft traditions
- Artisan information and stories
- Website navigation guidance

## Customization

### Styling
- CSS classes prefixed with `ai-` to avoid conflicts
- Responsive design with mobile-first approach
- Consistent with CraftGallery's design language

### Functionality
- Easy to modify suggestion buttons
- Configurable API endpoints
- Extensible message handling

## Browser Support
- **Modern Browsers**: Chrome 88+, Firefox 85+, Safari 14+, Edge 88+
- **Mobile**: iOS Safari 14+, Chrome Mobile 88+
- **Features**: Requires ES6+ support for async/await

## Security Considerations
- **API Key**: Stored in client-side JavaScript (consider server-side proxy for production)
- **User Input**: Sanitized before sending to API
- **Error Handling**: No sensitive information exposed in error messages

## Performance
- **Lazy Loading**: Component only initializes when needed
- **Efficient DOM**: Minimal DOM manipulation
- **API Optimization**: Single API call per user message

## Troubleshooting

### Common Issues
1. **Chatbox Not Appearing**: Check if `ai-chatbox-component.js` is loaded
2. **API Errors**: Verify Gemini API key and internet connection
3. **Styling Conflicts**: Ensure no CSS conflicts with existing styles

### Debug Mode
- Check browser console for error messages
- Verify API responses in Network tab
- Test component initialization manually

## Future Enhancements
- **Multi-language Support**: Bahasa Malaysia and English
- **Voice Input**: Speech-to-text capabilities
- **Image Recognition**: Analyze craft photos
- **Conversation History**: Save chat sessions
- **Offline Mode**: Cached responses for common questions

## Support
For technical support or feature requests, contact the development team or refer to the main CraftGallery documentation.

---

**Note**: This AI chatbox is designed to enhance user experience on the CraftGallery website. It provides helpful information while maintaining the authentic, cultural focus of the platform.
