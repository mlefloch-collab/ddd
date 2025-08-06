
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Settings, 
  History, 
  TrendingUp, 
  Globe, 
  Shield,
  DollarSign,
  Target,
  CheckCircle,
  Edit,
  Save,
  RotateCcw,
  GitBranch,
  Eye,
  AlertTriangle
} from 'lucide-react';

export const IPSManagement = () => {
  const [activeTab, setActiveTab] = useState('configuration');
  const [isEditingStrategy, setIsEditingStrategy] = useState(false);

  // Strategy Configuration Data
  const [strategyConfig, setStrategyConfig] = useState({
    assetAllocations: {
      'Private Equity': { target: 25, subAssets: ['Growth Equity', 'Venture Capital', 'Buyouts'] },
      'Real Estate': { target: 20, subAssets: ['Core', 'Value-Add', 'Opportunistic'] },
      'Fixed Income': { target: 15, subAssets: ['Government', 'Corporate', 'High Yield'] },
      'Infrastructure': { target: 10, subAssets: ['Core', 'Core Plus', 'Opportunistic'] },
      'Hedge Funds': { target: 30, subAssets: ['Equity Long/Short', 'Event Driven', 'Macro'] }
    },
    riskParameters: {
      maxLeverage: 2.0,
      concentrationLimit: 5,
      volatilityTarget: { min: 12, max: 15 },
      maxDrawdown: 20,
      liquidityRequirement: 15
    },
    sectorPreferences: {
      preferred: ['Technology', 'Healthcare', 'Financial Services'],
      excluded: ['Tobacco', 'Weapons', 'Gambling']
    },
    returnTargets: {
      targetIRR: { min: 12, max: 18 },
      targetMOIC: { min: 2.0, max: 3.5 },
      timeHorizon: '5-7 years'
    },
    geographicAllocation: {
      'North America': 60,
      'Europe': 25,
      'Asia-Pacific': 10,
      'Emerging Markets': 5
    }
  });

  // Version History
  const versionHistory = [
    {
      version: 'v2.1',
      date: '2024-01-18',
      author: 'John Smith',
      status: 'current',
      changes: ['Updated PE allocation from 20% to 25%', 'Added ESG constraints']
    },
    {
      version: 'v2.0',
      date: '2024-01-01',
      author: 'Sarah Johnson',
      status: 'archived',
      changes: ['Major revision for 2024 strategy', 'New sector preferences']
    },
    {
      version: 'v1.9',
      date: '2023-12-15',
      author: 'Mike Chen',
      status: 'archived',
      changes: ['Risk parameter adjustments', 'Geographic rebalancing']
    }
  ];

  // Sourcing Progress Data
  const sourcingProgress = {
    totalDeals: 45,
    alignedDeals: 38,
    alignmentRate: 84,
    byAssetClass: {
      'Private Equity': { pipeline: 12, target: 15, progress: 80 },
      'Real Estate': { pipeline: 8, target: 10, progress: 80 },
      'Fixed Income': { pipeline: 6, target: 8, progress: 75 },
      'Infrastructure': { pipeline: 4, target: 5, progress: 80 },
      'Hedge Funds': { pipeline: 15, target: 12, progress: 125 }
    },
    sectorAlignment: {
      preferred: 28,
      excluded: 2,
      neutral: 15
    }
  };

  const getProgressColor = (current: number, target: number) => {
    const ratio = current / target;
    if (ratio < 0.8) return 'bg-red-500';
    if (ratio < 0.95) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-slate-900">Strategy Parameter Configuration</h1>
        <div className="flex space-x-2">
          <Button variant="outline" onClick={() => setIsEditingStrategy(!isEditingStrategy)}>
            <Edit className="h-4 w-4 mr-2" />
            {isEditingStrategy ? 'Cancel Edit' : 'Edit Strategy'}
          </Button>
          {isEditingStrategy && (
            <Button>
              <Save className="h-4 w-4 mr-2" />
              Save Changes
            </Button>
          )}
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="configuration">Strategy Configuration</TabsTrigger>
          <TabsTrigger value="versions">Version History</TabsTrigger>
          <TabsTrigger value="tracking">Sourcing Progress</TabsTrigger>
          <TabsTrigger value="integration">System Integration</TabsTrigger>
        </TabsList>

        <TabsContent value="configuration" className="space-y-6">
          {/* Asset Allocation Configuration */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Target className="h-5 w-5 mr-2" />
                Asset Class Allocations
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {Object.entries(strategyConfig.assetAllocations).map(([assetClass, config]) => (
                <div key={assetClass} className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-medium">{assetClass}</h4>
                    <div className="flex items-center space-x-2">
                      <Label htmlFor={`${assetClass}-target`}>Target %:</Label>
                      <Input
                        id={`${assetClass}-target`}
                        type="number"
                        value={config.target}
                        disabled={!isEditingStrategy}
                        className="w-20"
                      />
                    </div>
                  </div>
                  <div>
                    <Label className="text-sm text-slate-600">Sub-Asset Classes:</Label>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {config.subAssets.map((subAsset, index) => (
                        <Badge key={index} variant="outline">{subAsset}</Badge>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Risk Parameters */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Shield className="h-5 w-5 mr-2" />
                Risk Parameters
              </CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <Label htmlFor="max-leverage">Maximum Leverage</Label>
                  <Input
                    id="max-leverage"
                    type="number"
                    step="0.1"
                    value={strategyConfig.riskParameters.maxLeverage}
                    disabled={!isEditingStrategy}
                  />
                </div>
                <div>
                  <Label htmlFor="concentration-limit">Concentration Limit (%)</Label>
                  <Input
                    id="concentration-limit"
                    type="number"
                    value={strategyConfig.riskParameters.concentrationLimit}
                    disabled={!isEditingStrategy}
                  />
                </div>
                <div>
                  <Label htmlFor="max-drawdown">Maximum Drawdown (%)</Label>
                  <Input
                    id="max-drawdown"
                    type="number"
                    value={strategyConfig.riskParameters.maxDrawdown}
                    disabled={!isEditingStrategy}
                  />
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <Label>Volatility Target Range (%)</Label>
                  <div className="flex items-center space-x-2">
                    <Input
                      type="number"
                      value={strategyConfig.riskParameters.volatilityTarget.min}
                      disabled={!isEditingStrategy}
                      className="w-24"
                    />
                    <span>to</span>
                    <Input
                      type="number"
                      value={strategyConfig.riskParameters.volatilityTarget.max}
                      disabled={!isEditingStrategy}
                      className="w-24"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="liquidity-req">Liquidity Requirement (%)</Label>
                  <Input
                    id="liquidity-req"
                    type="number"
                    value={strategyConfig.riskParameters.liquidityRequirement}
                    disabled={!isEditingStrategy}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Sector Preferences & Return Targets */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Sector Preferences</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label className="text-green-600 font-medium">Preferred Sectors</Label>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {strategyConfig.sectorPreferences.preferred.map((sector, index) => (
                      <Badge key={index} className="bg-green-100 text-green-800">{sector}</Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <Label className="text-red-600 font-medium">Excluded Sectors</Label>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {strategyConfig.sectorPreferences.excluded.map((sector, index) => (
                      <Badge key={index} className="bg-red-100 text-red-800">{sector}</Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <DollarSign className="h-5 w-5 mr-2" />
                  Return Targets
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>Target IRR Range (%)</Label>
                  <div className="flex items-center space-x-2">
                    <Input
                      type="number"
                      value={strategyConfig.returnTargets.targetIRR.min}
                      disabled={!isEditingStrategy}
                      className="w-24"
                    />
                    <span>to</span>
                    <Input
                      type="number"
                      value={strategyConfig.returnTargets.targetIRR.max}
                      disabled={!isEditingStrategy}
                      className="w-24"
                    />
                  </div>
                </div>
                <div>
                  <Label>Target MOIC Range</Label>
                  <div className="flex items-center space-x-2">
                    <Input
                      type="number"
                      step="0.1"
                      value={strategyConfig.returnTargets.targetMOIC.min}
                      disabled={!isEditingStrategy}
                      className="w-24"
                    />
                    <span>to</span>
                    <Input
                      type="number"
                      step="0.1"
                      value={strategyConfig.returnTargets.targetMOIC.max}
                      disabled={!isEditingStrategy}
                      className="w-24"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="time-horizon">Time Horizon</Label>
                  <Input
                    id="time-horizon"
                    value={strategyConfig.returnTargets.timeHorizon}
                    disabled={!isEditingStrategy}
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="versions" className="space-y-6">
          {/* Strategy Version History */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <History className="h-5 w-5 mr-2" />
                Strategy Version History
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {versionHistory.map((version, index) => (
                  <div key={index} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-4">
                        <div>
                          <div className="flex items-center space-x-2">
                            <GitBranch className="h-4 w-4" />
                            <span className="font-medium">{version.version}</span>
                            {version.status === 'current' && (
                              <Badge className="bg-blue-100 text-blue-800">Current</Badge>
                            )}
                          </div>
                          <p className="text-sm text-slate-600">
                            By {version.author} on {version.date}
                          </p>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4 mr-1" />
                          View
                        </Button>
                        {version.status !== 'current' && (
                          <Button variant="outline" size="sm">
                            <RotateCcw className="h-4 w-4 mr-1" />
                            Revert
                          </Button>
                        )}
                      </div>
                    </div>
                    <div>
                      <Label className="text-sm font-medium">Changes:</Label>
                      <ul className="mt-1 space-y-1">
                        {version.changes.map((change, changeIndex) => (
                          <li key={changeIndex} className="text-sm text-slate-600">
                            • {change}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="tracking" className="space-y-6">
          {/* Sourcing Progress Overview */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <TrendingUp className="h-5 w-5 mr-2" />
                Sourcing Progress Against Strategy
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">{sourcingProgress.totalDeals}</div>
                  <div className="text-sm text-slate-600">Total Deals</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">{sourcingProgress.alignedDeals}</div>
                  <div className="text-sm text-slate-600">Aligned Deals</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600">{sourcingProgress.alignmentRate}%</div>
                  <div className="text-sm text-slate-600">Alignment Rate</div>
                </div>
              </div>
              
              <div className="space-y-4">
                <h4 className="font-medium">Progress by Asset Class</h4>
                {Object.entries(sourcingProgress.byAssetClass).map(([assetClass, data]) => (
                  <div key={assetClass} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">{assetClass}</span>
                      <div className="text-right">
                        <div className="text-sm font-medium">{data.pipeline} / {data.target} deals</div>
                        <div className="text-xs text-slate-600">{data.progress}% of target</div>
                      </div>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${getProgressColor(data.progress, 100)}`}
                        style={{ width: `${Math.min(data.progress, 100)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Sector Alignment */}
          <Card>
            <CardHeader>
              <CardTitle>Sector Alignment Analysis</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">{sourcingProgress.sectorAlignment.preferred}</div>
                  <div className="text-sm text-slate-600">Preferred Sectors</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-slate-600">{sourcingProgress.sectorAlignment.neutral}</div>
                  <div className="text-sm text-slate-600">Neutral Sectors</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-red-600">{sourcingProgress.sectorAlignment.excluded}</div>
                  <div className="text-sm text-slate-600">Excluded Sectors</div>
                </div>
              </div>
              {sourcingProgress.sectorAlignment.excluded > 0 && (
                <div className="mt-4 p-3 bg-red-50 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <AlertTriangle className="h-4 w-4 text-red-600" />
                    <span className="text-sm text-red-800 font-medium">
                      Warning: {sourcingProgress.sectorAlignment.excluded} deals in excluded sectors detected
                    </span>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="integration" className="space-y-6">
          {/* System Integration Status */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Settings className="h-5 w-5 mr-2" />
                Strategy Dissemination & Integration
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">IPS Aggregator Agent</span>
                    <Badge className="bg-green-100 text-green-800">Active</Badge>
                  </div>
                  <p className="text-sm text-slate-600">
                    Strategy parameters successfully integrated for overall firm strategy calculation
                  </p>
                </div>
                
                <div className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">Fit Scoring Agent</span>
                    <Badge className="bg-green-100 text-green-800">Active</Badge>
                  </div>
                  <p className="text-sm text-slate-600">
                    Deal alignment scoring using current strategy parameters
                  </p>
                </div>
                
                <div className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">Deal Sourcing Engine</span>
                    <Badge className="bg-green-100 text-green-800">Active</Badge>
                  </div>
                  <p className="text-sm text-slate-600">
                    Prioritizing opportunities based on strategic alignment
                  </p>
                </div>
                
                <div className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">Risk Monitoring</span>
                    <Badge className="bg-green-100 text-green-800">Active</Badge>
                  </div>
                  <p className="text-sm text-slate-600">
                    Real-time monitoring against defined risk parameters
                  </p>
                </div>
              </div>
              
              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <h4 className="font-medium mb-2">Integration Health</h4>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Last Strategy Update Propagated:</span>
                  <span className="text-sm font-medium">2024-01-18 10:32 AM</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Systems Synchronized:</span>
                  <span className="text-sm font-medium text-green-600">4/4 Systems</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};
