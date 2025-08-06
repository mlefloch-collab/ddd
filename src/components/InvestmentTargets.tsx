import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { InvestmentTargetWizard } from '@/components/InvestmentTargetWizard';
import { OpportunitiesTab } from '@/components/OpportunitiesTab';
import { InvestmentTargetReviewModal } from '@/components/InvestmentTargetReviewModal';
import { toast } from 'sonner';
import { 
  Target, 
  Plus, 
  TrendingUp, 
  DollarSign, 
  Calendar, 
  BarChart3, 
  CheckCircle,
  AlertCircle,
  Clock,
  RefreshCw,
  Search,
  FileText,
  ExternalLink,
  Eye,
  Send,
  XCircle,
  Archive
} from 'lucide-react';

export const InvestmentTargets = () => {
  const navigate = useNavigate();
  const [selectedTarget, setSelectedTarget] = useState(null);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showArchived, setShowArchived] = useState(false);
  const [reviewTarget, setReviewTarget] = useState(null);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);

  // Mock data for investment targets
  const [targets, setTargets] = useState([
    {
      id: 'IT-2025-001',
      name: 'European Growth Equity',
      description: 'Mid-market growth companies in Europe with strong ESG credentials',
      status: 'Active',
      createdBy: 'sarah.wilson@company.com',
      createdDate: '2024-12-15',
      validatedDate: '2025-01-10',
      targetAllocation: 250000000,
      currentAllocation: 185000000,
      numberOfOpportunities: 12,
      pipelineInvestments: 8,
      approvedInvestments: 4,
      expectedReturn: null, // Will be calculated
      riskLevel: 'Medium',
      timeHorizon: '5-7 years',
      investmentType: ['Fund', 'Co-Investment'],
      details: {
        strategy: 'Focus on established companies with proven business models and strong management teams looking to expand across European markets.',
        assetClasses: [
          { name: 'Private Equity', allocation: '70%', targetReturn: '12-15%' },
          { name: 'Growth Capital', allocation: '25%', targetReturn: '15-18%' },
          { name: 'Private Credit', allocation: '5%', targetReturn: '8-12%' }
        ],
        criteria: [
          'Revenue between €50M - €500M',
          'EBITDA margins >15%',
          'Strong ESG scores',
          'Market-leading positions',
          'Experienced management teams'
        ],
        sectors: ['Technology', 'Healthcare', 'Financial Services', 'Consumer Goods'],
        geography: ['Germany', 'France', 'UK', 'Netherlands', 'Nordic countries'],
        riskFactors: [
          'Market volatility in European markets',
          'Regulatory changes affecting target sectors',
          'Currency fluctuation risks',
          'Economic downturn impact'
        ]
      }
    },
    {
      id: 'IT-2025-002',
      name: 'Asia-Pacific Technology Growth',
      description: 'Late-stage technology companies across Asia-Pacific with proven business models',
      status: 'Under Review',
      createdBy: 'john.mitchell@company.com',
      createdDate: '2025-01-20',
      validatedDate: null,
      targetAllocation: 300000000,
      currentAllocation: 0,
      numberOfOpportunities: 7,
      pipelineInvestments: 5,
      approvedInvestments: 2,
      expectedReturn: null, // Will be calculated
      riskLevel: 'Medium-High',
      timeHorizon: '5-7 years',
      investmentType: ['Fund', 'Direct Investment'],
      needsValidation: true,
      details: {
        strategy: 'This investment target focuses on growth-stage technology companies across Asia-Pacific markets, targeting businesses with strong fundamentals, scalable platforms, and clear paths to market leadership. Our strategy emphasizes companies with recurring revenue models, strong unit economics, and experienced management teams capable of executing regional expansion plans.',
        assetClasses: [
          { name: 'Growth Equity', allocation: '70%', targetReturn: '18-22%' },
          { name: 'Late-Stage Venture', allocation: '25%', targetReturn: '20-28%' },
          { name: 'Growth Credit', allocation: '5%', targetReturn: '12-15%' }
        ],
        criteria: [
          'Revenue above $20M with >30% YoY growth',
          'Strong unit economics and path to profitability',
          'Defensible market position in large addressable markets',
          'Experienced management teams with regional expertise',
          'Clear expansion strategy across Asia-Pacific'
        ],
        sectors: ['Fintech', 'E-commerce', 'SaaS', 'Digital Health', 'EdTech'],
        geography: ['Singapore', 'Australia', 'Japan', 'South Korea', 'Hong Kong'],
        riskFactors: [
          'Regulatory changes in target markets',
          'Currency fluctuation across multiple markets',
          'Geopolitical tensions affecting trade',
          'Competition from global technology giants'
        ]
      }
    },
    {
      id: 'IT-2025-003',
      name: 'Emerging Market Opportunities',
      description: 'High-growth companies in emerging markets with global expansion potential',
      status: 'Draft',
      createdBy: 'maria.garcia@company.com',
      createdDate: '2025-01-25',
      validatedDate: null,
      targetAllocation: 150000000,
      currentAllocation: 0,
      numberOfOpportunities: 3,
      pipelineInvestments: 3,
      approvedInvestments: 0,
      expectedReturn: null, // Will be calculated
      riskLevel: 'High',
      timeHorizon: '3-5 years',
      investmentType: ['All'],
      details: {
        strategy: 'Target high-growth companies in emerging markets that can benefit from local market expansion and have potential for global scaling.',
        assetClasses: [
          { name: 'Venture Capital', allocation: '60%', targetReturn: '20-25%' },
          { name: 'Growth Equity', allocation: '30%', targetReturn: '18-22%' },
          { name: 'Private Credit', allocation: '10%', targetReturn: '15-20%' }
        ],
        criteria: [
          'Strong local market position',
          'Scalable business model',
          'Experienced local management',
          'Clear path to profitability',
          'Strong unit economics'
        ],
        sectors: ['Fintech', 'E-commerce', 'Healthcare', 'Education Technology'],
        geography: ['Southeast Asia', 'Latin America', 'Eastern Europe', 'Africa'],
        riskFactors: [
          'Political and economic instability',
          'Currency devaluation risks',
          'Regulatory uncertainty',
          'Market liquidity constraints',
          'Operational challenges'
        ]
      }
    },
    {
      id: 'IT-2025-006',
      name: 'Global Healthcare Technology Growth',
      description: 'AI-powered healthcare platforms and digital transformation companies driving innovation across global markets',
      status: 'Active',
      createdBy: 'alex.chen@company.com',
      createdDate: '2025-01-25',
      validatedDate: '2025-01-25',
      targetAllocation: 200000000,
      currentAllocation: 0,
      numberOfOpportunities: 3,
      pipelineInvestments: 2,
      approvedInvestments: 1,
      expectedReturn: null, // Will be calculated
      riskLevel: 'Medium',
      timeHorizon: '5-7 years',
      investmentType: ['Fund', 'Co-Investment', 'Direct Investment'],
      details: {
        strategy: 'This investment strategy focuses on AI-powered healthcare platforms and digital transformation companies driving innovation across global markets. We target companies with proprietary technology, strong network effects, and clear regulatory pathways.',
        assetClasses: [
          { name: 'Growth Equity', allocation: '60%', targetReturn: '18-25%' },
          { name: 'Venture Capital', allocation: '30%', targetReturn: '25-35%' },
          { name: 'Private Credit', allocation: '10%', targetReturn: '12-15%' }
        ],
        criteria: [
          'Strong management team with proven track record',
          'Sustainable competitive advantages',
          'Clear path to profitability and growth',
          'ESG compliance and positive impact metrics',
          'Appropriate valuation relative to growth potential'
        ],
        sectors: ['Healthcare Technology', 'AI/ML', 'Digital Health', 'Telemedicine', 'Health Data Analytics'],
        geography: ['North America', 'Europe', 'Asia-Pacific'],
        riskFactors: [
          'Market volatility and economic cycles',
          'Regulatory changes in target sectors',
          'Currency fluctuation risks',
          'Technology disruption risks',
          'Liquidity constraints in market downturns'
        ]
      }
    },
    {
      id: 'IT-2025-004',
      name: 'Legacy Infrastructure Fund',
      description: 'Traditional infrastructure investments focused on mature markets',
      status: 'Archived',
      createdBy: 'retired.user@company.com',
      createdDate: '2023-05-15',
      validatedDate: '2023-06-01',
      targetAllocation: 100000000,
      currentAllocation: 100000000,
      numberOfOpportunities: 2,
      pipelineInvestments: 0,
      approvedInvestments: 2,
      expectedReturn: '8-10%',
      riskLevel: 'Low',
      timeHorizon: '10+ years',
      investmentType: ['Fund'],
      details: {
        strategy: 'Conservative infrastructure investments in developed markets with stable returns.',
        assetClasses: [
          { name: 'Infrastructure', allocation: '100%', targetReturn: '8-10%' }
        ],
        criteria: ['Stable cash flows', 'Long-term contracts'],
        sectors: ['Infrastructure', 'Utilities'],
        geography: ['North America', 'Europe'],
        riskFactors: ['Regulatory changes', 'Interest rate risk']
      }
    },
    {
      id: 'IT-2025-005',
      name: 'High-Risk Venture Capital',
      description: 'Early-stage venture capital investments with high volatility',
      status: 'Rejected',
      createdBy: 'risk.analyst@company.com',
      createdDate: '2025-01-10',
      validatedDate: null,
      targetAllocation: 50000000,
      currentAllocation: 0,
      numberOfOpportunities: 0,
      pipelineInvestments: 0,
      approvedInvestments: 0,
      expectedReturn: '25-40%',
      riskLevel: 'Very High',
      timeHorizon: '3-5 years',
      investmentType: ['Venture Capital'],
      details: {
        strategy: 'High-risk, high-reward venture capital investments in emerging technologies.',
        assetClasses: [
          { name: 'Early-Stage VC', allocation: '100%', targetReturn: '25-40%' }
        ],
        criteria: ['Disruptive technology', 'Strong founding team'],
        sectors: ['Emerging Tech', 'AI', 'Blockchain'],
        geography: ['Global'],
        riskFactors: ['Technology risk', 'Market risk', 'Execution risk']
      }
    }
  ]);

  const handleStatusChange = (targetId: string, newStatus: string) => {
    setTargets(prev => 
      prev.map(target => 
        target.id === targetId 
          ? { ...target, status: newStatus, validatedDate: newStatus === 'Active' ? new Date().toISOString().split('T')[0] : target.validatedDate }
          : target
      )
    );
  };

  const handleArchiveTarget = (targetId: string) => {
    setTargets(prev => 
      prev.map(target => 
        target.id === targetId 
          ? { ...target, status: 'Archived' }
          : target
      )
    );
    toast.success('Investment target has been archived.');
  };

  const handleTargetUpdate = (updatedTarget: any) => {
    setTargets(prev => 
      prev.map(target => 
        target.id === updatedTarget.id 
          ? { ...target, ...updatedTarget }
          : target
      )
    );
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      'Draft': { color: 'bg-yellow-100 text-yellow-800', icon: Clock },
      'Under Review': { color: 'bg-blue-100 text-blue-800', icon: RefreshCw },
      'Active': { color: 'bg-green-100 text-green-800', icon: CheckCircle },
      'Archived': { color: 'bg-gray-100 text-gray-800', icon: Archive },
      'Rejected': { color: 'bg-red-100 text-red-800', icon: XCircle }
    };
    
    const config = statusConfig[status] || statusConfig['Draft'];
    const Icon = config.icon;
    
    return (
      <Badge className={`${config.color} flex items-center gap-1`}>
        <Icon size={12} />
        {status}
      </Badge>
    );
  };

  const filteredTargets = targets.filter(target => {
    const matchesSearch = target.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         target.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || target.status.toLowerCase().replace(' ', '-') === statusFilter;
    
    // Only show archived/rejected if the toggle is enabled
    if (!showArchived && (target.status === 'Archived' || target.status === 'Rejected')) {
      return false;
    }
    
    return matchesSearch && matchesStatus;
  });

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const calculateExpectedReturn = (assetClasses) => {
    if (!assetClasses || assetClasses.length === 0) return 'N/A';
    
    let totalWeightedReturn = 0;
    let totalAllocation = 0;
    
    assetClasses.forEach(assetClass => {
      const allocation = parseFloat(assetClass.allocation.replace('%', '')) / 100;
      const returnRange = assetClass.targetReturn.replace('%', '').split('-');
      const minReturn = parseFloat(returnRange[0]);
      const maxReturn = parseFloat(returnRange[1] || returnRange[0]);
      const medianReturn = (minReturn + maxReturn) / 2;
      
      totalWeightedReturn += allocation * medianReturn;
      totalAllocation += allocation;
    });
    
    return totalAllocation > 0 ? `${(totalWeightedReturn / totalAllocation).toFixed(1)}%` : 'N/A';
  };

  const handleValidationAction = (action, target) => {
    const targetName = target.name || target.details?.targetName;
    
    if (action === 'approve') {
      toast.success(`"${targetName}" has been approved and is now Active.`);
    } else if (action === 'reject') {
      toast.error(`"${targetName}" has been rejected.`);
    } else if (action === 'review') {
      setReviewTarget(target);
      setIsReviewModalOpen(true);
    }
  };

  const TargetCard = ({ target }) => (
    <Card className="h-full hover:shadow-lg transition-shadow flex flex-col">
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="text-lg font-semibold">{target.name}</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">{target.description}</p>
          </div>
          {getStatusBadge(target.status)}
        </div>
      </CardHeader>
      <CardContent className="pt-0 flex-1 flex flex-col">
        <div className="flex-1 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-muted-foreground">Target Allocation</p>
              <p className="font-semibold">{formatCurrency(target.targetAllocation)}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Current Allocation</p>
              <p className="font-semibold">{formatCurrency(target.currentAllocation)}</p>
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <span>Allocation Progress</span>
              <span>{Math.round((target.currentAllocation / target.targetAllocation) * 100)}%</span>
            </div>
            <Progress value={(target.currentAllocation / target.targetAllocation) * 100} className="h-2" />
          </div>

          <div className="grid grid-cols-3 gap-2 text-xs">
            <div className="text-center p-2 bg-muted rounded">
              <p className="font-semibold">{target.numberOfOpportunities}</p>
              <p className="text-muted-foreground">All</p>
            </div>
            <div className="text-center p-2 bg-muted rounded">
              <p className="font-semibold">{target.pipelineInvestments}</p>
              <p className="text-muted-foreground">Pipeline</p>
            </div>
            <div className="text-center p-2 bg-muted rounded">
              <p className="font-semibold">{target.approvedInvestments}</p>
              <p className="text-muted-foreground">Approved</p>
            </div>
          </div>

          <div className="flex justify-between items-center">
            <div className="text-xs">
              <span className="text-muted-foreground">Expected Average Return: </span>
              <span className="font-semibold text-green-600">
                {target.expectedReturn || calculateExpectedReturn(target.details?.assetClasses)}
              </span>
            </div>
          </div>
        </div>

        {/* Action Buttons - Fixed at bottom */}
        <div className="flex gap-2 pt-4 mt-auto">
          <Button
            size="sm"
            variant="outline"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedTarget(target);
            }}
            className="flex-1"
          >
            <Eye className="h-3 w-3 mr-1" />
            View
          </Button>
          
          {target.status === 'Active' && (
            <Button
              size="sm"
              variant="outline"
              onClick={(e) => {
                e.stopPropagation();
                handleArchiveTarget(target.id);
              }}
              className="flex-1"
            >
              <Archive className="h-3 w-3 mr-1" />
              Archive
            </Button>
          )}
          
          {target.status === 'Under Review' && (
            <Button
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                handleValidationAction('review', target);
              }}
              className="flex-1"
            >
              <Send className="h-3 w-3 mr-1" />
              Review
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );

  return (
    <TooltipProvider>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Investment Targets</h1>
            <p className="text-muted-foreground">Define and manage your investment strategies and allocation targets</p>
          </div>
          <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Create Investment Target
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Create New Investment Target</DialogTitle>
              </DialogHeader>
              <InvestmentTargetWizard 
                onComplete={(newTarget) => {
                  if (newTarget) {
                    setTargets(prev => [newTarget, ...prev]);
                  }
                  setIsCreateDialogOpen(false);
                  toast.success("Your new investment target has been created successfully.");
                }}
              />
            </DialogContent>
          </Dialog>
        </div>

        {/* Filters */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex gap-4 items-center">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={16} />
                  <Input
                    placeholder="Search investment targets..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Filter by Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="under-review">Under Review</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  {showArchived && (
                    <>
                      <SelectItem value="archived">Archived</SelectItem>
                      <SelectItem value="rejected">Rejected</SelectItem>
                    </>
                  )}
                </SelectContent>
              </Select>
              <div className="flex items-center space-x-2">
                <Switch
                  id="show-archived"
                  checked={showArchived}
                  onCheckedChange={setShowArchived}
                />
                <Label htmlFor="show-archived" className="text-sm">
                  Show Archived/Rejected
                </Label>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Targets Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTargets.map((target) => (
            <TargetCard key={target.id} target={target} />
          ))}
        </div>

        {filteredTargets.length === 0 && (
          <Card>
            <CardContent className="pt-6 text-center">
              <Target className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No investment targets found</h3>
              <p className="text-muted-foreground mb-4">
                {searchTerm || statusFilter !== 'all' 
                  ? 'Try adjusting your search criteria or filters'
                  : 'Create your first investment target to get started'
                }
              </p>
              {!searchTerm && statusFilter === 'all' && (
                <Button onClick={() => setIsCreateDialogOpen(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Create Investment Target
                </Button>
              )}
            </CardContent>
          </Card>
        )}

        {/* Review Modal */}
        <InvestmentTargetReviewModal
          isOpen={isReviewModalOpen}
          onClose={() => {
            setIsReviewModalOpen(false);
            setReviewTarget(null);
          }}
          target={reviewTarget}
          onStatusChange={handleStatusChange}
          onTargetUpdate={handleTargetUpdate}
        />

        {/* Target Details Modal */}
        {selectedTarget && (
          <Dialog open={!!selectedTarget} onOpenChange={() => setSelectedTarget(null)}>
            <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <DialogTitle className="text-xl">{selectedTarget.name}</DialogTitle>
                    <p className="text-muted-foreground">{selectedTarget.description}</p>
                  </div>
                  {getStatusBadge(selectedTarget.status)}
                </div>
              </DialogHeader>
              
              <Tabs value={activeTab} onValueChange={setActiveTab} className="mt-4">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="overview">Strategy Overview</TabsTrigger>
                  <TabsTrigger value="opportunities">Opportunities</TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="space-y-6 mt-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <Card>
                      <CardContent className="pt-6">
                        <div className="flex items-center gap-3">
                          <DollarSign className="h-8 w-8 text-green-600" />
                          <div>
                            <p className="text-sm text-muted-foreground">Target Allocation</p>
                            <p className="text-2xl font-bold">{formatCurrency(selectedTarget.targetAllocation)}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                    
                    <Card>
                      <CardContent className="pt-6">
                        <div className="flex items-center gap-3">
                          <TrendingUp className="h-8 w-8 text-blue-600" />
                          <div>
                            <p className="text-sm text-muted-foreground">Expected Average Return</p>
                             <p className="text-2xl font-bold">
                               {selectedTarget.expectedReturn || calculateExpectedReturn(selectedTarget.details?.assetClasses)}
                             </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                    
                    <Card>
                      <CardContent className="pt-6">
                        <div className="flex items-center gap-3">
                          <Clock className="h-8 w-8 text-purple-600" />
                          <div>
                            <p className="text-sm text-muted-foreground">Time Horizon</p>
                            <p className="text-2xl font-bold">{selectedTarget.timeHorizon}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Allocation Progress</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="flex justify-between">
                            <span>Current: {formatCurrency(selectedTarget.currentAllocation)}</span>
                            <span>{Math.round((selectedTarget.currentAllocation / selectedTarget.targetAllocation) * 100)}%</span>
                          </div>
                          <Progress value={(selectedTarget.currentAllocation / selectedTarget.targetAllocation) * 100} />
                          <p className="text-sm text-muted-foreground">
                            Remaining: {formatCurrency(selectedTarget.targetAllocation - selectedTarget.currentAllocation)}
                          </p>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Investment Summary</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="text-center p-3 bg-muted rounded">
                            <p className="text-2xl font-bold text-blue-600">{selectedTarget.pipelineInvestments}</p>
                            <p className="text-sm text-muted-foreground">Pipeline</p>
                          </div>
                          <div className="text-center p-3 bg-muted rounded">
                            <p className="text-2xl font-bold text-green-600">{selectedTarget.approvedInvestments}</p>
                            <p className="text-sm text-muted-foreground">Approved</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Investment Strategy */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Investment Strategy</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">{selectedTarget.strategy || selectedTarget.details?.strategy || 'No strategy available'}</p>
                    </CardContent>
                  </Card>

                  {/* Investment Type */}
                  {selectedTarget.investmentType && (
                    <Card>
                      <CardHeader>
                        <CardTitle>Investment Type</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="flex flex-wrap gap-2">
                          {Array.isArray(selectedTarget.investmentType) 
                            ? selectedTarget.investmentType.map((type, index) => (
                                <Badge key={index} variant="secondary">{type}</Badge>
                              ))
                            : <Badge variant="secondary">{selectedTarget.investmentType}</Badge>
                          }
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  {/* Asset Allocation & Target Returns */}
                  {(selectedTarget.assetClasses || selectedTarget.details?.assetClasses) && (
                    <Card>
                      <CardHeader>
                        <CardTitle>Asset Allocation & Target Returns</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          {(selectedTarget.assetClasses || selectedTarget.details?.assetClasses || []).map((assetClass, index) => (
                            <div key={index} className="flex justify-between items-center p-3 bg-muted rounded-lg">
                              <span className="font-medium">{assetClass.name}</span>
                              <div className="text-sm text-muted-foreground">
                                {assetClass.allocation} • {assetClass.targetReturn} IRR
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card>
                      <CardHeader>
                        <CardTitle>Target Sectors</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="flex flex-wrap gap-2">
                          {(selectedTarget.sectors || selectedTarget.details?.sectors || []).map((sector, index) => (
                            <Badge key={index} variant="secondary">{sector}</Badge>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle>Geographic Focus</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="flex flex-wrap gap-2">
                          {(selectedTarget.geography || selectedTarget.details?.geography || []).map((region, index) => (
                            <Badge key={index} variant="outline">{region}</Badge>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card>
                      <CardHeader>
                        <CardTitle>Investment Criteria</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2">
                          {(selectedTarget.investmentCriteria || selectedTarget.details?.criteria || []).map((criterion, index) => (
                            <li key={index} className="flex items-start gap-2">
                              <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                              <span className="text-sm">{criterion}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle>Risk Factors</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2">
                          {(selectedTarget.riskFactors || selectedTarget.details?.riskFactors || []).map((risk, index) => (
                            <li key={index} className="flex items-start gap-2">
                              <AlertCircle className="h-4 w-4 text-amber-600 mt-0.5 flex-shrink-0" />
                              <span className="text-sm">{risk}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>


                <TabsContent value="opportunities" className="space-y-6 mt-6">
                  <OpportunitiesTab targetId={selectedTarget.id} targetName={selectedTarget.name} />
                </TabsContent>
              </Tabs>

              {/* Validation Actions */}
              {(selectedTarget.status === 'Draft' || selectedTarget.status === 'Under Review') && (
                <div className="flex justify-end gap-2 mt-6 pt-4 border-t">
                  <Button 
                    variant="outline"
                    onClick={() => {
                      toast.success(`"${selectedTarget.name}" has been sent for validation.`);
                      setSelectedTarget(null);
                    }}
                  >
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Send for Validation
                  </Button>
                </div>
              )}
            </DialogContent>
          </Dialog>
        )}
      </div>
    </TooltipProvider>
  );
};