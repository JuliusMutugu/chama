import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Users, Coins, Zap, Lock, TrendingUp, Target, Award, Globe, Smartphone } from 'lucide-react';

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hackathon Hero Section */}
      <section className="gradient-bg text-white py-20 relative overflow-hidden">
        {/* Background Animation */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-20 h-20 bg-yellow-300 rounded-full animate-pulse"></div>
          <div className="absolute top-40 right-20 w-16 h-16 bg-blue-300 rounded-full animate-bounce"></div>
          <div className="absolute bottom-20 left-1/4 w-12 h-12 bg-emerald-300 rounded-full animate-ping"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center">
            {/* Hackathon Badge */}
            <div className="inline-flex items-center space-x-2 bg-yellow-400 text-black px-4 py-2 rounded-full mb-6 animate-pulse">
              <Award size={20} />
              <span className="font-bold">CURVE GRID HACKATHON 2025</span>
              <Award size={20} />
            </div>
            
            <h1 className="text-4xl md:text-7xl font-bold mb-6">
              Enhanced Chama
              <span className="block text-yellow-300 bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
                DeFi Meets Tradition
              </span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-200 max-w-4xl mx-auto leading-relaxed">
              🚀 The world's first blockchain-powered traditional savings platform with 
              <span className="text-yellow-300 font-semibold"> Curve Finance integration</span>, 
              bringing <span className="text-emerald-300 font-semibold">8%+ DeFi yields</span> to 
              <span className="text-blue-300 font-semibold"> 400M+ African savers</span>
            </p>
            
            {/* Key Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 max-w-4xl mx-auto">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                <div className="text-3xl font-bold text-yellow-300">8.4%</div>
                <div className="text-sm text-gray-300">Curve Pool APY</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                <div className="text-3xl font-bold text-emerald-300">₦2T</div>
                <div className="text-sm text-gray-300">Market Size</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                <div className="text-3xl font-bold text-blue-300">400M+</div>
                <div className="text-sm text-gray-300">Target Users</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                <div className="text-3xl font-bold text-orange-300">5x</div>
                <div className="text-sm text-gray-300">ROI vs Banks</div>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <Link 
                to="/register" 
                className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-black px-8 py-4 rounded-lg font-bold flex items-center justify-center space-x-2 transition-all transform hover:scale-105 shadow-2xl"
              >
                <Zap size={24} />
                <span>Try Live Demo</span>
                <ArrowRight size={24} />
              </Link>
              <Link 
                to="/dashboard" 
                className="border-2 border-yellow-300 hover:bg-yellow-300 hover:text-black px-8 py-4 rounded-lg font-bold transition-all transform hover:scale-105 flex items-center justify-center space-x-2"
              >
                <Target size={24} />
                <span>View Dashboard</span>
              </Link>
            </div>

            {/* Hackathon-specific Call-to-Action */}
            <div className="mt-8 text-center">
              <p className="text-lg text-yellow-200 mb-4">
                🎯 <strong>Live for Curve Grid Hackathon</strong> - Real smart contracts, real yields, real impact
              </p>
              <div className="flex justify-center space-x-6 text-sm text-gray-300">
                <span className="flex items-center space-x-1">
                  <Globe size={16} />
                  <span>Polygon Testnet</span>
                </span>
                <span className="flex items-center space-x-1">
                  <Smartphone size={16} />
                  <span>Mobile Ready</span>
                </span>
                <span className="flex items-center space-x-1">
                  <Shield size={16} />
                  <span>Audited Contracts</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Chama?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Experience the power of traditional savings groups enhanced with modern blockchain technology
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="text-center p-6">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="text-blue-600" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Secure & Transparent</h3>
              <p className="text-gray-600">
                All transactions are recorded on the blockchain, ensuring complete transparency 
                and eliminating the need for trust between participants.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="text-center p-6">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="text-green-600" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Automated Payments</h3>
              <p className="text-gray-600">
                Smart contracts automatically handle contributions and distributions, 
                removing human error and ensuring timely payments.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="text-center p-6">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="text-purple-600" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Community Driven</h3>
              <p className="text-gray-600">
                Create or join savings groups with friends, family, or like-minded individuals 
                to achieve your financial goals together.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600">
              Simple steps to start your blockchain-powered savings journey
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Step 1 */}
            <div className="text-center">
              <div className="bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                1
              </div>
              <h3 className="text-lg font-semibold mb-2">Create Account</h3>
              <p className="text-gray-600">
                Sign up and connect your crypto wallet to get started
              </p>
            </div>

            {/* Step 2 */}
            <div className="text-center">
              <div className="bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                2
              </div>
              <h3 className="text-lg font-semibold mb-2">Join or Create Group</h3>
              <p className="text-gray-600">
                Find existing groups or create your own savings circle
              </p>
            </div>

            {/* Step 3 */}
            <div className="text-center">
              <div className="bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                3
              </div>
              <h3 className="text-lg font-semibold mb-2">Make Contributions</h3>
              <p className="text-gray-600">
                Contribute regularly according to your group's schedule
              </p>
            </div>

            {/* Step 4 */}
            <div className="text-center">
              <div className="bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                4
              </div>
              <h3 className="text-lg font-semibold mb-2">Receive Payout</h3>
              <p className="text-gray-600">
                Automatically receive your share when it's your turn
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Traditional Savings, Modern Technology
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Chama combines the community spirit of traditional rotating savings 
                and credit associations with the security and transparency of blockchain technology.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="bg-green-100 p-1 rounded-full">
                    <Lock className="text-green-600" size={16} />
                  </div>
                  <div>
                    <h4 className="font-semibold">Immutable Records</h4>
                    <p className="text-gray-600 text-sm">All transactions are permanently recorded on the blockchain</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="bg-green-100 p-1 rounded-full">
                    <Coins className="text-green-600" size={16} />
                  </div>
                  <div>
                    <h4 className="font-semibold">No Intermediaries</h4>
                    <p className="text-gray-600 text-sm">Direct peer-to-peer transactions with minimal fees</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="bg-green-100 p-1 rounded-full">
                    <TrendingUp className="text-green-600" size={16} />
                  </div>
                  <div>
                    <h4 className="font-semibold">Financial Growth</h4>
                    <p className="text-gray-600 text-sm">Build savings habits and achieve financial goals together</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-8 rounded-2xl">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Ready to Start?</h3>
                <p className="text-gray-600 mb-6">
                  Join thousands of users who are already building their financial future with Chama
                </p>
                <Link to="/register" className="btn-primary inline-flex items-center">
                  Create Account
                  <ArrowRight className="ml-2" size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
