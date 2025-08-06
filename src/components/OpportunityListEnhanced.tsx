import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import { 
  Eye,
  Search,
  Filter,
  Plus,
  Edit3,
  Trash2,
  Star,
  TrendingUp,
  TrendingDown,
  Calendar,
  DollarSign,
  Users,
  FileText,
  MessageSquare,
  Tag,
  MoreHorizontal,
  ChevronRight,
  AlertCircle,
  CheckCircle,
  Clock
} from 'lucide-react';

interface Opportunity {
  id: string;
  opportunityName: string;
  dealStatus: string;
  assetClass: string;
  geography: Array<{ region: string; percentage: number }>;
  investmentSize: number;
  targetIRR: { min: number; max: number };
  assetManager: string;
  receiveDate: Date;
  expectedICDate?: Date;
  fitScore?: number;
  tags?: string[];
  assignedTo: string;
  lastUpdated: Date;
  commentsCount: number;
  documentsCount: number;
  priority: 'high' | 'medium' | 'low';
}

interface OpportunityListEnhancedProps {
  opportunities?: Opportunity[];
  onViewOpportunity?: (id: string) => void;
  onEditOpportunity?: (id: string) => void;
  onDeleteOpportunity?: (id: string) => void;
  onCreateOpportunity?: () => void;
}

// Mock data for demonstration
const MOCK_OPPORTUNITIES: Opportunity[] = [
  {
    id: 'OP-2025-001',
    opportunityName: 'Nordic Healthcare Platform',
    dealStatus: 'Due Diligence',
    assetClass: 'Private Equity',
    geography: [
      { region: 'Nordic Region', percentage: 60 },
      { region: 'DACH', percentage: 40 }
    ],
    investmentSize: 45000000,
    targetIRR: { min: 18, max: 25 },
    assetManager: 'Nordic Ventures',
    receiveDate: new Date('2024-01-15'),
    expectedICDate: new Date('2024-03-15'),
    fitScore: 94,
    tags: ['1', '2', '7'],
    assignedTo: 'Sarah Johnson',
    lastUpdated: new Date('2024-01-20'),
    commentsCount: 12,
    documentsCount: 8,
    priority: 'high'
  },
  {
    id: 'OP-2025-002',
    opportunityName: 'European Healthcare Partners V',
    dealStatus: 'IC Review',
    assetClass: 'Private Equity',
    geography: [
      { region: 'Europe', percentage: 80 },
      { region: 'North America', percentage: 20 }
    ],
    investmentSize: 75000000,
    targetIRR: { min: 12, max: 18 },
    assetManager: 'EQT Partners',
    receiveDate: new Date('2024-01-10'),
    expectedICDate: new Date('2024-02-28'),
    fitScore: 92,
    tags: ['4', '8'],
    assignedTo: 'Michael Chen',
    lastUpdated: new Date('2024-01-18'),
    commentsCount: 8,
    documentsCount: 15,
    priority: 'high'
  },
  {
    id: 'OP-2025-003',
    opportunityName: 'Asia Infrastructure Debt Fund',
    dealStatus: 'Sniff Test',
    assetClass: 'Infrastructure',
    geography: [
      { region: 'Asia-Pacific', percentage: 100 }
    ],
    investmentSize: 25000000,
    targetIRR: { min: 8, max: 12 },
    assetManager: 'Macquarie Infrastructure',
    receiveDate: new Date('2024-12-01'),
    expectedICDate: new Date('2025-03-15'),
    fitScore: 78,
    tags: ['5', '9'],
    assignedTo: 'Lisa Wang',
    lastUpdated: new Date('2024-12-15'),
    commentsCount: 5,
    documentsCount: 8,
    priority: 'medium'
  },
  {
    id: 'OP-2025-004',
    opportunityName: 'TechFlow Solutions',
    dealStatus: 'Due Diligence',
    assetClass: 'Venture Capital',
    geography: [
      { region: 'North America', percentage: 70 },
      { region: 'Europe', percentage: 30 }
    ],
    investmentSize: 60000000,
    targetIRR: { min: 20, max: 30 },
    assetManager: 'Sequoia Capital',
    receiveDate: new Date('2024-12-08'),
    expectedICDate: new Date('2025-02-20'),
    fitScore: 88,
    tags: ['1', '3'],
    assignedTo: 'David Kim',
    lastUpdated: new Date('2024-12-22'),
    commentsCount: 10,
    documentsCount: 9,
    priority: 'high'
  },
  {
    id: 'OP-2025-005',
    opportunityName: 'Global Manufacturing Corp',
    dealStatus: 'Pre-Screening',
    assetClass: 'Private Equity',
    geography: [
      { region: 'Europe', percentage: 60 },
      { region: 'North America', percentage: 40 }
    ],
    investmentSize: 100000000,
    targetIRR: { min: 15, max: 20 },
    assetManager: 'Blackstone',
    receiveDate: new Date('2024-12-03'),
    expectedICDate: new Date('2025-04-10'),
    fitScore: 85,
    tags: ['6', '10'],
    assignedTo: 'Emma Rodriguez',
    lastUpdated: new Date('2024-12-19'),
    commentsCount: 3,
    documentsCount: 5,
    priority: 'medium'
  }
];

