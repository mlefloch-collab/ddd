import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { OpportunityList } from '@/components/OpportunityList';
import { OpportunityKanban } from '@/components/OpportunityKanban';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { OpportunityForm } from '@/components/OpportunityForm';
import { OpportunityFormData } from '@/types/opportunity';
import { LayoutGrid, Kanban, Search, Plus, Target, Clock, CheckCircle, FileText, TrendingUp, X } from 'lucide-react';

// Mock data for opportunities
const mockOpportunities = [
  { id: 'OP-2025-001', status: 'Due Diligence', owner: 'Sarah Chen', investmentType: 'Growth Equity' },
  { id: 'OP-2025-002', status: 'IC Review', owner: 'Michael Chen', investmentType: 'Private Equity Fund' },
  { id: 'OP-2025-003', status: 'Sniff Test', owner: 'Lisa Wang', investmentType: 'Infrastructure Debt' },
  { id: 'OP-2025-004', status: 'Due Diligence', owner: 'David Kim', investmentType: 'Venture Capital' },
  { id: 'OP-2025-005', status: 'Pre-Screening', owner: 'Emma Rodriguez', investmentType: 'Real Estate Fund' },
  { id: 'OP-2025-006', status: 'Approved', owner: 'James Wilson', investmentType: 'Private Credit' },
  { id: 'OP-2025-007', status: 'Rejected', owner: 'Maria Garcia', investmentType: 'Infrastructure Equity' }
];

