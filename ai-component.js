/**
 * AI Component for CraftGallery
 * This component can be included in any page to provide AI assistance
 */

class CraftGalleryAI {
    constructor() {
        this.isInitialized = false;
        this.isMinimized = false;
        this.GEMINI_API_KEY = 'AIzaSyBGM2Ku7mRFYn0LAQuGIMA4UVyeWe-MyVI';
        this.GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';
        
        this.init();
    }

    init() {
        if (this.isInitialized) return;
        
        this.createAIHTML();
        this.addStyles();
        this.bindEvents();
        this.isInitialized = true;
    }

    createAIHTML() {
        // Create AI chatbox HTML
        const aiHTML = `
            <div class="craftgallery-ai-container" id="craftgallery-ai-container">
                <div class="craftgallery-ai-header">
                    <div class="craftgallery-ai-header-left">
                        <div class="craftgallery-ai-logo">
                            <i class="fas fa-robot"></i>
                        </div>
                        <div class="craftgallery-ai-title">CraftGallery AI</div>
                    </div>
                    <button class="craftgallery-ai-close-btn" id="craftgallery-ai-close-btn">
                        <i class="fas fa-times"></i>
                    </button>
                </div>

                <div class="craftgallery-ai-messages" id="craftgallery-ai-messages">
                    <div class="craftgallery-ai-welcome-message">
                        <h4>👋 Welcome to CraftGallery!</h4>
                        <p>I'm your AI assistant here to help you explore our website and learn about Malaysian crafts. How can I assist you today?</p>
                    </div>
                </div>

                <div class="craftgallery-ai-input-area">
                    <div class="craftgallery-ai-input-icons">
                        <i class="fas fa-bolt" title="Quick Actions"></i>
                        <i class="fas fa-microphone" title="Voice Input"></i>
                        <i class="fas fa-paperclip" title="Attach File"></i>
                        <i class="far fa-smile" title="Emoji"></i>
                    </div>
                    <form class="craftgallery-ai-input-form" id="craftgallery-ai-form">
                        <input type="text" class="craftgallery-ai-input" id="craftgallery-ai-input" placeholder="Ask me anything about CraftGallery..." autocomplete="off">
                        <button type="submit" class="craftgallery-ai-send-btn" id="craftgallery-ai-send-btn">
                            <i class="fas fa-paper-plane"></i>
                        </button>
                    </form>
                </div>
            </div>

            <button class="craftgallery-ai-toggle" id="craftgallery-ai-toggle" title="Chat with AI Assistant">
                <i class="fas fa-comments"></i>
            </button>
        `;

        // Add AI chatbox to body
        document.body.insertAdjacentHTML('beforeend', aiHTML);
    }

