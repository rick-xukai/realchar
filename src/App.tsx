import React from 'react';
import { motion } from 'framer-motion';
import {
  Zap,
  Shield,
  Globe,
  Coins,
  TrendingUp,
  Users,
  ArrowRight,
  Github,
  MessageCircle,
  Menu,
  X as CloseIcon,
  Star,
  Wallet,
  Cpu,
  Code,
  Layers,
  Rocket,
} from 'lucide-react';
import { useState } from 'react';
import AnimatedBackground from './components/AnimatedBackground';
import NFTShowcase from './components/NFTShowcase';
import DeFiDashboard from './components/DeFiDashboard';

// X (Twitter) 图标组件
const XIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'Features', href: '#features' },
    { name: 'Technology', href: '#technology' },
    { name: 'Gallery', href: '#nfts' },
    { name: 'Analytics', href: '#defi' },
    { name: 'Community', href: '#community' },
  ];

  const features = [
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Secure & Decentralized',
      description:
        'Built on blockchain technology with end-to-end encryption and zero-knowledge proofs for maximum security.',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Lightning Fast',
      description:
        'Optimized for speed with Layer 2 solutions and advanced caching mechanisms for instant transactions.',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: 'Global Network',
      description:
        'Connect with users worldwide through our distributed network infrastructure spanning 50+ countries.',
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: <Coins className="w-8 h-8" />,
      title: 'Multi-Chain Support',
      description:
        'Seamlessly interact with multiple blockchains including Ethereum, Polygon, Solana, and more.',
      color: 'from-yellow-500 to-orange-500',
    },
    {
      icon: <Wallet className="w-8 h-8" />,
      title: 'Smart Wallet',
      description:
        'Advanced wallet features with automated portfolio management and DeFi integration capabilities.',
      color: 'from-indigo-500 to-blue-500',
    },
    {
      icon: <Cpu className="w-8 h-8" />,
      title: 'AI-Powered',
      description:
        'Intelligent automation and predictive analytics for optimal trading strategies and risk management.',
      color: 'from-red-500 to-pink-500',
    },
  ];

  const stats = [
    { value: '1M+', label: 'Active Users', description: 'Growing community' },
    { value: '$10B+', label: 'Total Volume', description: 'Processed daily' },
    {
      value: '50+',
      label: 'Supported Chains',
      description: 'Blockchain networks',
    },
    { value: '99.9%', label: 'Uptime', description: 'Network reliability' },
  ];

  const technologies = [
    {
      icon: <Code className="w-12 h-12" />,
      title: 'Smart Contracts',
      description:
        'Audited and optimized smart contracts ensuring secure and efficient operations.',
      features: [
        'Gas Optimization',
        'Security Audits',
        'Upgradeable Contracts',
      ],
    },
    {
      icon: <Layers className="w-12 h-12" />,
      title: 'Layer 2 Solutions',
      description:
        'Advanced scaling solutions for faster and cheaper transactions.',
      features: [
        'Optimistic Rollups',
        'Zero-Knowledge Proofs',
        'State Channels',
      ],
    },
    {
      icon: <Rocket className="w-12 h-12" />,
      title: 'Cross-Chain Bridge',
      description:
        'Seamless asset transfers between different blockchain networks.',
      features: ['Multi-Chain Support', 'Atomic Swaps', 'Liquidity Pools'],
    },
  ];

  const smoothScroll = (targetId: string) => {
    const element = document.getElementById(targetId.substring(1));
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-dark-bg text-white relative">
      <AnimatedBackground />

      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 w-full z-50 glass border-b border-dark-border"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <motion.div
              className="flex items-center space-x-2 cursor-pointer"
              whileHover={{ scale: 1.05 }}
              onClick={() => smoothScroll('#home')}
            >
              <div className="w-8 h-8 bg-web3-gradient rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold gradient-text">RealChar</span>
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navItems.map((item) => (
                <motion.button
                  key={item.name}
                  onClick={() => smoothScroll(item.href)}
                  className="text-gray-300 hover:text-white transition-colors duration-200"
                  whileHover={{ y: -2 }}
                >
                  {item.name}
                </motion.button>
              ))}
              <motion.button
                className="bg-web3-gradient px-6 py-2 rounded-lg font-semibold hover:shadow-lg transition-all duration-200"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Get Started
              </motion.button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-300 hover:text-white"
              >
                {isMenuOpen ? (
                  <CloseIcon className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-dark-card border-t border-dark-border"
          >
            <div className="px-4 py-4 space-y-4">
              {navItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => smoothScroll(item.href)}
                  className="block w-full text-left text-gray-300 hover:text-white transition-colors duration-200"
                >
                  {item.name}
                </button>
              ))}
              <button className="w-full bg-web3-gradient px-6 py-2 rounded-lg font-semibold">
                Get Started
              </button>
            </div>
          </motion.div>
        )}
      </motion.nav>

      {/* Hero Section */}
      <section
        id="home"
        className="pt-24 pb-20 px-4 sm:px-6 lg:px-8 relative z-10"
      >
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              The Future of <span className="gradient-text">Web3</span>
              <br />
              Starts Here
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
              Experience the next generation of decentralized applications with
              cutting-edge technology, seamless user experience, and unlimited
              possibilities in the blockchain ecosystem.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <motion.button
                onClick={() => smoothScroll('#features')}
                className="bg-web3-gradient px-8 py-4 rounded-lg font-semibold text-lg flex items-center space-x-2 neon-glow"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span>Explore Features</span>
                <ArrowRight className="w-5 h-5" />
              </motion.button>
              <motion.button
                onClick={() => smoothScroll('#technology')}
                className="border border-gray-600 px-8 py-4 rounded-lg font-semibold text-lg hover:border-web3-blue transition-colors duration-200"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Learn More
              </motion.button>
            </div>
          </motion.div>

          {/* Floating Elements */}
          <div className="relative mt-20">
            <motion.div
              className="absolute top-10 left-10 w-20 h-20 bg-web3-blue/10 rounded-full"
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            />
            <motion.div
              className="absolute top-32 right-16 w-16 h-16 bg-web3-purple/10 rounded-full"
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
            <motion.div
              className="absolute bottom-20 left-1/4 w-12 h-12 bg-web3-cyan/10 rounded-full"
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
            />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-dark-card/30 to-transparent relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="text-center group"
              >
                <div className="text-3xl md:text-4xl font-bold gradient-text mb-2 group-hover:scale-110 transition-transform duration-300">
                  {stat.value}
                </div>
                <div className="text-gray-300 font-semibold mb-1">
                  {stat.label}
                </div>
                <div className="text-sm text-gray-500">{stat.description}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section
        id="features"
        className="py-20 px-4 sm:px-6 lg:px-8 relative z-10"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Powerful <span className="gradient-text">Features</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Discover the cutting-edge features that make RealChar the ultimate
              Web3 platform for the future
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="glass rounded-xl p-6 hover:shadow-2xl transition-all duration-300 border border-gray-800 hover:border-web3-blue/30"
              >
                <div
                  className={`w-16 h-16 bg-gradient-to-r ${feature.color} rounded-lg flex items-center justify-center mb-4`}
                >
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-gray-300">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section
        id="technology"
        className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent to-dark-card/30 relative z-10"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Advanced <span className="gradient-text">Technology</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Built on cutting-edge blockchain technology with enterprise-grade
              security and scalability
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {technologies.map((tech, index) => (
              <motion.div
                key={tech.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                className="glass rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 border border-gray-800 hover:border-web3-blue/30"
              >
                <div className="text-web3-blue mb-6 flex justify-center">
                  {tech.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4 text-center">
                  {tech.title}
                </h3>
                <p className="text-gray-300 mb-6 text-center">
                  {tech.description}
                </p>
                <ul className="space-y-2">
                  {tech.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center space-x-2">
                      <Star className="w-4 h-4 text-web3-blue" />
                      <span className="text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* NFT Showcase */}
      <NFTShowcase />

      {/* DeFi Dashboard */}
      <DeFiDashboard />

      {/* Community Section */}
      <section
        id="community"
        className="py-20 px-4 sm:px-6 lg:px-8 relative z-10"
      >
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Join Our <span className="gradient-text">Community</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Connect with thousands of developers, traders, and Web3
              enthusiasts building the decentralized future
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {[
              {
                icon: <Users className="w-12 h-12" />,
                title: 'Developers',
                count: '50K+',
                description: 'Building the future',
              },
              {
                icon: <TrendingUp className="w-12 h-12" />,
                title: 'Traders',
                count: '100K+',
                description: 'Active daily users',
              },
              {
                icon: <Globe className="w-12 h-12" />,
                title: 'Countries',
                count: '180+',
                description: 'Global presence',
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="glass rounded-xl p-8 hover:neon-glow transition-all duration-300 border border-gray-800 hover:border-web3-blue/30"
              >
                <div className="text-web3-blue mb-4">{item.icon}</div>
                <h3 className="text-3xl font-bold mb-2 gradient-text">
                  {item.count}
                </h3>
                <p className="text-xl font-semibold mb-2">{item.title}</p>
                <p className="text-gray-400 text-sm">{item.description}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6"
          >
            {[
              {
                icon: <XIcon className="w-6 h-6" />,
                label: '(Twitter)',
                href: 'https://x.com/RealCharXYZ',
              },
            ].map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 glass px-8 py-4 rounded-lg hover:bg-web3-blue/20 transition-all duration-200 border border-gray-800 hover:border-web3-blue/30"
                whileHover={{ scale: 1.05 }}
              >
                {social.icon}
                <span className="font-semibold">{social.label}</span>
              </motion.a>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-web3-blue/10 to-web3-purple/10 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <h2 className="text-4xl md:text-5xl font-bold">
              Ready to Enter the{' '}
              <span className="gradient-text">Web3 World</span>?
            </h2>
            <p className="text-xl text-gray-300">
              Join thousands of users already building the decentralized future
              with cutting-edge blockchain technology
            </p>
            <motion.button
              onClick={() => smoothScroll('#home')}
              className="bg-web3-gradient px-12 py-4 rounded-lg font-semibold text-xl flex items-center space-x-3 mx-auto neon-glow"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Wallet className="w-6 h-6" />
              <span>Get Started Today</span>
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-dark-border relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-4 md:col-span-2">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-web3-gradient rounded-lg flex items-center justify-center">
                  <Zap className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold gradient-text">
                  RealChar
                </span>
              </div>
              <p className="text-gray-400 max-w-md">
                RealChar is a cutting-edge Web3 platform that bridges the gap
                between traditional applications and decentralized technology.
                We're committed to creating a seamless, secure, and scalable
                ecosystem for the next generation of digital experiences.
              </p>
              <p className="text-gray-400 max-w-md">
                Our mission is to democratize access to blockchain technology
                while maintaining the highest standards of security,
                performance, and user experience. Join us in building the
                decentralized future.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Core Values</h3>
              <ul className="space-y-2 text-gray-400">
                <li>• Innovation & Excellence</li>
                <li>• Security & Transparency</li>
                <li>• Community-Driven Development</li>
                <li>• Sustainable Growth</li>
                <li>• Global Accessibility</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Connect With Us</h3>
              <div className="space-y-3">
                <a
                  href="https://x.com/RealCharXYZ"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors duration-200"
                >
                  <XIcon className="w-5 h-5" />
                  <span>Latest updates & news</span>
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-dark-border text-center text-gray-400">
            <p>
              &copy; 2025 RealChar. All rights reserved. Built with ❤️ for the
              Web3 community.
            </p>
            <p className="mt-2 text-sm">
              Empowering the future through decentralized innovation and
              cutting-edge blockchain technology.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
