import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Star, Zap, Filter, Search, Heart } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

const ProductRecommendations = ({ user }) => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [favorites, setFavorites] = useState(new Set());
  const { createSession } = usePaymentContext();

  const categories = ['all', 'digital-art', 'nft-tools', 'ai-assets', 'templates'];

  useEffect(() => {
    // Mock product data with AI-powered recommendations
    const mockProducts = [
      {
        id: 1,
        name: 'Premium Digital Brush Pack',
        description: 'Professional-grade digital brushes for artists',
        price: 29.99,
        rating: 4.8,
        category: 'digital-art',
        image: '🎨',
        aiScore: 95,
        tags: ['brushes', 'digital art', 'premium']
      },
      {
        id: 2,
        name: 'NFT Collection Generator',
        description: 'AI-powered tool to generate unique NFT collections',
        price: 149.99,
        rating: 4.9,
        category: 'nft-tools',
        image: '🖼️',
        aiScore: 92,
        tags: ['nft', 'generator', 'ai']
      },
      {
        id: 3,
        name: 'Cyber Aesthetic Templates',
        description: 'Futuristic design templates for modern creators',
        price: 19.99,
        rating: 4.7,
        category: 'templates',
        image: '🚀',
        aiScore: 88,
        tags: ['templates', 'cyber', 'aesthetic']
      },
      {
        id: 4,
        name: 'AI Color Palette Generator',
        description: 'Smart color combinations powered by machine learning',
        price: 24.99,
        rating: 4.6,
        category: 'ai-assets',
        image: '🎭',
        aiScore: 90,
        tags: ['ai', 'colors', 'palette']
      },
      {
        id: 5,
        name: 'Blockchain Art Verification Kit',
        description: 'Complete toolkit for verifying digital art ownership',
        price: 79.99,
        rating: 4.9,
        category: 'nft-tools',
        image: '🔐',
        aiScore: 94,
        tags: ['blockchain', 'verification', 'security']
      },
      {
        id: 6,
        name: 'Minimalist Design Assets',
        description: 'Clean and modern design elements for creators',
        price: 15.99,
        rating: 4.5,
        category: 'templates',
        image: '✨',
        aiScore: 85,
        tags: ['minimalist', 'clean', 'modern']
      }
    ];

    setProducts(mockProducts);
    setFilteredProducts(mockProducts);
  }, []);

  useEffect(() => {
    let filtered = products;

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    // Sort by AI recommendation score
    filtered.sort((a, b) => b.aiScore - a.aiScore);

    setFilteredProducts(filtered);
  }, [products, selectedCategory, searchTerm]);

  const handlePurchase = async (product) => {
    try {
      await createSession();
      // After successful payment, add to user's purchases
      alert(`Successfully purchased ${product.name}!`);
    } catch (error) {
      console.error('Purchase failed:', error);
    }
  };

  const toggleFavorite = (productId) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(productId)) {
        newFavorites.delete(productId);
      } else {
        newFavorites.add(productId);
      }
      return newFavorites;
    });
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
          <ShoppingCart className="w-16 h-16 mx-auto mb-4 text-green-400" />
          <h2 className="text-2xl font-bold mb-2">Discover Products</h2>
          <p className="text-dark-muted mb-6">
            Connect your wallet to get personalized product recommendations
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        className="glass-dark rounded-2xl p-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold mb-2 flex items-center gap-2">
          <Zap className="w-8 h-8 text-yellow-400" />
          AI-Powered Recommendations
        </h1>
        <p className="text-dark-muted">
          Discover products tailored specifically for your niche and preferences
        </p>
      </motion.div>

      {/* Search and Filters */}
      <motion.div
        className="glass-dark rounded-2xl p-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-dark-muted" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-black/20 border border-white/20 rounded-xl focus:outline-none focus:border-blue-400 transition-colors duration-200"
            />
          </div>
          
          <div className="flex gap-2 flex-wrap">
            {categories.map((category) => (
              <motion.button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white'
                    : 'bg-black/20 text-dark-muted hover:text-white hover:bg-white/10'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {category.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
              </motion.button>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence>
          {filteredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              className="glass-dark rounded-2xl p-6 hover:scale-105 transition-transform duration-200 group"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              layout
            >
              {/* AI Score Badge */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="text-3xl">{product.image}</div>
                  <div className="px-2 py-1 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full text-xs font-bold text-white">
                    AI {product.aiScore}%
                  </div>
                </div>
                <motion.button
                  onClick={() => toggleFavorite(product.id)}
                  className={`p-2 rounded-full transition-colors duration-200 ${
                    favorites.has(product.id)
                      ? 'text-red-400 bg-red-400/20'
                      : 'text-dark-muted hover:text-red-400 hover:bg-red-400/20'
                  }`}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Heart className="w-5 h-5" fill={favorites.has(product.id) ? 'currentColor' : 'none'} />
                </motion.button>
              </div>

              <h3 className="text-lg font-bold mb-2">{product.name}</h3>
              <p className="text-dark-muted text-sm mb-4">{product.description}</p>

              {/* Tags */}
              <div className="flex flex-wrap gap-1 mb-4">
                {product.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-1 bg-black/20 rounded-md text-xs text-dark-muted"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              {/* Rating */}
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.floor(product.rating)
                        ? 'text-yellow-400 fill-current'
                        : 'text-dark-muted'
                    }`}
                  />
                ))}
                <span className="text-sm text-dark-muted ml-1">({product.rating})</span>
              </div>

              {/* Price and Purchase */}
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold gradient-text">
                  ${product.price}
                </span>
                <motion.button
                  onClick={() => handlePurchase(product)}
                  className="px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg text-white font-medium hover:scale-105 transition-transform duration-200 flex items-center gap-2"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <ShoppingCart className="w-4 h-4" />
                  Buy Now
                </motion.button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {filteredProducts.length === 0 && (
        <motion.div
          className="text-center py-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="glass-dark rounded-2xl p-8 mx-auto max-w-md">
            <Search className="w-16 h-16 mx-auto mb-4 text-dark-muted" />
            <h3 className="text-xl font-bold mb-2">No Products Found</h3>
            <p className="text-dark-muted">
              Try adjusting your search or filter criteria
            </p>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default ProductRecommendations;