export const Opportunities: React.FC = () => {
  const location = useLocation();
  const [view, setView] = useState<'list' | 'kanban'>('list');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [assetClassFilter, setAssetClassFilter] = useState('all');
  const [ownerFilter, setOwnerFilter] = useState('all');
  const [investmentTargetFilter, setInvestmentTargetFilter] = useState('all');
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [preselectedInvestmentTarget, setPreselectedInvestmentTarget] = useState<string | null>(null);

  // Clear all filters
  const clearAllFilters = () => {
    setSearchTerm('');
    setStatusFilter('all');
    setAssetClassFilter('all');
    setOwnerFilter('all');
    setInvestmentTargetFilter('all');
  };

  // Handle navigation from Investment Targets with pre-selected filter
  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const targetFilter = searchParams.get('investmentTarget');
    if (targetFilter) {
      setInvestmentTargetFilter(targetFilter);
      setPreselectedInvestmentTarget(targetFilter);
    }
  }, [location]);

  // Mock investment targets for filter
  const investmentTargets = [
    'European Growth Initiative',
    'Asia-Pacific Technology Growth',
    'Emerging Market Opportunities',
    'Global Healthcare Technology Growth'
  ];

  const handleCreateOpportunity = async (data: OpportunityFormData) => {
    console.log('Creating opportunity:', data);
    setShowCreateDialog(false);
    // Here you would typically call an API to create the opportunity
  };

  // Get unique owners for filter
  const uniqueOwners = [...new Set(mockOpportunities.map(opp => opp.owner))];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-slate-900">Opportunities</h1>
        <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              New Opportunity
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
            <OpportunityForm
              mode="create"
              onSubmit={handleCreateOpportunity}
              onCancel={() => setShowCreateDialog(false)}
              initialData={preselectedInvestmentTarget ? { investmentTargets: [preselectedInvestmentTarget] } : undefined}
            />
          </DialogContent>
        </Dialog>
      </div>

      {/* Main Content Area */}
      <div className="space-y-6">
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {(() => {
              const statusCounts = mockOpportunities.reduce((acc, opp) => {
                acc[opp.status] = (acc[opp.status] || 0) + 1;
                return acc;
              }, {} as Record<string, number>);

              const totalDeals = mockOpportunities.length;
              const inDueDiligence = statusCounts['Due Diligence'] || 0;
              const pendingApproval = statusCounts['IC Review'] || 0;
              const approved = statusCounts['Approved'] || 0;

              // Count investment types
              const investmentTypeCounts = mockOpportunities.reduce((acc, opp) => {
                acc[opp.investmentType] = (acc[opp.investmentType] || 0) + 1;
                return acc;
              }, {} as Record<string, number>);
              const topInvestmentType = Object.entries(investmentTypeCounts)
                .sort(([,a], [,b]) => b - a)[0]?.[0] || 'Private Equity';

              const metrics = [
                {
                  title: 'Deals Total',
                  value: totalDeals.toString(),
                  change: '+12%',
                  icon: Target,
                  color: 'text-blue-600'
                },
                {
                  title: 'In Due Diligence',
                  value: inDueDiligence.toString(),
                  change: '+8%',
                  icon: FileText,
                  color: 'text-purple-600'
                },
                {
                  title: 'Pending Approval',
                  value: pendingApproval.toString(),
                  change: '-2%',
                  icon: Clock,
                  color: 'text-orange-600'
                },
                {
                  title: 'Approved',
                  value: approved.toString(),
                  change: '+18%',
                  icon: CheckCircle,
                  color: 'text-green-600'
                }
              ];

              return metrics.map((metric, index) => (
                <Card key={index}>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-slate-600">
                      {metric.title}
                    </CardTitle>
                    <metric.icon className={`h-4 w-4 ${metric.color}`} />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{metric.value}</div>
                    <p className="text-xs text-slate-600">
                      <span className={metric.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}>
                        {metric.change}
                      </span>
                      {' '}from last month
                    </p>
                  </CardContent>
                </Card>
              ));
            })()}
          </div>

          {/* Horizontal Filters */}
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-wrap items-center gap-4">
                {/* Search */}
                <div className="flex-1 min-w-[250px]">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={16} />
                    <Input
                      placeholder="Search opportunities..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>

                {/* Status Filter */}
                <div className="min-w-[150px]">
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Statuses" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Statuses</SelectItem>
                      <SelectItem value="pre-screening">Pre-Screening</SelectItem>
                      <SelectItem value="due-diligence">Due Diligence</SelectItem>
                      <SelectItem value="ic-review">IC Review</SelectItem>
                      <SelectItem value="approved">Approved</SelectItem>
                      <SelectItem value="rejected">Rejected</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                {/* Asset Class Filter */}
                <div className="min-w-[150px]">
                  <Select value={assetClassFilter} onValueChange={setAssetClassFilter}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Asset Classes" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Asset Classes</SelectItem>
                      <SelectItem value="private-equity">Private Equity</SelectItem>
                      <SelectItem value="real-estate">Real Estate</SelectItem>
                      <SelectItem value="infrastructure">Infrastructure</SelectItem>
                      <SelectItem value="venture-capital">Venture Capital</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Owner Filter */}
                <div className="min-w-[150px]">
                  <Select value={ownerFilter} onValueChange={setOwnerFilter}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Owners" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Owners</SelectItem>
                      {uniqueOwners.map(owner => (
                        <SelectItem key={owner} value={owner.toLowerCase().replace(' ', '-')}>
                          {owner}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Investment Target Filter */}
                <div className="min-w-[180px]">
                  <Select value={investmentTargetFilter} onValueChange={setInvestmentTargetFilter}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Investment Targets" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Investment Targets</SelectItem>
                      {investmentTargets.map(target => (
                        <SelectItem key={target} value={target}>
                          {target}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* View Toggle */}
                <div className="flex bg-slate-100 rounded-lg p-0.5">
                  <Button
                    variant={view === 'list' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setView('list')}
                    className="px-2"
                  >
                    <LayoutGrid className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={view === 'kanban' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setView('kanban')}
                    className="px-2"
                  >
                    <Kanban className="h-4 w-4" />
                  </Button>
                </div>

                {/* Clear Filters */}
                <Button
                  variant="outline"
                  onClick={clearAllFilters}
                >
                  <X className="h-4 w-4 mr-2" />
                  Clear All
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Render appropriate view */}
          {view === 'list' ? (
            <OpportunityList 
              searchTerm={searchTerm} 
              statusFilter={statusFilter} 
              assetClassFilter={assetClassFilter}
              ownerFilter={ownerFilter}
              investmentTargetFilter={investmentTargetFilter}
            />
          ) : (
            <OpportunityKanban 
              searchTerm={searchTerm} 
              statusFilter={statusFilter} 
              assetClassFilter={assetClassFilter}
              ownerFilter={ownerFilter}
              investmentTargetFilter={investmentTargetFilter}
            />
          )}
        </div>
    </div>
  );
};