import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Bot, User, Sparkles, ShoppingCart } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

const ChatInterface = ({ user }) => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'assistant',
      content: 'Hello! I\'m your AI commerce assistant. I can help you discover products, get personalized recommendations, or verify your digital assets. What would you like to explore today?',
      timestamp: new Date(),
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const { createSession } = usePaymentContext();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const generateAIResponse = async (userMessage) => {
    // Simulate AI processing
    setIsTyping(true);
    
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    let response = '';
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('product') || lowerMessage.includes('recommend') || lowerMessage.includes('buy')) {
      response = `Based on your preferences and browsing history, I recommend checking out our premium digital art tools collection. Here are some personalized suggestions:

🎨 **Professional Digital Brushes Pack** - $29.99
✨ **AI-Enhanced Color Palette Generator** - $19.99
🖼️ **Premium Canvas Templates** - $14.99

Would you like me to show you more details about any of these products?`;
    } else if (lowerMessage.includes('verify') || lowerMessage.includes('ip') || lowerMessage.includes('asset')) {
      response = `I can help you verify your digital assets on the Base blockchain! Here's what I can do:

🔐 **IP Verification**: Register your digital creations with cryptographic proof
📜 **Ownership Certificates**: Generate tamper-proof ownership records
🌐 **Blockchain Registry**: Store metadata permanently on Base network

Would you like to start the verification process for one of your assets?`;
    } else if (lowerMessage.includes('price') || lowerMessage.includes('cost') || lowerMessage.includes('subscription')) {
      response = `Here are our flexible pricing options:

💫 **Free Plan**: Basic AI recommendations (limited)
🎯 **Creator Plan**: $15/month - Full AI features + IP verification
🚀 **Brand Plan**: $49/month - Advanced analytics + team features

We also support micro-transactions for specific services. Would you like to upgrade your plan?`;
    } else {
      response = `I understand you're interested in "${userMessage}". I'm here to help with:

• **Product Discovery**: Find items perfect for your niche
• **Smart Recommendations**: AI-powered suggestions based on your preferences  
• **IP Protection**: Verify and secure your digital assets
• **Market Insights**: Understand trends in your industry

What specific area would you like to explore?`;
    }
    
    setIsTyping(false);
    
    const newMessage = {
      id: Date.now(),
      type: 'assistant',
      content: response,
      timestamp: new Date(),
    };
    
    setMessages(prev => [...prev, newMessage]);
  };

  const handleSend = async () => {
    if (!input.trim()) return;
    
    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: input,
      timestamp: new Date(),
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    
    // Generate AI response
    await generateAIResponse(input);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handlePremiumAction = async () => {
    try {
      await createSession();
      // After successful payment, unlock premium features
      const premiumMessage = {
        id: Date.now(),
        type: 'assistant',
        content: '🎉 Thank you for your payment! You now have access to premium AI insights and advanced product recommendations. How can I assist you with your enhanced features?',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, premiumMessage]);
    } catch (error) {
      console.error('Payment failed:', error);
    }
  };

  if (!user) {
    return (
      <div className="text-center py-12">
        <motion.div
          className="glass-dark rounded-2xl p-8 mx-auto max-w-md"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Bot className="w-16 h-16 mx-auto mb-4 text-blue-400" />
          <h2 className="text-2xl font-bold mb-2">AI Assistant Ready</h2>
          <p className="text-dark-muted mb-6">
            Connect your wallet to start chatting with your personalized AI commerce assistant
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-[calc(100vh-200px)] max-h-[600px]">
      {/* Chat Header */}
      <motion.div
        className="glass-dark rounded-t-2xl p-4 border-b border-white/10"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="font-semibold">AI Commerce Assistant</h3>
            <p className="text-sm text-dark-muted">Online • Ready to help</p>
          </div>
          <div className="ml-auto">
            <motion.button
              onClick={handlePremiumAction}
              className="px-3 py-1 text-xs bg-gradient-to-r from-purple-500 to-pink-500 rounded-full hover:scale-105 transition-transform duration-200"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Sparkles className="w-3 h-3 inline mr-1" />
              Premium
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 glass-dark">
        <AnimatePresence>
          {messages.map((message) => (
            <motion.div
              key={message.id}
              className={`flex gap-3 ${message.type === 'user' ? 'flex-row-reverse' : ''}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                message.type === 'user' 
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500' 
                  : 'bg-gradient-to-r from-blue-500 to-cyan-500'
              }`}>
                {message.type === 'user' ? (
                  <User className="w-4 h-4 text-white" />
                ) : (
                  <Bot className="w-4 h-4 text-white" />
                )}
              </div>
              
              <div className={`max-w-[80%] ${message.type === 'user' ? 'text-right' : ''}`}>
                <div className={`chat-bubble rounded-2xl p-4 ${
                  message.type === 'user'
                    ? 'chat-bubble-user bg-gradient-to-r from-purple-500/90 to-pink-500/90 text-white'
                    : 'chat-bubble-assistant bg-gradient-to-r from-blue-500/90 to-cyan-500/90 text-white'
                }`}>
                  <p className="text-sm leading-relaxed whitespace-pre-line">{message.content}</p>
                </div>
                <p className="text-xs text-dark-muted mt-1">
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {isTyping && (
          <motion.div
            className="flex gap-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center">
              <Bot className="w-4 h-4 text-white" />
            </div>
            <div className="bg-gradient-to-r from-blue-500/90 to-cyan-500/90 rounded-2xl p-4">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </motion.div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <motion.div
        className="glass-dark rounded-b-2xl p-4 border-t border-white/10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <div className="flex gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask about products, get recommendations, or verify assets..."
            className="flex-1 bg-black/20 border border-white/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-400 transition-colors duration-200"
          />
          <motion.button
            onClick={handleSend}
            disabled={!input.trim()}
            className="w-12 h-12 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 transition-transform duration-200"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Send className="w-5 h-5 text-white" />
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};

export default ChatInterface;