    addStyles() {
        const styles = `
            <style>
                .craftgallery-ai-container {
                    position: fixed;
                    bottom: 30px;
                    right: 30px;
                    width: 400px;
                    height: 600px;
                    background: #ffffff;
                    border-radius: 16px;
                    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.12);
                    border: 1px solid #e1e5e9;
                    z-index: 1000;
                    display: flex;
                    flex-direction: column;
                    overflow: hidden;
                    transition: all 0.3s ease;
                    font-family: 'Poppins', sans-serif;
                }

                .craftgallery-ai-container.minimized {
                    transform: scale(0);
                    opacity: 0;
                    pointer-events: none;
                }

                .craftgallery-ai-header {
                    background: #4CAF50;
                    color: white;
                    padding: 16px 20px;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    border-radius: 16px 16px 0 0;
                }

                .craftgallery-ai-header-left {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                }

                .craftgallery-ai-logo {
                    width: 36px;
                    height: 36px;
                    background: rgba(255, 255, 255, 0.2);
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 18px;
                }

                .craftgallery-ai-title {
                    font-size: 16px;
                    font-weight: 600;
                    color: white;
                }

                .craftgallery-ai-close-btn {
                    background: none;
                    border: none;
                    color: white;
                    font-size: 18px;
                    cursor: pointer;
                    padding: 8px;
                    border-radius: 50%;
                    width: 36px;
                    height: 36px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    transition: background-color 0.2s ease;
                }

                .craftgallery-ai-close-btn:hover {
                    background: rgba(255, 255, 255, 0.1);
                }

                .craftgallery-ai-toggle {
                    position: fixed;
                    bottom: 30px;
                    right: 30px;
                    width: 70px;
                    height: 70px;
                    background: linear-gradient(135deg, #4CAF50, #66BB6A);
                    border: none;
                    border-radius: 50%;
                    color: white;
                    font-size: 28px;
                    cursor: pointer;
                    box-shadow: 0 15px 40px rgba(76, 175, 80, 0.5);
                    z-index: 1001;
                    transition: all 0.3s ease;
                }

                .craftgallery-ai-toggle:hover {
                    transform: scale(1.1);
                    box-shadow: 0 15px 40px rgba(76, 175, 80, 0.6);
                }

                .craftgallery-ai-toggle.minimized {
                    transform: scale(1);
                }

                .craftgallery-ai-messages {
                    flex: 1;
                    padding: 20px;
                    overflow-y: auto;
                    display: flex;
                    flex-direction: column;
                    gap: 16px;
                    background: #f8f9fa;
                }

                .craftgallery-ai-message {
                    max-width: 85%;
                    padding: 12px 16px;
                    border-radius: 18px;
                    font-size: 14px;
                    line-height: 1.4;
                    word-wrap: break-word;
                    position: relative;
                    display: flex;
                    align-items: flex-start;
                    gap: 8px;
                }

                .craftgallery-ai-message.user {
                    background: #4CAF50;
                    color: white;
                    align-self: flex-end;
                    border-bottom-right-radius: 6px;
                }

                .craftgallery-ai-message.assistant {
                    background: #ffffff;
                    color: #333;
                    align-self: flex-start;
                    border-bottom-left-radius: 6px;
                    border: 1px solid #e1e5e9;
                }

                .craftgallery-ai-message-avatar {
                    width: 28px;
                    height: 28px;
                    border-radius: 50%;
                    background: #4CAF50;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 14px;
                    color: white;
                    flex-shrink: 0;
                }

                .craftgallery-ai-message.user .craftgallery-ai-message-avatar {
                    display: none;
                }

                .craftgallery-ai-message.typing {
                    background: #ffffff;
                    color: #666;
                    align-self: flex-start;
                    border-bottom-left-radius: 6px;
                    border: 1px solid #e1e5e9;
                }

                .craftgallery-ai-typing-dots {
                    display: flex;
                    gap: 3px;
                }

                .craftgallery-ai-typing-dots span {
                    width: 6px;
                    height: 6px;
                    background: #999;
                    border-radius: 50%;
                    animation: craftgallery-ai-typing 1.4s infinite ease-in-out;
                }

                .craftgallery-ai-typing-dots span:nth-child(1) { animation-delay: -0.32s; }
                .craftgallery-ai-typing-dots span:nth-child(2) { animation-delay: -0.16s; }

                @keyframes craftgallery-ai-typing {
                    0%, 80%, 100% { transform: scale(0.8); opacity: 0.5; }
                    40% { transform: scale(1); opacity: 1; }
                }

                .craftgallery-ai-input-area {
                    padding: 16px 20px;
                    background: #ffffff;
                    border-top: 1px solid #e1e5e9;
                    border-radius: 0 0 16px 16px;
                }

                .craftgallery-ai-input-icons {
                    display: flex;
                    gap: 16px;
                    margin-bottom: 12px;
                    padding: 0 4px;
                }

                .craftgallery-ai-input-icons i {
                    color: #6c757d;
                    font-size: 18px;
                    cursor: pointer;
                    padding: 6px;
                    border-radius: 6px;
                    transition: all 0.2s ease;
                }

                .craftgallery-ai-input-icons i:hover {
                    color: #4CAF50;
                    background: #f8f9fa;
                }

                .craftgallery-ai-input-form {
                    display: flex;
                    gap: 12px;
                    align-items: center;
                }

                .craftgallery-ai-input {
                    flex: 1;
                    padding: 12px 16px;
                    border: 1px solid #e1e5e9;
                    border-radius: 24px;
                    font-size: 14px;
                    outline: none;
                    transition: all 0.2s ease;
                    background: #ffffff;
                    font-family: 'Poppins', sans-serif;
                    color: #333;
                }

                .craftgallery-ai-input:focus {
                    border-color: #4CAF50;
                    box-shadow: 0 0 0 3px rgba(76, 175, 80, 0.1);
                }

                .craftgallery-ai-input::placeholder {
                    color: #999;
                }

                .craftgallery-ai-send-btn {
                    width: 44px;
                    height: 44px;
                    background: #4CAF50;
                    border: none;
                    border-radius: 50%;
                    color: white;
                    cursor: pointer;
                    transition: all 0.2s ease;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 16px;
                }

                .craftgallery-ai-send-btn:hover {
                    transform: scale(1.05);
                    background: #45a049;
                }

                .craftgallery-ai-send-btn:disabled {
                    opacity: 0.6;
                    cursor: not-allowed;
                    transform: none;
                }

                .craftgallery-ai-welcome-message {
                    text-align: center;
                    padding: 24px;
                    color: #6c757d;
                    background: #ffffff;
                    border-radius: 12px;
                    border: 1px solid #e1e5e9;
                    margin: 10px 0;
                    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
                }

                .craftgallery-ai-welcome-message h4 {
                    color: #4CAF50;
                    margin-bottom: 8px;
                    font-size: 16px;
                    font-weight: 600;
                }

                .craftgallery-ai-welcome-message p {
                    margin: 0;
                    line-height: 1.5;
                    font-size: 14px;
                    color: #6c757d;
                }

                @media (max-width: 768px) {
                    .craftgallery-ai-container {
                        width: calc(100vw - 40px);
                        height: calc(100vh - 120px);
                        bottom: 20px;
                        right: 20px;
                        left: 20px;
                        border-radius: 16px;
                    }
                    
                    .craftgallery-ai-toggle {
                        width: 60px;
                        height: 60px;
                        font-size: 24px;
                        bottom: 20px;
                    }
                    
                    .craftgallery-ai-messages {
                        min-height: 200px;
                        max-height: 300px;
                    }
                    
                    .craftgallery-ai-welcome-message {
                        padding: 15px;
                        margin: 8px 0;
                    }
                }

                /* Scrollbar Styling */
                .craftgallery-ai-messages::-webkit-scrollbar {
                    width: 6px;
                }

                .craftgallery-ai-messages::-webkit-scrollbar-track {
                    background: #f1f1f1;
                    border-radius: 3px;
                }

                .craftgallery-ai-messages::-webkit-scrollbar-thumb {
                    background: #c1c1c1;
                    border-radius: 3px;
                }

                .craftgallery-ai-messages::-webkit-scrollbar-thumb:hover {
                    background: #a8a8a8;
                }
            </style>
        `;

        document.head.insertAdjacentHTML('beforeend', styles);
    }

