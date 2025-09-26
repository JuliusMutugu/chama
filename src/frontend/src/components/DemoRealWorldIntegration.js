import React, { useState, useEffect } from 'react';
import { Card, Title, Text, Button, Badge, Metric, ProgressBar, Grid } from '@tremor/react';
import { 
  Wallet, 
  Users, 
  Shield, 
  TrendingUp, 
  ArrowUpRight, 
  CheckCircle, 
  Clock,
  AlertCircle,
  DollarSign,
  Globe,
  Zap
} from 'lucide-react';
import { useMetaMask } from '../contexts/MetaMaskContext';
import { toast } from 'react-hot-toast';

const DemoRealWorldIntegration = () => {
  const { account, connectWallet, isMetaMaskInstalled } = useMetaMask();
  const [demoStep, setDemoStep] = useState(1);
  const [userProfile, setUserProfile] = useState(null);
  const [savingsGoal, setSavingsGoal] = useState(5000);
  const [monthlyContribution, setMonthlyContribution] = useState(500);
  const [isJoiningGroup, setIsJoiningGroup] = useState(false);
  const [hasJoinedGroup, setHasJoinedGroup] = useState(false);

  // Simulated user scenarios
  const userScenarios = [
    {
      id: 1,
      name: "Mary Wanjiku",
      location: "Nairobi, Kenya",
      problem: "Lost KES 50,000 in failed traditional chama",
      goal: "Save KES 200,000 for business expansion",
      painPoints: ["No transparency", "Manual record-keeping", "Trust issues"]
    },
    {
      id: 2,
      name: "James Ochieng",
      location: "Mombasa, Kenya", 
      problem: "Bank savings earn only 2% while inflation is 8%",
      goal: "Build emergency fund with real returns",
      painPoints: ["Poor returns", "No compound growth", "Inflation erosion"]
    },
    {
      id: 3,
      name: "Grace Mutindi",
      location: "Rural Machakos",
      problem: "Cannot join local groups due to distance",
      goal: "Access savings groups remotely",
      painPoints: ["Geographic barriers", "Limited opportunities", "Travel costs"]
    }
  ];

  const [selectedScenario, setSelectedScenario] = useState(userScenarios[0]);

  // Simulate connecting and solving problems
  const handleDemoFlow = async () => {
    if (!account && isMetaMaskInstalled) {
      await connectWallet();
      setDemoStep(2);
      return;
    }
    
    if (demoStep === 2 && account) {
      setUserProfile(selectedScenario);
      setDemoStep(3);
      toast.success(`Welcome ${selectedScenario.name}! Profile loaded from blockchain.`);
    } else if (demoStep === 3) {
      setIsJoiningGroup(true);
      
      // Simulate blockchain transaction
      setTimeout(() => {
        setIsJoiningGroup(false);
        setHasJoinedGroup(true);
        setDemoStep(4);
        toast.success('Successfully joined Enhanced Chama group!');
      }, 2000);
    }
  };

  const resetDemo = () => {
    setDemoStep(1);
    setUserProfile(null);
    setHasJoinedGroup(false);
    setIsJoiningGroup(false);
  };

  // Calculate projections
  const traditionalProjection = {
    monthly: monthlyContribution,
    annual: monthlyContribution * 12,
    returns: monthlyContribution * 12 * 0.02,
    total: monthlyContribution * 12 * 1.02
  };

  const enhancedProjection = {
    monthly: monthlyContribution,
    annual: monthlyContribution * 12,
    returns: monthlyContribution * 12 * 0.092,
    total: monthlyContribution * 12 * 1.092
  };

  const improvement = {
    returns: enhancedProjection.returns - traditionalProjection.returns,
    percentage: ((enhancedProjection.total - traditionalProjection.total) / traditionalProjection.total * 100).toFixed(1)
  };

  return (
    <div className="space-y-6">
      {/* Demo Header */}
      <Card className="p-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="text-center">
          <Title className="text-2xl text-white mb-2">
            Live Demo: Solving Real Problems with MetaMask
          </Title>
          <Text className="text-blue-100 mb-4">
            Experience how Enhanced Chama uses blockchain technology to solve actual problems 
            faced by traditional savings groups
          </Text>
          
          <div className="flex justify-center space-x-2 mb-4">
            {[1, 2, 3, 4].map((step) => (
              <div
                key={step}
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                  demoStep >= step 
                    ? 'bg-white text-blue-600' 
                    : 'bg-blue-500 text-blue-200'
                }`}
              >
                {demoStep > step ? <CheckCircle size={16} /> : step}
              </div>
            ))}
          </div>
          
          <div className="flex justify-center space-x-4">
            <Button 
              variant="secondary" 
              className="bg-white text-blue-600 hover:bg-gray-100"
              onClick={handleDemoFlow}
              loading={isJoiningGroup}
            >
              {demoStep === 1 ? 'Connect MetaMask' : 
               demoStep === 2 ? 'Load User Profile' :
               demoStep === 3 ? 'Join Chama Group' : 'Demo Complete'}
            </Button>
            {demoStep > 1 && (
              <Button 
                variant="light" 
                className="border-white text-white hover:bg-white/10"
                onClick={resetDemo}
              >
                Reset Demo
              </Button>
            )}
          </div>
        </div>
      </Card>

      {/* User Scenario Selection */}
      <Card className="p-6">
        <Title className="mb-4">Choose a Real User Scenario</Title>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {userScenarios.map((scenario) => (
            <div
              key={scenario.id}
              onClick={() => setSelectedScenario(scenario)}
              className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                selectedScenario.id === scenario.id
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center space-x-2 mb-2">
                <Users className="text-blue-500" size={20} />
                <Text className="font-semibold">{scenario.name}</Text>
              </div>
              <Text className="text-gray-600 text-sm mb-2">{scenario.location}</Text>
              <Text className="text-red-600 text-sm mb-2">{scenario.problem}</Text>
              <Text className="text-emerald-600 text-sm font-medium">{scenario.goal}</Text>
              
              <div className="mt-3 space-y-1">
                {scenario.painPoints.map((point, index) => (
                  <div key={index} className="flex items-center space-x-1">
                    <AlertCircle className="text-red-400" size={12} />
                    <Text className="text-xs text-red-600">{point}</Text>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Current Demo Step Display */}
      {demoStep === 1 && (
        <Card className="p-6 bg-orange-50 border-2 border-orange-200">
          <div className="text-center">
            <Wallet className="mx-auto text-orange-500 mb-4" size={48} />
            <Title className="text-orange-800 mb-2">Step 1: Connect Your Wallet</Title>
            <Text className="text-orange-700 mb-4">
              Connect MetaMask to experience how blockchain solves {selectedScenario.name}'s problems
            </Text>
            {!isMetaMaskInstalled && (
              <Badge color="red" className="mb-4">MetaMask Not Installed</Badge>
            )}
          </div>
        </Card>
      )}

      {demoStep === 2 && account && (
        <Card className="p-6 bg-blue-50 border-2 border-blue-200">
          <div className="text-center">
            <Shield className="mx-auto text-blue-500 mb-4" size={48} />
            <Title className="text-blue-800 mb-2">Step 2: Secure Identity Verified</Title>
            <Text className="text-blue-700 mb-4">
              Your wallet is connected. Now load {selectedScenario.name}'s profile to see how we solve her problems.
            </Text>
            <Badge color="blue">Connected: {account.slice(0, 6)}...{account.slice(-4)}</Badge>
          </div>
        </Card>
      )}

      {demoStep >= 3 && userProfile && (
        <div className="space-y-6">
          {/* User Profile Display */}
          <Card className="p-6">
            <div className="flex items-center space-x-4 mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-blue-500 rounded-full flex items-center justify-center">
                <Users className="text-white" size={24} />
              </div>
              <div>
                <Title className="text-xl">{userProfile.name}</Title>
                <Text className="text-gray-600">{userProfile.location}</Text>
                <Badge color="emerald" size="sm" className="mt-1">Verified on Blockchain</Badge>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-4 bg-red-50 border-l-4 border-red-400">
                <Text className="font-semibold text-red-800 mb-2">Current Problem</Text>
                <Text className="text-red-700">{userProfile.problem}</Text>
                
                <div className="mt-3 space-y-2">
                  <Text className="font-medium text-red-800 text-sm">Pain Points:</Text>
                  {userProfile.painPoints.map((point, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <AlertCircle className="text-red-500" size={14} />
                      <Text className="text-red-600 text-sm">{point}</Text>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-4 bg-emerald-50 border-l-4 border-emerald-400">
                <Text className="font-semibold text-emerald-800 mb-2">Financial Goal</Text>
                <Text className="text-emerald-700">{userProfile.goal}</Text>
                
                <div className="mt-3 space-y-2">
                  <Text className="font-medium text-emerald-800 text-sm">Enhanced Chama Solutions:</Text>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="text-emerald-500" size={14} />
                    <Text className="text-emerald-600 text-sm">100% Transparent Blockchain Records</Text>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="text-emerald-500" size={14} />
                    <Text className="text-emerald-600 text-sm">8-12% DeFi Yields vs 2% Traditional</Text>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="text-emerald-500" size={14} />
                    <Text className="text-emerald-600 text-sm">Global Access via MetaMask</Text>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Financial Comparison */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="p-6 bg-red-50 border-2 border-red-200">
              <Title className="text-red-800 mb-4">Traditional Chama (Current Problem)</Title>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <Text>Monthly Contribution</Text>
                  <Metric className="text-red-700">KES {traditionalProjection.monthly.toLocaleString()}</Metric>
                </div>
                
                <div className="flex justify-between items-center">
                  <Text>Annual Savings</Text>
                  <Metric className="text-red-700">KES {traditionalProjection.annual.toLocaleString()}</Metric>
                </div>
                
                <div className="flex justify-between items-center">
                  <Text>Returns (2% APY)</Text>
                  <Metric className="text-red-700">+KES {traditionalProjection.returns.toLocaleString()}</Metric>
                </div>
                
                <div className="border-t pt-4">
                  <div className="flex justify-between items-center">
                    <Text className="font-semibold">Total After 1 Year</Text>
                    <Metric className="text-red-700">KES {traditionalProjection.total.toLocaleString()}</Metric>
                  </div>
                </div>

                <div className="mt-4 space-y-2">
                  <div className="flex items-center space-x-2">
                    <AlertCircle className="text-red-500" size={16} />
                    <Text className="text-red-600 text-sm">Manual record keeping</Text>
                  </div>
                  <div className="flex items-center space-x-2">
                    <AlertCircle className="text-red-500" size={16} />
                    <Text className="text-red-600 text-sm">Trust issues with treasurer</Text>
                  </div>
                  <div className="flex items-center space-x-2">
                    <AlertCircle className="text-red-500" size={16} />
                    <Text className="text-red-600 text-sm">Below inflation returns</Text>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-emerald-50 border-2 border-emerald-200">
              <Title className="text-emerald-800 mb-4">Enhanced Chama (Blockchain Solution)</Title>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <Text>Monthly Contribution</Text>
                  <Metric className="text-emerald-700">KES {enhancedProjection.monthly.toLocaleString()}</Metric>
                </div>
                
                <div className="flex justify-between items-center">
                  <Text>Annual Savings</Text>
                  <Metric className="text-emerald-700">KES {enhancedProjection.annual.toLocaleString()}</Metric>
                </div>
                
                <div className="flex justify-between items-center">
                  <Text>DeFi Returns (9.2% APY)</Text>
                  <Metric className="text-emerald-700">+KES {enhancedProjection.returns.toLocaleString()}</Metric>
                </div>
                
                <div className="border-t pt-4">
                  <div className="flex justify-between items-center">
                    <Text className="font-semibold">Total After 1 Year</Text>
                    <Metric className="text-emerald-700">KES {enhancedProjection.total.toLocaleString()}</Metric>
                  </div>
                  <Badge color="emerald" size="sm" className="mt-2">
                    +{improvement.percentage}% vs Traditional
                  </Badge>
                </div>

                <div className="mt-4 space-y-2">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="text-emerald-500" size={16} />
                    <Text className="text-emerald-600 text-sm">Blockchain transparency</Text>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="text-emerald-500" size={16} />
                    <Text className="text-emerald-600 text-sm">Smart contract security</Text>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="text-emerald-500" size={16} />
                    <Text className="text-emerald-600 text-sm">DeFi yield optimization</Text>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Join Group Action */}
          {demoStep === 3 && (
            <Card className="p-6 bg-purple-50 border-2 border-purple-200">
              <div className="text-center">
                <Globe className="mx-auto text-purple-500 mb-4" size={48} />
                <Title className="text-purple-800 mb-2">Step 3: Join Enhanced Chama Group</Title>
                <Text className="text-purple-700 mb-4">
                  Join a global savings group with members from around the world. 
                  Your funds are secured by smart contracts and earn DeFi yields.
                </Text>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <div className="p-3 bg-white rounded-lg">
                    <Text className="font-semibold text-purple-800">Group Size</Text>
                    <Metric className="text-purple-700">24 Members</Metric>
                    <Text className="text-purple-600 text-sm">Global</Text>
                  </div>
                  <div className="p-3 bg-white rounded-lg">
                    <Text className="font-semibold text-purple-800">Total Pool</Text>
                    <Metric className="text-purple-700">$45,000</Metric>
                    <Text className="text-purple-600 text-sm">USD Equivalent</Text>
                  </div>
                  <div className="p-3 bg-white rounded-lg">
                    <Text className="font-semibold text-purple-800">Current APY</Text>
                    <Metric className="text-purple-700">9.2%</Metric>
                    <Text className="text-purple-600 text-sm">Live Curve Yields</Text>
                  </div>
                </div>
              </div>
            </Card>
          )}

          {demoStep === 4 && hasJoinedGroup && (
            <Card className="p-6 bg-gradient-to-r from-emerald-500 to-blue-500 text-white">
              <div className="text-center">
                <CheckCircle className="mx-auto text-white mb-4" size={48} />
                <Title className="text-2xl text-white mb-2">Success! Problem Solved</Title>
                <Text className="text-emerald-100 mb-6">
                  {userProfile.name} has successfully joined Enhanced Chama and solved her traditional savings problems!
                </Text>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <div className="p-4 bg-white/20 backdrop-blur rounded-lg">
                    <Shield className="mx-auto text-white mb-2" size={24} />
                    <Text className="text-white font-semibold">Trust Solved</Text>
                    <Text className="text-emerald-100 text-sm">Blockchain transparency</Text>
                  </div>
                  <div className="p-4 bg-white/20 backdrop-blur rounded-lg">
                    <TrendingUp className="mx-auto text-white mb-2" size={24} />
                    <Text className="text-white font-semibold">Returns Improved</Text>
                    <Text className="text-emerald-100 text-sm">9.2% vs 2% traditional</Text>
                  </div>
                  <div className="p-4 bg-white/20 backdrop-blur rounded-lg">
                    <Globe className="mx-auto text-white mb-2" size={24} />
                    <Text className="text-white font-semibold">Global Access</Text>
                    <Text className="text-emerald-100 text-sm">No geographic limits</Text>
                  </div>
                </div>

                <div className="p-4 bg-white/10 rounded-lg">
                  <Text className="text-white font-semibold mb-2">Extra Benefits Gained:</Text>
                  <Text className="text-emerald-100">
                    +KES {improvement.returns.toLocaleString()} additional returns per year • 
                    100% transparent records • Global community access • Smart contract security
                  </Text>
                </div>
              </div>
            </Card>
          )}
        </div>
      )}
    </div>
  );
};

export default DemoRealWorldIntegration;
