import React from 'react';
import { motion } from 'framer-motion';
import { BarChart3, TrendingUp, Shield, Zap, Users, Package } from 'lucide-react';

const Dashboard = ({ user }) => {
  const stats = [
    {
      label: 'AI Recommendations',
      value: '2,847',
      change: '+12%',
      icon: Zap,
      color: 'from-purple-500 to-pink-500'
    },
    {
      label: 'Verified Assets',
      value: '156',
      change: '+23%',
      icon: Shield,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      label: 'Revenue Generated',
      value: '$12,847',
      change: '+18%',
      icon: TrendingUp,
      color: 'from-green-500 to-emerald-500'
    },
    {
      label: 'Active Users',
      value: '892',
      change: '+8%',
      icon: Users,
      color: 'from-orange-500 to-red-500'
    }
  ];

  const recentActivity = [
    { type: 'recommendation', title: 'AI recommended premium brushes to user @artist_jane', time: '2 minutes ago' },
    { type: 'verification', title: 'Digital artwork "Cosmic Dreams" verified on Base', time: '5 minutes ago' },
    { type: 'sale', title: 'NFT collection sold for 0.5 ETH', time: '12 minutes ago' },
    { type: 'user', title: 'New creator joined: @digital_sculptor', time: '18 minutes ago' },
  ];

  if (!user) {
    return (
      <div className="text-center py-12">
        <motion.div
          className="glass-dark rounded-2xl p-8 mx-auto max-w-md"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Package className="w-16 h-16 mx-auto mb-4 text-purple-400" />
          <h2 className="text-2xl font-bold mb-2">Welcome to NicheBot</h2>
          <p className="text-dark-muted mb-6">
            Connect your wallet to access your personalized AI commerce dashboard
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <motion.div
        className="glass-dark rounded-2xl p-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold mb-2">
          Welcome back, <span className="gradient-text">Creator</span>
        </h1>
        <p className="text-dark-muted">
          Your AI-powered commerce assistant is ready to help you grow your niche business
        </p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              className="glass-dark rounded-xl p-6 hover:scale-105 transition-transform duration-200"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${stat.color} flex items-center justify-center`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <span className="text-green-400 text-sm font-medium">{stat.change}</span>
              </div>
              <h3 className="text-2xl font-bold mb-1">{stat.value}</h3>
              <p className="text-dark-muted text-sm">{stat.label}</p>
            </motion.div>
          );
        })}
      </div>

      {/* Recent Activity */}
      <motion.div
        className="glass-dark rounded-2xl p-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <BarChart3 className="w-5 h-5" />
          Recent Activity
        </h2>
        <div className="space-y-4">
          {recentActivity.map((activity, index) => (
            <motion.div
              key={index}
              className="flex items-start gap-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors duration-200"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <div className={`w-2 h-2 rounded-full mt-2 ${
                activity.type === 'recommendation' ? 'bg-purple-400' :
                activity.type === 'verification' ? 'bg-blue-400' :
                activity.type === 'sale' ? 'bg-green-400' : 'bg-orange-400'
              }`} />
              <div className="flex-1">
                <p className="text-sm">{activity.title}</p>
                <p className="text-xs text-dark-muted">{activity.time}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default Dashboard;