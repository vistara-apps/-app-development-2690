import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAccount } from 'wagmi';
import { motion } from 'framer-motion';
import { Bot, BarChart3, Package, Shield, Home } from 'lucide-react';

const Header = ({ activeTab, setActiveTab, user, setUser }) => {
  const { address, isConnected } = useAccount();

  React.useEffect(() => {
    if (isConnected && address) {
      setUser({
        walletAddress: address,
        userId: address,
        preferences: {},
        purchaseHistory: [],
        registeredAssets: []
      });
    } else {
      setUser(null);
    }
  }, [isConnected, address, setUser]);

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'chat', label: 'AI Assistant', icon: Bot },
    { id: 'products', label: 'Products', icon: Package },
    { id: 'ip-verification', label: 'IP Verify', icon: Shield },
  ];

  return (
    <header className="glass-dark border-b border-white/10 sticky top-0 z-50">
      <div className="container mx-auto max-w-4xl px-4 py-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Logo */}
          <motion.div 
            className="flex items-center gap-2"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center shadow-glow">
              <Bot className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold gradient-text">NicheBot</h1>
              <p className="text-xs text-dark-muted">AI Commerce Assistant</p>
            </div>
          </motion.div>

          {/* Navigation Tabs */}
          <nav className="flex flex-wrap gap-2 sm:gap-1 bg-black/20 rounded-xl p-1">
            {tabs.map((tab, index) => {
              const Icon = tab.icon;
              return (
                <motion.button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-2 ${
                    activeTab === tab.id
                      ? 'text-white bg-gradient-to-r from-purple-500 to-blue-500 shadow-glow'
                      : 'text-dark-muted hover:text-white hover:bg-white/10'
                  }`}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden sm:inline">{tab.label}</span>
                </motion.button>
              );
            })}
          </nav>

          {/* Connect Wallet */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <ConnectButton />
          </motion.div>
        </div>
      </div>
    </header>
  );
};

export default Header;