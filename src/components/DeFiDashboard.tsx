import React from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  TrendingDown, 
  BarChart3, 
  PieChart, 
  Activity,
  Coins,
  Wallet,
  Shield,
  Zap,
  Globe
} from 'lucide-react';

const DeFiDashboard: React.FC = () => {
  const portfolioData = [
    { name: 'Ethereum', symbol: 'ETH', value: '$45,230', change: '+12.5%', isPositive: true, percentage: 35 },
    { name: 'Bitcoin', symbol: 'BTC', value: '$28,450', change: '+8.2%', isPositive: true, percentage: 25 },
    { name: 'Polygon', symbol: 'MATIC', value: '$15,680', change: '+5.1%', isPositive: true, percentage: 20 },
    { name: 'Solana', symbol: 'SOL', value: '$12,340', change: '+15.7%', isPositive: true, percentage: 20 },
  ];

  const protocolData = [
    { protocol: 'Uniswap V3', category: 'DEX', apy: '24.5%', tvl: '$2.1B', status: 'Active' },
    { protocol: 'Compound', category: 'Lending', apy: '8.2%', tvl: '$1.8B', status: 'Active' },
    { protocol: 'Aave', category: 'Lending', apy: '12.7%', tvl: '$3.4B', status: 'Active' },
    { protocol: 'Curve', category: 'DEX', apy: '18.3%', tvl: '$1.2B', status: 'Active' },
  ];

  const techMetrics = [
    { label: 'Network Security', value: '99.99%', icon: <Shield className="w-6 h-6" />, color: 'text-green-500' },
    { label: 'Transaction Speed', value: '2.1s', icon: <Zap className="w-6 h-6" />, color: 'text-yellow-500' },
    { label: 'Global Nodes', value: '15,847', icon: <Globe className="w-6 h-6" />, color: 'text-blue-500' },
    { label: 'Daily Volume', value: '$2.8B', icon: <Activity className="w-6 h-6" />, color: 'text-purple-500' },
  ];

  return (
    <section id="defi" className="py-20 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            DeFi <span className="gradient-text">Analytics</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Real-time insights into decentralized finance protocols and market performance
          </p>
        </motion.div>

        {/* Tech Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12"
        >
          {techMetrics.map((metric, index) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="glass rounded-xl p-6 text-center hover:neon-glow transition-all duration-300"
            >
              <div className={`${metric.color} mb-3 flex justify-center`}>
                {metric.icon}
              </div>
              <p className="text-2xl font-bold mb-1">{metric.value}</p>
              <p className="text-sm text-gray-400">{metric.label}</p>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Portfolio Distribution */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="glass rounded-2xl p-8"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold">Asset Distribution</h3>
              <div className="flex items-center space-x-2 text-green-500">
                <TrendingUp className="w-5 h-5" />
                <span className="font-semibold">+18.4%</span>
              </div>
            </div>
            
            <div className="space-y-4">
              {portfolioData.map((asset, index) => (
                <motion.div
                  key={asset.symbol}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="relative"
                >
                  <div className="flex items-center justify-between p-4 bg-dark-bg/30 rounded-lg hover:bg-dark-bg/50 transition-colors duration-200">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-web3-gradient rounded-full flex items-center justify-center">
                        <Coins className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-semibold">{asset.name}</p>
                        <p className="text-sm text-gray-400">{asset.symbol}</p>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <p className="font-semibold">{asset.value}</p>
                      <div className={`flex items-center space-x-1 ${asset.isPositive ? 'text-green-500' : 'text-red-500'}`}>
                        {asset.isPositive ? 
                          <TrendingUp className="w-4 h-4" /> : 
                          <TrendingDown className="w-4 h-4" />
                        }
                        <span className="text-sm">{asset.change}</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Progress bar */}
                  <div className="mt-2 bg-gray-700 rounded-full h-2">
                    <motion.div
                      className="bg-web3-gradient h-2 rounded-full"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${asset.percentage}%` }}
                      transition={{ delay: index * 0.1 + 0.5, duration: 1 }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Protocol Analytics */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="glass rounded-2xl p-8"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold">Protocol Performance</h3>
              <Activity className="w-6 h-6 text-web3-blue" />
            </div>
            
            <div className="space-y-4">
              {protocolData.map((protocol, index) => (
                <motion.div
                  key={protocol.protocol}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="p-4 bg-dark-bg/30 rounded-lg hover:bg-dark-bg/50 transition-colors duration-200"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <p className="font-semibold">{protocol.protocol}</p>
                      <p className="text-sm text-gray-400">{protocol.category}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-green-500">{protocol.apy}</p>
                      <p className="text-sm text-gray-400">APY</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-400">TVL: {protocol.tvl}</span>
                    <span className="px-2 py-1 bg-green-500/20 text-green-400 rounded-full text-xs">
                      {protocol.status}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Market Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="glass rounded-2xl p-8"
        >
          <h3 className="text-2xl font-bold mb-6 text-center">Market Overview</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center p-4 bg-dark-bg/30 rounded-lg">
              <Wallet className="w-8 h-8 text-web3-blue mx-auto mb-2" />
              <div className="text-2xl font-bold text-web3-blue mb-1">$2.1T</div>
              <div className="text-gray-400">Total Market Cap</div>
            </div>
            <div className="text-center p-4 bg-dark-bg/30 rounded-lg">
              <TrendingUp className="w-8 h-8 text-green-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-green-500 mb-1">+12.5%</div>
              <div className="text-gray-400">24h Change</div>
            </div>
            <div className="text-center p-4 bg-dark-bg/30 rounded-lg">
              <PieChart className="w-8 h-8 text-web3-purple mx-auto mb-2" />
              <div className="text-2xl font-bold text-web3-purple mb-1">1,247</div>
              <div className="text-gray-400">Active Protocols</div>
            </div>
            <div className="text-center p-4 bg-dark-bg/30 rounded-lg">
              <BarChart3 className="w-8 h-8 text-web3-cyan mx-auto mb-2" />
              <div className="text-2xl font-bold text-web3-cyan mb-1">$89B</div>
              <div className="text-gray-400">Total Value Locked</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default DeFiDashboard; 