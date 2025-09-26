import React, { useState, useEffect } from 'react';
import { Card, Title, AreaChart, BarChart, DonutChart, Metric, Text, Grid, Tab, TabList, Badge, Flex, Button } from '@tremor/react';
import { TrendingUp, Zap, Target, Award, RefreshCw } from 'lucide-react';

const CurveYieldDashboard = ({ groupId }) => {
  const [yieldData, setYieldData] = useState({
    totalPrincipal: 0,
    totalYield: 0,
    currentAPY: 0,
    totalValue: 0,
    activeStrategy: null,
    yieldHistory: [],
    strategyPerformance: []
  });

  const [isHarvesting, setIsHarvesting] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    // Simulate real-time yield data for hackathon demo
    const mockYieldData = {
      totalPrincipal: 250000, // ₦250,000 in USDC equivalent
      totalYield: 18750, // 7.5% yield accumulated
      currentAPY: 8.4, // Current APY through Curve pools
      totalValue: 268750,
      activeStrategy: {
        name: "Curve 3Pool Strategy",
        pool: "DAI/USDC/USDT",
        allocation: 70,
        risk: "Low",
        apy: 8.4
      },
      yieldHistory: [
        { date: '2025-01', principal: 50000, yield: 0, total: 50000 },
        { date: '2025-02', principal: 100000, yield: 650, total: 100650 },
        { date: '2025-03', principal: 150000, yield: 2100, total: 152100 },
        { date: '2025-04', principal: 200000, yield: 4800, total: 204800 },
        { date: '2025-05', principal: 250000, yield: 8900, total: 258900 },
        { date: '2025-06', principal: 250000, yield: 18750, total: 268750 },
      ],
      strategyPerformance: [
        { 
          strategy: "Curve 3Pool", 
          apy: 8.4, 
          tvl: 2100000000, 
          allocation: 70,
          risk: "Low",
          color: "emerald"
        },
        { 
          strategy: "Curve FRAX", 
          apy: 9.1, 
          tvl: 800000000, 
          allocation: 30,
          risk: "Medium",
          color: "blue"
        }
      ]
    };

    setYieldData(mockYieldData);

    // Simulate real-time updates every 10 seconds for demo
    const interval = setInterval(() => {
      setYieldData(prev => ({
        ...prev,
        totalYield: prev.totalYield + Math.random() * 50, // Small yield increments
        currentAPY: 8.2 + Math.random() * 0.4, // APY fluctuation
      }));
    }, 10000);

    return () => clearInterval(interval);
  }, [groupId]);

  const harvestYield = async () => {
    setIsHarvesting(true);
    
    // Simulate harvest transaction for demo
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Update yield data after harvest
    setYieldData(prev => ({
      ...prev,
      totalYield: 0, // Reset after harvest
      yieldHistory: [...prev.yieldHistory, {
        date: 'Harvest',
        principal: prev.totalPrincipal,
        yield: prev.totalYield,
        total: prev.totalValue
      }]
    }));
    
    setIsHarvesting(false);
  };

  return (
    <div className="space-y-6">
      {/* Header with Curve Integration Badge */}
      <div className="flex justify-between items-center">
        <div>
          <Title className="text-2xl font-bold">DeFi Yield Dashboard</Title>
          <Text className="text-gray-600">Powered by Curve Finance Integration</Text>
        </div>
        <div className="flex space-x-2">
          <Badge size="lg" color="emerald" className="flex items-center space-x-1">
            <Zap size={16} />
            <span>Curve Pools Active</span>
          </Badge>
          <Button 
            variant="primary" 
            size="sm"
            onClick={harvestYield}
            loading={isHarvesting}
            icon={RefreshCw}
          >
            {isHarvesting ? 'Harvesting...' : 'Harvest Yield'}
          </Button>
        </div>
      </div>

      {/* Key Metrics Cards */}
      <Grid numItems={1} numItemsSm={2} numItemsLg={4} className="gap-6">
        <Card decoration="left" decorationColor="blue">
          <Text>Total Principal Staked</Text>
          <Metric className="text-blue-600">
            ₦{yieldData.totalPrincipal.toLocaleString()}
          </Metric>
          <Text className="text-sm text-gray-500">
            Across {yieldData.strategyPerformance.length} Curve pools
          </Text>
        </Card>

        <Card decoration="left" decorationColor="emerald">
          <Text>Total Yield Earned</Text>
          <Metric className="text-emerald-600">
            ₦{Math.round(yieldData.totalYield).toLocaleString()}
          </Metric>
          <Flex className="mt-1">
            <TrendingUp className="text-emerald-500" size={16} />
            <Text className="text-emerald-600 text-sm">
              +{((yieldData.totalYield / yieldData.totalPrincipal) * 100).toFixed(2)}%
            </Text>
          </Flex>
        </Card>

        <Card decoration="left" decorationColor="violet">
          <Text>Current APY</Text>
          <Metric className="text-violet-600">
            {yieldData.currentAPY.toFixed(1)}%
          </Metric>
          <Text className="text-sm text-gray-500">
            vs 0.1% traditional savings
          </Text>
        </Card>

        <Card decoration="left" decorationColor="orange">
          <Text>Total Portfolio Value</Text>
          <Metric className="text-orange-600">
            ₦{Math.round(yieldData.totalValue).toLocaleString()}
          </Metric>
          <Flex className="mt-1">
            <Award className="text-orange-500" size={16} />
            <Text className="text-orange-600 text-sm">
              {((yieldData.totalValue - yieldData.totalPrincipal) / yieldData.totalPrincipal * 100).toFixed(1)}% gain
            </Text>
          </Flex>
        </Card>
      </Grid>

      {/* Tab Navigation */}
      <TabList
        defaultValue={activeTab}
        onValueChange={setActiveTab}
        className="mt-6"
      >
        <Tab value="overview" text="Yield Overview" />
        <Tab value="strategies" text="Active Strategies" />
        <Tab value="history" text="Performance History" />
        <Tab value="analytics" text="Pool Analytics" />
      </TabList>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <Grid numItems={1} numItemsLg={2} className="gap-6 mt-6">
          <Card>
            <Title>Yield Generation Over Time</Title>
            <AreaChart
              className="mt-4 h-72"
              data={yieldData.yieldHistory}
              index="date"
              categories={["principal", "yield", "total"]}
              colors={["blue", "emerald", "violet"]}
              valueFormatter={(value) => `₦${value.toLocaleString()}`}
              showAnimation={true}
            />
          </Card>

          <Card>
            <Title>Current Strategy Allocation</Title>
            <DonutChart
              className="mt-4 h-72"
              data={yieldData.strategyPerformance}
              category="allocation"
              index="strategy"
              colors={["emerald", "blue"]}
              valueFormatter={(value) => `${value}%`}
              showAnimation={true}
            />
            <div className="mt-4 space-y-2">
              {yieldData.strategyPerformance.map((strategy, index) => (
                <div key={index} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                  <div className="flex items-center space-x-2">
                    <div className={`w-3 h-3 rounded bg-${strategy.color}-500`}></div>
                    <Text className="font-medium">{strategy.strategy}</Text>
                  </div>
                  <div className="text-right">
                    <Text className="text-sm font-semibold">{strategy.apy}% APY</Text>
                    <Text className="text-xs text-gray-500">{strategy.allocation}% allocated</Text>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </Grid>
      )}

      {activeTab === 'strategies' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          {yieldData.strategyPerformance.map((strategy, index) => (
            <Card key={index} className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <Title className="text-lg">{strategy.strategy}</Title>
                  <Text className="text-gray-600">Pool TVL: ${(strategy.tvl / 1000000000).toFixed(1)}B</Text>
                </div>
                <Badge color={strategy.risk === 'Low' ? 'emerald' : 'yellow'} size="sm">
                  {strategy.risk} Risk
                </Badge>
              </div>
              
              <div className="space-y-3">
                <div className="flex justify-between">
                  <Text>Current APY</Text>
                  <Text className="font-semibold text-emerald-600">{strategy.apy}%</Text>
                </div>
                <div className="flex justify-between">
                  <Text>Allocation</Text>
                  <Text className="font-semibold">{strategy.allocation}%</Text>
                </div>
                <div className="flex justify-between">
                  <Text>Strategy Type</Text>
                  <Text className="font-semibold">Stablecoin Pool</Text>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t">
                <div className="flex justify-between items-center">
                  <Text className="text-sm">Performance</Text>
                  <div className="flex items-center space-x-1">
                    <TrendingUp className="text-emerald-500" size={14} />
                    <Text className="text-emerald-600 text-sm font-semibold">+{strategy.apy}%</Text>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {activeTab === 'history' && (
        <Card className="mt-6">
          <Title>Historical Performance Analysis</Title>
          <BarChart
            className="mt-4 h-80"
            data={yieldData.yieldHistory}
            index="date"
            categories={["yield"]}
            colors={["emerald"]}
            valueFormatter={(value) => `₦${value.toLocaleString()}`}
            showAnimation={true}
          />
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="text-center p-3 bg-emerald-50 rounded">
              <Text className="text-emerald-600 font-semibold text-lg">
                ₦{Math.round(yieldData.totalYield).toLocaleString()}
              </Text>
              <Text className="text-sm text-gray-600">Total Yield Generated</Text>
            </div>
            <div className="text-center p-3 bg-blue-50 rounded">
              <Text className="text-blue-600 font-semibold text-lg">
                {yieldData.currentAPY.toFixed(1)}%
              </Text>
              <Text className="text-sm text-gray-600">Average APY</Text>
            </div>
            <div className="text-center p-3 bg-violet-50 rounded">
              <Text className="text-violet-600 font-semibold text-lg">
                6 months
              </Text>
              <Text className="text-sm text-gray-600">Active Duration</Text>
            </div>
          </div>
        </Card>
      )}

      {activeTab === 'analytics' && (
        <div className="mt-6 space-y-6">
          <Card>
            <Title>Curve Pool Analytics Comparison</Title>
            <div className="mt-4 overflow-x-auto">
              <table className="min-w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-2">Pool Name</th>
                    <th className="text-left py-2">APY</th>
                    <th className="text-left py-2">TVL</th>
                    <th className="text-left py-2">Volume (24h)</th>
                    <th className="text-left py-2">Our Allocation</th>
                    <th className="text-left py-2">Performance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  <tr>
                    <td className="py-3">
                      <div>
                        <Text className="font-semibold">3Pool</Text>
                        <Text className="text-sm text-gray-500">DAI/USDC/USDT</Text>
                      </div>
                    </td>
                    <td className="py-3">
                      <Text className="font-semibold text-emerald-600">8.4%</Text>
                    </td>
                    <td className="py-3">
                      <Text>$2.1B</Text>
                    </td>
                    <td className="py-3">
                      <Text>$45M</Text>
                    </td>
                    <td className="py-3">
                      <Badge color="emerald" size="sm">70%</Badge>
                    </td>
                    <td className="py-3">
                      <div className="flex items-center space-x-1">
                        <TrendingUp className="text-emerald-500" size={14} />
                        <Text className="text-emerald-600 text-sm">+12.3%</Text>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3">
                      <div>
                        <Text className="font-semibold">FRAX Pool</Text>
                        <Text className="text-sm text-gray-500">FRAX/USDC</Text>
                      </div>
                    </td>
                    <td className="py-3">
                      <Text className="font-semibold text-blue-600">9.1%</Text>
                    </td>
                    <td className="py-3">
                      <Text>$800M</Text>
                    </td>
                    <td className="py-3">
                      <Text>$12M</Text>
                    </td>
                    <td className="py-3">
                      <Badge color="blue" size="sm">30%</Badge>
                    </td>
                    <td className="py-3">
                      <div className="flex items-center space-x-1">
                        <TrendingUp className="text-blue-500" size={14} />
                        <Text className="text-blue-600 text-sm">+15.7%</Text>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <Title>Risk Metrics</Title>
              <div className="mt-4 space-y-3">
                <div className="flex justify-between">
                  <Text>Portfolio Volatility</Text>
                  <Text className="font-semibold text-emerald-600">2.1%</Text>
                </div>
                <div className="flex justify-between">
                  <Text>Max Drawdown</Text>
                  <Text className="font-semibold text-yellow-600">-0.8%</Text>
                </div>
                <div className="flex justify-between">
                  <Text>Sharpe Ratio</Text>
                  <Text className="font-semibold text-blue-600">4.2</Text>
                </div>
                <div className="flex justify-between">
                  <Text>Liquidity Score</Text>
                  <Text className="font-semibold text-emerald-600">A+</Text>
                </div>
              </div>
            </Card>

            <Card>
              <Title>Strategy Recommendations</Title>
              <div className="mt-4 space-y-3">
                <div className="p-3 bg-emerald-50 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <Target className="text-emerald-600" size={16} />
                    <Text className="font-semibold text-emerald-800">Optimal Allocation</Text>
                  </div>
                  <Text className="text-sm text-emerald-700 mt-1">
                    Consider increasing FRAX pool allocation to 40% for higher yield
                  </Text>
                </div>
                <div className="p-3 bg-blue-50 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <Zap className="text-blue-600" size={16} />
                    <Text className="font-semibold text-blue-800">Yield Opportunity</Text>
                  </div>
                  <Text className="text-sm text-blue-700 mt-1">
                    New Curve metapool available with 11.2% APY
                  </Text>
                </div>
              </div>
            </Card>
          </div>
        </div>
      )}

      {/* Live Updates Footer */}
      <Card className="bg-gradient-to-r from-blue-50 to-emerald-50 border-dashed">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
            <Text className="text-sm font-medium">Live Curve Pool Integration</Text>
          </div>
          <Text className="text-xs text-gray-500">
            Last updated: {new Date().toLocaleTimeString()}
          </Text>
        </div>
      </Card>
    </div>
  );
};

export default CurveYieldDashboard;
