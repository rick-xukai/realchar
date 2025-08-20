import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Share2, Eye, Star, Award, Palette } from 'lucide-react';

interface NFTItem {
  id: number;
  title: string;
  creator: string;
  price: string;
  gradient: string;
  rarity: 'Common' | 'Rare' | 'Epic' | 'Legendary';
  likes: number;
  views: number;
}

const NFTShowcase: React.FC = () => {
  const nftItems: NFTItem[] = [
    {
      id: 1,
      title: 'Cyber Punk Avatar',
      creator: 'CryptoArtist',
      price: '2.5 ETH',
      gradient: 'from-blue-500 via-purple-500 to-cyan-500',
      rarity: 'Legendary',
      likes: 1234,
      views: 5678
    },
    {
      id: 2,
      title: 'Digital Landscape',
      creator: 'MetaCreator',
      price: '1.8 ETH',
      gradient: 'from-purple-500 via-pink-500 to-red-500',
      rarity: 'Epic',
      likes: 892,
      views: 3421
    },
    {
      id: 3,
      title: 'Abstract Genesis',
      creator: 'BlockchainArt',
      price: '3.2 ETH',
      gradient: 'from-cyan-500 via-blue-500 to-indigo-500',
      rarity: 'Rare',
      likes: 567,
      views: 2134
    },
    {
      id: 4,
      title: 'Neon Dreams',
      creator: 'DigitalVision',
      price: '4.1 ETH',
      gradient: 'from-green-500 via-emerald-500 to-teal-500',
      rarity: 'Legendary',
      likes: 1567,
      views: 6789
    },
    {
      id: 5,
      title: 'Quantum Art',
      creator: 'FutureArtist',
      price: '2.9 ETH',
      gradient: 'from-yellow-500 via-orange-500 to-red-500',
      rarity: 'Epic',
      likes: 743,
      views: 2987
    },
    {
      id: 6,
      title: 'Space Odyssey',
      creator: 'CosmicCreator',
      price: '1.5 ETH',
      gradient: 'from-indigo-500 via-purple-500 to-pink-500',
      rarity: 'Rare',
      likes: 456,
      views: 1876
    },
  ];

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'Legendary': return 'from-yellow-400 to-orange-500';
      case 'Epic': return 'from-purple-400 to-pink-500';
      case 'Rare': return 'from-blue-400 to-cyan-500';
      default: return 'from-gray-400 to-gray-600';
    }
  };

  const getRarityIcon = (rarity: string) => {
    switch (rarity) {
      case 'Legendary': return <Award className="w-4 h-4" />;
      case 'Epic': return <Star className="w-4 h-4" />;
      case 'Rare': return <Palette className="w-4 h-4" />;
      default: return <Palette className="w-4 h-4" />;
    }
  };

  return (
    <section id="nfts" className="py-20 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Digital Art <span className="gradient-text">Gallery</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Explore our curated collection of digital masterpieces from talented creators worldwide
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {nftItems.map((nft, index) => (
            <motion.div
              key={nft.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group"
            >
              <div className="glass rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300 border border-gray-800 hover:border-web3-blue/30">
                {/* NFT Image */}
                <div className="relative overflow-hidden h-64">
                  <div className={`w-full h-full bg-gradient-to-br ${nft.gradient} flex items-center justify-center group-hover:scale-110 transition-transform duration-500`}>
                    <div className="text-white/20 text-6xl font-bold">NFT</div>
                  </div>
                  
                  {/* Rarity Badge */}
                  <div className={`absolute top-4 left-4 px-3 py-1 rounded-full text-sm font-semibold bg-gradient-to-r ${getRarityColor(nft.rarity)} flex items-center space-x-1`}>
                    {getRarityIcon(nft.rarity)}
                    <span>{nft.rarity}</span>
                  </div>
                  
                  {/* Stats */}
                  <div className="absolute top-4 right-4 flex flex-col space-y-2">
                    <div className="flex items-center space-x-1 bg-black/50 backdrop-blur-sm rounded-full px-2 py-1">
                      <Heart className="w-3 h-3 text-red-400" />
                      <span className="text-xs text-white">{nft.likes}</span>
                    </div>
                    <div className="flex items-center space-x-1 bg-black/50 backdrop-blur-sm rounded-full px-2 py-1">
                      <Eye className="w-3 h-3 text-blue-400" />
                      <span className="text-xs text-white">{nft.views}</span>
                    </div>
                  </div>
                  
                  {/* Hover Actions */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    className="absolute inset-0 bg-black/30 flex items-center justify-center space-x-4"
                  >
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      className="p-3 bg-white/20 rounded-full backdrop-blur-sm hover:bg-red-500/30 transition-colors"
                    >
                      <Heart className="w-5 h-5" />
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      className="p-3 bg-white/20 rounded-full backdrop-blur-sm hover:bg-blue-500/30 transition-colors"
                    >
                      <Share2 className="w-5 h-5" />
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      className="p-3 bg-white/20 rounded-full backdrop-blur-sm hover:bg-green-500/30 transition-colors"
                    >
                      <Eye className="w-5 h-5" />
                    </motion.button>
                  </motion.div>
                </div>

                {/* NFT Info */}
                <div className="p-6 space-y-4">
                  <div>
                    <h3 className="text-xl font-bold mb-1 group-hover:text-web3-blue transition-colors">{nft.title}</h3>
                    <p className="text-gray-400">by {nft.creator}</p>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-400">Estimated Value</p>
                      <p className="text-lg font-bold text-web3-blue">{nft.price}</p>
                    </div>
                    
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      className="px-4 py-2 bg-web3-blue/10 border border-web3-blue/30 rounded-lg text-web3-blue font-semibold hover:bg-web3-blue/20 transition-colors cursor-pointer"
                    >
                      View Details
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Info Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mt-16 text-center"
        >
          <div className="glass rounded-2xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">Join the Digital Art Revolution</h3>
            <p className="text-gray-300 mb-6">
              Discover, collect, and showcase unique digital artworks from emerging and established artists. 
              Each piece represents a unique moment in the evolution of digital creativity.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-web3-blue mb-2">10K+</div>
                <div className="text-gray-400">Artworks</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-web3-purple mb-2">500+</div>
                <div className="text-gray-400">Artists</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-web3-cyan mb-2">50K+</div>
                <div className="text-gray-400">Collectors</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default NFTShowcase; 