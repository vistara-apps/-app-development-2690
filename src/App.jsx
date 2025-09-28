import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from './components/Header';
import ChatInterface from './components/ChatInterface';
import ProductRecommendations from './components/ProductRecommendations';
import IPVerification from './components/IPVerification';
import Dashboard from './components/Dashboard';
import FloatingElements from './components/FloatingElements';

function App() {
  const [activeTab, setActiveTab] = useState('chat');
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Initialize dark theme
    document.documentElement.classList.add('dark');
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-bg via-slate-900 to-purple-900 text-dark-text relative overflow-hidden">
      {/* Animated background elements */}
      <FloatingElements />
      
      {/* Main container */}
      <div className="relative z-10 min-h-screen">
        <Header activeTab={activeTab} setActiveTab={setActiveTab} user={user} setUser={setUser} />
        
        <main className="container mx-auto max-w-4xl px-4 py-6">
          <AnimatePresence mode="wait">
            {activeTab === 'dashboard' && (
              <motion.div
                key="dashboard"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <Dashboard user={user} />
              </motion.div>
            )}
            
            {activeTab === 'chat' && (
              <motion.div
                key="chat"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <ChatInterface user={user} />
              </motion.div>
            )}
            
            {activeTab === 'products' && (
              <motion.div
                key="products"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <ProductRecommendations user={user} />
              </motion.div>
            )}
            
            {activeTab === 'ip-verification' && (
              <motion.div
                key="ip-verification"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <IPVerification user={user} />
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

export default App;