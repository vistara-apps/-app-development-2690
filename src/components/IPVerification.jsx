import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Upload, CheckCircle, AlertCircle, Hash, ExternalLink } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

const IPVerification = ({ user }) => {
  const [verificationStep, setVerificationStep] = useState('upload');
  const [assetData, setAssetData] = useState({
    name: '',
    description: '',
    file: null,
    metadata: {}
  });
  const [verifiedAssets, setVerifiedAssets] = useState([
    {
      id: 1,
      name: 'Digital Artwork #001',
      description: 'Abstract digital composition',
      hash: '0x1a2b3c4d5e6f7g8h9i0j',
      txHash: '0xabcdef1234567890',
      timestamp: new Date('2024-01-15'),
      status: 'verified'
    },
    {
      id: 2,
      name: 'NFT Collection Metadata',
      description: 'Metadata for Cyber Punk collection',
      hash: '0x9i8h7g6f5e4d3c2b1a0j',
      txHash: '0x0987654321fedcba',
      timestamp: new Date('2024-01-10'),
      status: 'verified'
    }
  ]);
  const { createSession } = usePaymentContext();

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setAssetData(prev => ({
        ...prev,
        file: file,
        metadata: {
          size: file.size,
          type: file.type,
          lastModified: file.lastModified
        }
      }));
    }
  };

  const handleVerification = async () => {
    if (!assetData.name || !assetData.file) return;

    try {
      // Payment for verification service
      await createSession();
      
      setVerificationStep('processing');
      
      // Simulate blockchain verification process
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      const newAsset = {
        id: Date.now(),
        name: assetData.name,
        description: assetData.description,
        hash: `0x${Math.random().toString(16).substr(2, 20)}`,
        txHash: `0x${Math.random().toString(16).substr(2, 16)}`,
        timestamp: new Date(),
        status: 'verified'
      };
      
      setVerifiedAssets(prev => [newAsset, ...prev]);
      setVerificationStep('success');
      
      // Reset form after success
      setTimeout(() => {
        setVerificationStep('upload');
        setAssetData({ name: '', description: '', file: null, metadata: {} });
      }, 3000);
      
    } catch (error) {
      console.error('Verification failed:', error);
      setVerificationStep('error');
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
          <Shield className="w-16 h-16 mx-auto mb-4 text-blue-400" />
          <h2 className="text-2xl font-bold mb-2">IP Verification</h2>
          <p className="text-dark-muted mb-6">
            Connect your wallet to verify and protect your digital assets on the blockchain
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
          <Shield className="w-8 h-8 text-blue-400" />
          Blockchain IP Verification
        </h1>
        <p className="text-dark-muted">
          Secure your intellectual property with cryptographic proof on the Base blockchain
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Verification Form */}
        <motion.div
          className="glass-dark rounded-2xl p-6"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <h2 className="text-xl font-bold mb-4">Verify New Asset</h2>
          
          <AnimatePresence mode="wait">
            {verificationStep === 'upload' && (
              <motion.div
                key="upload"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-4"
              >
                <div>
                  <label className="block text-sm font-medium mb-2">Asset Name</label>
                  <input
                    type="text"
                    value={assetData.name}
                    onChange={(e) => setAssetData(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="Enter asset name..."
                    className="w-full px-4 py-3 bg-black/20 border border-white/20 rounded-xl focus:outline-none focus:border-blue-400 transition-colors duration-200"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Description</label>
                  <textarea
                    value={assetData.description}
                    onChange={(e) => setAssetData(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="Describe your asset..."
                    rows="3"
                    className="w-full px-4 py-3 bg-black/20 border border-white/20 rounded-xl focus:outline-none focus:border-blue-400 transition-colors duration-200"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Upload File</label>
                  <div className="border-2 border-dashed border-white/20 rounded-xl p-8 text-center hover:border-blue-400 transition-colors duration-200">
                    <Upload className="w-12 h-12 mx-auto mb-4 text-dark-muted" />
                    <input
                      type="file"
                      onChange={handleFileUpload}
                      className="hidden"
                      id="file-upload"
                      accept="image/*,video/*,.pdf,.doc,.docx"
                    />
                    <label
                      htmlFor="file-upload"
                      className="cursor-pointer text-blue-400 hover:text-blue-300"
                    >
                      Click to upload or drag and drop
                    </label>
                    <p className="text-xs text-dark-muted mt-2">
                      Supports images, videos, documents
                    </p>
                  </div>
                  
                  {assetData.file && (
                    <div className="mt-2 p-3 bg-green-500/20 rounded-lg border border-green-500/30">
                      <p className="text-sm text-green-400">
                        ✓ {assetData.file.name} ({(assetData.file.size / 1024 / 1024).toFixed(2)} MB)
                      </p>
                    </div>
                  )}
                </div>
                
                <motion.button
                  onClick={handleVerification}
                  disabled={!assetData.name || !assetData.file}
                  className="w-full py-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl text-white font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 transition-transform duration-200"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Verify Asset ($0.001)
                </motion.button>
              </motion.div>
            )}
            
            {verificationStep === 'processing' && (
              <motion.div
                key="processing"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="text-center py-8"
              >
                <div className="w-16 h-16 mx-auto mb-4 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
                <h3 className="text-lg font-bold mb-2">Processing Verification</h3>
                <p className="text-dark-muted">
                  Submitting to Base blockchain...
                </p>
              </motion.div>
            )}
            
            {verificationStep === 'success' && (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="text-center py-8"
              >
                <CheckCircle className="w-16 h-16 mx-auto mb-4 text-green-400" />
                <h3 className="text-lg font-bold mb-2">Verification Complete!</h3>
                <p className="text-dark-muted">
                  Your asset has been successfully verified on the blockchain
                </p>
              </motion.div>
            )}
            
            {verificationStep === 'error' && (
              <motion.div
                key="error"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="text-center py-8"
              >
                <AlertCircle className="w-16 h-16 mx-auto mb-4 text-red-400" />
                <h3 className="text-lg font-bold mb-2">Verification Failed</h3>
                <p className="text-dark-muted mb-4">
                  Please try again or contact support
                </p>
                <button
                  onClick={() => setVerificationStep('upload')}
                  className="px-4 py-2 bg-blue-500 rounded-lg text-white hover:bg-blue-600 transition-colors duration-200"
                >
                  Try Again
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Verified Assets */}
        <motion.div
          className="glass-dark rounded-2xl p-6"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h2 className="text-xl font-bold mb-4">Your Verified Assets</h2>
          
          <div className="space-y-4">
            {verifiedAssets.map((asset, index) => (
              <motion.div
                key={asset.id}
                className="p-4 bg-black/20 rounded-xl border border-white/10 hover:border-green-500/30 transition-colors duration-200"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-semibold">{asset.name}</h3>
                    <p className="text-sm text-dark-muted">{asset.description}</p>
                  </div>
                  <div className="flex items-center gap-1 text-green-400">
                    <CheckCircle className="w-4 h-4" />
                    <span className="text-xs">Verified</span>
                  </div>
                </div>
                
                <div className="space-y-2 text-xs">
                  <div className="flex items-center gap-2">
                    <Hash className="w-3 h-3" />
                    <span className="text-dark-muted">Hash:</span>
                    <span className="font-mono">{asset.hash}</span>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <ExternalLink className="w-3 h-3" />
                    <span className="text-dark-muted">Tx:</span>
                    <a
                      href={`https://basescan.org/tx/${asset.txHash}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-blue-400 hover:text-blue-300"
                    >
                      {asset.txHash}
                    </a>
                  </div>
                  
                  <div className="text-dark-muted">
                    Verified: {asset.timestamp.toLocaleDateString()}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default IPVerification;