    bindEvents() {
        const aiToggle = document.getElementById('craftgallery-ai-toggle');
        const aiContainer = document.getElementById('craftgallery-ai-container');
        const aiForm = document.getElementById('craftgallery-ai-form');
        const aiInput = document.getElementById('craftgallery-ai-input');
        const aiSendBtn = document.getElementById('craftgallery-ai-send-btn');
        const aiCloseBtn = document.getElementById('craftgallery-ai-close-btn');
        
        // Toggle AI chatbox
        aiToggle.addEventListener('click', () => {
            this.isMinimized = !this.isMinimized;
            if (this.isMinimized) {
                aiContainer.classList.add('minimized');
                aiToggle.classList.add('minimized');
                aiToggle.innerHTML = '<i class="fas fa-comments"></i>';
            } else {
                aiContainer.classList.remove('minimized');
                aiToggle.classList.remove('minimized');
                aiToggle.innerHTML = '<i class="fas fa-times"></i>';
                setTimeout(() => aiInput.focus(), 300);
            }
        });

        // Handle form submission
        aiForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const message = aiInput.value.trim();
            if (!message) return;

            this.sendMessage(message, true);
            aiInput.value = '';

            // Disable input and show typing
            aiInput.disabled = true;
            aiSendBtn.disabled = true;
            const typingDiv = this.showTyping();

            try {
                const aiResponse = await this.generateAIResponse(message);
                this.removeTyping(typingDiv);
                this.sendMessage(aiResponse, false);
            } catch (error) {
                console.error('Error:', error);
                this.removeTyping(typingDiv);
                this.sendMessage("I'm sorry, I encountered an error. Please try again or explore our website directly!", false);
            } finally {
                aiInput.disabled = false;
                aiSendBtn.disabled = false;
                aiInput.focus();
            }
        });

        // Enter key to send message
        aiInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                aiForm.dispatchEvent(new Event('submit'));
            }
        });

        // Close button
        aiCloseBtn.addEventListener('click', () => {
            this.isMinimized = true;
            aiContainer.classList.add('minimized');
            aiToggle.classList.add('minimized');
            aiToggle.innerHTML = '<i class="fas fa-comments"></i>';
        });
    }

    sendMessage(message, isUser = true) {
        const aiMessages = document.getElementById('craftgallery-ai-messages');
        const messageDiv = document.createElement('div');
        messageDiv.className = `craftgallery-ai-message ${isUser ? 'user' : 'assistant'}`;
        
        if (!isUser) {
            const avatar = document.createElement('div');
            avatar.className = 'craftgallery-ai-message-avatar';
            avatar.innerHTML = '<i class="fas fa-robot"></i>';
            messageDiv.appendChild(avatar);
        }
        
        const messageText = document.createElement('div');
        messageText.textContent = message;
        messageDiv.appendChild(messageText);
        
        aiMessages.appendChild(messageDiv);
        aiMessages.scrollTop = aiMessages.scrollHeight;
    }

    showTyping() {
        const aiMessages = document.getElementById('craftgallery-ai-messages');
        const typingDiv = document.createElement('div');
        typingDiv.className = 'craftgallery-ai-message typing';
        
        const avatar = document.createElement('div');
        avatar.className = 'craftgallery-ai-message-avatar';
        avatar.innerHTML = '<i class="fas fa-robot"></i>';
        typingDiv.appendChild(avatar);
        
        const typingContent = document.createElement('div');
        typingContent.innerHTML = `
            <span>AI is typing</span>
            <div class="craftgallery-ai-typing-dots">
                <span></span>
                <span></span>
                <span></span>
            </div>
        `;
        typingDiv.appendChild(typingContent);
        
        aiMessages.appendChild(typingDiv);
        aiMessages.scrollTop = aiMessages.scrollHeight;
        return typingDiv;
    }

    removeTyping(typingDiv) {
        if (typingDiv) {
            typingDiv.remove();
        }
    }

    async generateAIResponse(userMessage) {
        try {
            const prompt = `You are a helpful AI assistant for CraftGallery, a website showcasing Malaysian handmade crafts and artisans. 

Website Information:
- CraftGallery is a platform that showcases traditional Malaysian handicrafts
- Features include: Gallery of crafts, Artisan profiles, Tutorials, Events, Reviews, Contact information
- The website promotes Malaysian cultural heritage and craftsmanship

User Question: ${userMessage}

Please provide a helpful, informative response that:
1. Answers the user's question about CraftGallery or Malaysian crafts
2. Is friendly and engaging
3. Keeps responses concise but informative
4. If asked about general topics, provide helpful information
5. Always mention how they can explore more on the website

Response:`;

            const response = await fetch(`${this.GEMINI_API_URL}?key=${this.GEMINI_API_KEY}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    contents: [{
                        parts: [{
                            text: prompt
                        }]
                    }]
                })
            });

            const data = await response.json();
            
            if (data.candidates && data.candidates[0] && data.candidates[0].content) {
                return data.candidates[0].content.parts[0].text;
            } else {
                return "I apologize, but I'm having trouble generating a response right now. Please try asking your question again or explore our website directly to learn more about CraftGallery and Malaysian crafts!";
            }
        } catch (error) {
            console.error('Error calling Gemini API:', error);
            return "I'm sorry, I'm experiencing some technical difficulties. Please try again later or explore our website directly to learn more about CraftGallery and Malaysian crafts!";
        }
    }
}

// Auto-initialize when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    // Check if we're not on the dedicated AI chatbox page
    if (!window.location.pathname.includes('ai-chatbox.html')) {
        new CraftGalleryAI();
    }
});

// Export for manual initialization if needed
window.CraftGalleryAI = CraftGalleryAI;