const getStatusColor = (status: string) => {
  const colors = {
    'New': 'bg-blue-50 text-blue-700 border-blue-200',
    'Pre-Screening': 'bg-yellow-50 text-yellow-700 border-yellow-200',
    'Sniff Test': 'bg-orange-50 text-orange-700 border-orange-200',
    'Due Diligence': 'bg-purple-50 text-purple-700 border-purple-200',
    'IC Review': 'bg-indigo-50 text-indigo-700 border-indigo-200',
    'Approved': 'bg-green-50 text-green-700 border-green-200',
    'Rejected': 'bg-red-50 text-red-700 border-red-200'
  };
  return colors[status as keyof typeof colors] || 'bg-gray-50 text-gray-700 border-gray-200';
};

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'Approved':
      return <CheckCircle className="h-4 w-4 text-green-500" />;
    case 'Rejected':
      return <AlertCircle className="h-4 w-4 text-red-500" />;
    case 'IC Review':
      return <Clock className="h-4 w-4 text-indigo-500" />;
    default:
      return <Clock className="h-4 w-4 text-yellow-500" />;
  }
};

const getPriorityIcon = (priority: string) => {
  switch (priority) {
    case 'high':
      return <TrendingUp className="h-4 w-4 text-red-500" />;
    case 'medium':
      return <TrendingUp className="h-4 w-4 text-yellow-500" />;
    case 'low':
      return <TrendingDown className="h-4 w-4 text-green-500" />;
    default:
      return null;
  }
};

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

const formatGeography = (geography: Array<{ region: string; percentage: number }>) => {
  return geography
    .map(g => `${g.region} (${g.percentage}%)`)
    .join(', ');
};

export const OpportunityListEnhanced = ({
  opportunities = MOCK_OPPORTUNITIES,
  onViewOpportunity,
  onEditOpportunity,
  onDeleteOpportunity,
  onCreateOpportunity
}: OpportunityListEnhancedProps) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [selectedAssetClass, setSelectedAssetClass] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedOpportunity, setSelectedOpportunity] = useState<Opportunity | null>(null);

  const statusOptions = ['New', 'Pre-Screening', 'Sniff Test', 'Due Diligence', 'IC Review', 'Approved', 'Rejected'];
  const assetClassOptions = ['Private Equity', 'Real Estate', 'Infrastructure', 'Venture Capital', 'Credit', 'Hedge Funds'];

  const filteredOpportunities = opportunities.filter(opp => {
    const matchesSearch = opp.opportunityName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         opp.assetManager.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || opp.dealStatus === selectedStatus;
    const matchesAssetClass = selectedAssetClass === 'all' || opp.assetClass === selectedAssetClass;
    
    return matchesSearch && matchesStatus && matchesAssetClass;
  });

  const sortedOpportunities = [...filteredOpportunities].sort((a, b) => {
    // Sort by priority first, then by last updated
    const priorityOrder = { high: 3, medium: 2, low: 1 };
    const priorityDiff = priorityOrder[b.priority] - priorityOrder[a.priority];
    if (priorityDiff !== 0) return priorityDiff;
    
    return b.lastUpdated.getTime() - a.lastUpdated.getTime();
  });

  const OpportunityCard = ({ opportunity }: { opportunity: Opportunity }) => (
    <Card className="group hover:shadow-lg transition-all duration-300 animate-fade-in hover-scale">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <CardTitle className="text-lg leading-tight story-link">
              {opportunity.opportunityName}
            </CardTitle>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className={getStatusColor(opportunity.dealStatus)}>
                {getStatusIcon(opportunity.dealStatus)}
                <span className="ml-1">{opportunity.dealStatus}</span>
              </Badge>
              {getPriorityIcon(opportunity.priority)}
            </div>
          </div>
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button variant="ghost" size="sm" onClick={() => onViewOpportunity?.(opportunity.id)}>
              <Eye className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm" onClick={() => onEditOpportunity?.(opportunity.id)}>
              <Edit3 className="h-4 w-4" />
            </Button>
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="sm" onClick={() => setSelectedOpportunity(opportunity)}>
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </SheetTrigger>
              <SheetContent className="animate-slide-in-right">
                <SheetHeader>
                  <SheetTitle>Opportunity Quick View</SheetTitle>
                </SheetHeader>
                <OpportunityQuickView opportunity={opportunity} />
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <div className="text-muted-foreground">Asset Manager</div>
            <div className="font-medium">{opportunity.assetManager}</div>
          </div>
          <div>
            <div className="text-muted-foreground">Investment Size</div>
            <div className="font-medium">{formatCurrency(opportunity.investmentSize)}</div>
          </div>
        </div>
        
        <div className="space-y-2">
          <div className="text-sm text-muted-foreground">Geography</div>
          <div className="text-sm">{formatGeography(opportunity.geography)}</div>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm">
            <Star className="h-4 w-4 text-yellow-500" />
            <span>Fit Score: {opportunity.fitScore || 'TBD'}</span>
          </div>
          <div className="text-sm text-muted-foreground">
            Target IRR: {opportunity.targetIRR.min}-{opportunity.targetIRR.max}%
          </div>
        </div>
        
        <div className="flex items-center justify-between pt-2 border-t">
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <MessageSquare className="h-3 w-3" />
              {opportunity.commentsCount}
            </div>
            <div className="flex items-center gap-1">
              <FileText className="h-3 w-3" />
              {opportunity.documentsCount}
            </div>
          </div>
          <div className="text-xs text-muted-foreground">
            Updated {opportunity.lastUpdated.toLocaleDateString()}
          </div>
        </div>
      </CardContent>
    </Card>
  );

  const OpportunityQuickView = ({ opportunity }: { opportunity: Opportunity | null }) => {
    if (!opportunity) return null;
    
    return (
      <div className="space-y-6 mt-6 animate-fade-in">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold">{opportunity.opportunityName}</h3>
            <Badge variant="outline" className={getStatusColor(opportunity.dealStatus)}>
              {opportunity.dealStatus}
            </Badge>
          </div>
          
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <div className="text-muted-foreground">Asset Class</div>
              <div className="font-medium">{opportunity.assetClass}</div>
            </div>
            <div>
              <div className="text-muted-foreground">Assigned To</div>
              <div className="flex items-center gap-2">
                <Avatar className="h-6 w-6">
                  <AvatarFallback className="text-xs">
                    {opportunity.assignedTo.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <span className="font-medium">{opportunity.assignedTo}</span>
              </div>
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="text-sm text-muted-foreground">Investment Details</div>
            <div className="space-y-1 text-sm">
              <div>Size: {formatCurrency(opportunity.investmentSize)}</div>
              <div>Target IRR: {opportunity.targetIRR.min}-{opportunity.targetIRR.max}%</div>
              <div>Fit Score: {opportunity.fitScore || 'TBD'}/100</div>
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="text-sm text-muted-foreground">Timeline</div>
            <div className="space-y-1 text-sm">
              <div className="flex items-center gap-2">
                <Calendar className="h-3 w-3" />
                Received: {opportunity.receiveDate.toLocaleDateString()}
              </div>
              {opportunity.expectedICDate && (
                <div className="flex items-center gap-2">
                  <Clock className="h-3 w-3" />
                  Expected IC: {opportunity.expectedICDate.toLocaleDateString()}
                </div>
              )}
            </div>
          </div>
          
          {opportunity.fitScore && (
            <div className="space-y-2">
              <div className="text-sm text-muted-foreground">Fit Score Progress</div>
              <Progress value={opportunity.fitScore} className="animate-enter" />
              <div className="text-xs text-center text-muted-foreground">
                {opportunity.fitScore}/100
              </div>
            </div>
          )}
        </div>
        
        <div className="flex gap-2">
          <Button className="flex-1" onClick={() => onViewOpportunity?.(opportunity.id)}>
            <Eye className="h-4 w-4 mr-2" />
            View Details
          </Button>
          <Button variant="outline" onClick={() => onEditOpportunity?.(opportunity.id)}>
            <Edit3 className="h-4 w-4" />
          </Button>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header with Actions */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Opportunities</h1>
          <p className="text-muted-foreground">
            Manage and track your investment pipeline
          </p>
        </div>
        <Button onClick={onCreateOpportunity} className="hover-scale">
          <Plus className="h-4 w-4 mr-2" />
          New Opportunity
        </Button>
      </div>

      {/* Main Layout with Left Sidebar Filters */}
      <div className="flex gap-6">
        {/* Left Sidebar - Filters */}
        <div className="w-80 flex-shrink-0">
          <Card className="animate-scale-in sticky top-4">
            <CardContent className="p-6">
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-4 flex items-center">
                    <Filter className="h-5 w-5 mr-2" />
                    Filters
                  </h3>
                </div>
                
                {/* Search */}
                <div>
                  <label className="text-sm font-medium mb-2 block">Search</label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search opportunities..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>

                {/* Status Filter */}
                <div>
                  <label className="text-sm font-medium mb-2 block">Status</label>
                  <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Statuses" />
                    </SelectTrigger>
                    <SelectContent className="bg-background border shadow-md z-50">
                      <SelectItem value="all">All Statuses</SelectItem>
                      {statusOptions.map(status => (
                        <SelectItem key={status} value={status}>{status}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                {/* Asset Class Filter */}
                <div>
                  <label className="text-sm font-medium mb-2 block">Asset Class</label>
                  <Select value={selectedAssetClass} onValueChange={setSelectedAssetClass}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Asset Classes" />
                    </SelectTrigger>
                    <SelectContent className="bg-background border shadow-md z-50">
                      <SelectItem value="all">All Asset Classes</SelectItem>
                      {assetClassOptions.map(assetClass => (
                        <SelectItem key={assetClass} value={assetClass}>{assetClass}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Statistics Summary */}
                <div className="pt-4 border-t">
                  <h4 className="text-sm font-medium mb-3">Quick Stats</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Total</span>
                      <span className="text-sm font-semibold">{opportunities.length}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Due Diligence</span>
                      <span className="text-sm font-semibold text-purple-600">
                        {opportunities.filter(o => o.dealStatus === 'Due Diligence').length}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">IC Review</span>
                      <span className="text-sm font-semibold text-indigo-600">
                        {opportunities.filter(o => o.dealStatus === 'IC Review').length}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Total Value</span>
                      <span className="text-sm font-semibold text-green-600">
                        {formatCurrency(opportunities.reduce((sum, o) => sum + o.investmentSize, 0))}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Content Area */}
        <div className="flex-1 space-y-6">
          {/* Statistics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="animate-fade-in">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Total Opportunities</p>
                    <p className="text-2xl font-bold">{opportunities.length}</p>
                  </div>
                  <FileText className="h-8 w-8 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>
            
            <Card className="animate-fade-in" style={{ animationDelay: '0.1s' }}>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">In Due Diligence</p>
                    <p className="text-2xl font-bold text-purple-600">
                      {opportunities.filter(o => o.dealStatus === 'Due Diligence').length}
                    </p>
                  </div>
                  <Clock className="h-8 w-8 text-purple-500" />
                </div>
              </CardContent>
            </Card>
            
            <Card className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">IC Review</p>
                    <p className="text-2xl font-bold text-indigo-600">
                      {opportunities.filter(o => o.dealStatus === 'IC Review').length}
                    </p>
                  </div>
                  <Users className="h-8 w-8 text-indigo-500" />
                </div>
              </CardContent>
            </Card>
            
            <Card className="animate-fade-in" style={{ animationDelay: '0.3s' }}>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Total Value</p>
                    <p className="text-2xl font-bold text-green-600">
                      {formatCurrency(opportunities.reduce((sum, o) => sum + o.investmentSize, 0))}
                    </p>
                  </div>
                  <DollarSign className="h-8 w-8 text-green-500" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Opportunities Grid */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                {filteredOpportunities.length} of {opportunities.length} opportunities
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {sortedOpportunities.map((opportunity, index) => (
                <div 
                  key={opportunity.id} 
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <OpportunityCard opportunity={opportunity} />
                </div>
              ))}
            </div>
            
            {filteredOpportunities.length === 0 && (
              <Card className="animate-fade-in">
                <CardContent className="pt-6 text-center py-12">
                  <FileText className="h-12 w-12 mx-auto mb-4 text-muted-foreground opacity-50" />
                  <h3 className="text-lg font-semibold mb-2">No opportunities found</h3>
                  <p className="text-muted-foreground mb-4">
                    Try adjusting your search criteria or create a new opportunity.
                  </p>
                  <Button onClick={onCreateOpportunity}>
                    <Plus className="h-4 w-4 mr-2" />
                    Create New Opportunity
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};