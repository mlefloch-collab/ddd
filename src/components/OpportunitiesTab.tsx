import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ExternalLink, TrendingUp, DollarSign, Clock, CheckCircle } from 'lucide-react';

interface OpportunitiesTabProps {
  targetId: string;
  targetName: string;
}

// Mock opportunities data that match investment targets
const mockOpportunities = [
  // European Growth Equity opportunities
  {
    id: 'OPP-2025-001',
    opportunityName: 'TechCorp Solutions Expansion',
    assetManager: 'European Growth Partners',
    dealStatus: 'Due Diligence',
    investmentSize: 45000000,
    sector: 'Technology',
    geography: 'Germany',
    fitScore: 87,
    investmentTargets: ['IT-2025-001'],
    targetIRR: '18-22%',
    description: 'B2B SaaS company expanding across European markets with strong recurring revenue'
  },
  {
    id: 'OPP-2025-002', 
    opportunityName: 'HealthTech Innovation Fund',
    assetManager: 'Nordic Healthcare Ventures',
    dealStatus: 'IC Review',
    investmentSize: 32000000,
    sector: 'Healthcare',
    geography: 'Nordic',
    fitScore: 82,
    investmentTargets: ['IT-2025-001'],
    targetIRR: '15-18%',
    description: 'Digital health platform targeting preventive care solutions'
  },
  {
    id: 'OPP-2025-003',
    opportunityName: 'FinServ Digital Transformation',
    assetManager: 'Continental Capital',
    dealStatus: 'Approved',
    investmentSize: 28000000,
    sector: 'Financial Services',
    geography: 'France',
    fitScore: 79,
    investmentTargets: ['IT-2025-001'],
    targetIRR: '16-20%',
    description: 'Traditional financial services company undergoing digital transformation'
  },
  {
    id: 'OPP-2025-004',
    opportunityName: 'Consumer Goods Innovation',
    assetManager: 'UK Growth Fund',
    dealStatus: 'Approved',
    investmentSize: 38000000,
    sector: 'Consumer Goods',
    geography: 'UK',
    fitScore: 85,
    investmentTargets: ['IT-2025-001'],
    targetIRR: '14-17%',
    description: 'Sustainable consumer goods brand with strong ESG credentials'
  },
  {
    id: 'OPP-2025-005',
    opportunityName: 'EdTech Platform Scaling',
    assetManager: 'Amsterdam Ventures',
    dealStatus: 'Pre-Screening',
    investmentSize: 22000000,
    sector: 'Technology',
    geography: 'Netherlands',
    fitScore: 73,
    investmentTargets: ['IT-2025-001'],
    targetIRR: '20-25%',
    description: 'Educational technology platform for corporate training'
  },
  
  // Infrastructure Transformation opportunities
  {
    id: 'OPP-2025-006',
    opportunityName: 'Green Energy Infrastructure',
    assetManager: 'Infrastructure Partners',
    dealStatus: 'Due Diligence',
    investmentSize: 85000000,
    sector: 'Renewable Energy',
    geography: 'Europe',
    fitScore: 91,
    investmentTargets: ['IT-2025-002'],
    targetIRR: '9-12%',
    description: 'Portfolio of wind and solar assets across Northern Europe'
  },
  {
    id: 'OPP-2025-007',
    opportunityName: 'Data Center Expansion',
    assetManager: 'Digital Infrastructure Fund',
    dealStatus: 'Pre-Screening',
    investmentSize: 120000000,
    sector: 'Digital Infrastructure',
    geography: 'North America',
    fitScore: 88,
    investmentTargets: ['IT-2025-002'],
    targetIRR: '11-14%',
    description: 'Hyperscale data center development in high-growth markets'
  },
  
  // Emerging Market opportunities
  {
    id: 'OPP-2025-008',
    opportunityName: 'Southeast Asia Fintech',
    assetManager: 'Emerging Markets Capital',
    dealStatus: 'Sniff Test',
    investmentSize: 18000000,
    sector: 'Fintech',
    geography: 'Southeast Asia',
    fitScore: 76,
    investmentTargets: ['IT-2025-003'],
    targetIRR: '22-28%',
    description: 'Mobile payment platform serving underbanked populations'
  }
];

const getStatusColor = (status: string): string => {
  switch (status) {
    case 'New': return 'bg-gray-100 text-gray-800';
    case 'Pre-Screening': return 'bg-blue-100 text-blue-800';
    case 'Sniff Test': return 'bg-yellow-100 text-yellow-800';
    case 'Due Diligence': return 'bg-orange-100 text-orange-800';
    case 'IC Review': return 'bg-purple-100 text-purple-800';
    case 'Approved': return 'bg-green-100 text-green-800';
    case 'Rejected': return 'bg-red-100 text-red-800';
    default: return 'bg-gray-100 text-gray-800';
  }
};

const getOpportunityType = (status: string): 'Pipeline' | 'Approved' => {
  return status === 'Approved' ? 'Approved' : 'Pipeline';
};

const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

export const OpportunitiesTab: React.FC<OpportunitiesTabProps> = ({ targetId, targetName }) => {
  const targetOpportunities = mockOpportunities.filter(opp => 
    opp.investmentTargets?.includes(targetId)
  );
  const pipelineCount = targetOpportunities.filter(opp => getOpportunityType(opp.dealStatus) === 'Pipeline').length;
  const approvedCount = targetOpportunities.filter(opp => getOpportunityType(opp.dealStatus) === 'Approved').length;

  if (targetOpportunities.length === 0) {
    return (
      <Card>
        <CardContent className="pt-6 text-center">
          <TrendingUp className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">No Opportunities Yet</h3>
          <p className="text-muted-foreground mb-4">
            Opportunities that match this investment target will appear here automatically.
          </p>
          <Link to="/opportunities">
            <Button variant="outline">
              <ExternalLink className="h-4 w-4 mr-2" />
              View All Opportunities
            </Button>
          </Link>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <TrendingUp className="h-8 w-8 text-blue-600" />
              <div>
                <p className="text-sm text-muted-foreground">Total Opportunities</p>
                <p className="text-2xl font-bold">{targetOpportunities.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <Clock className="h-8 w-8 text-amber-600" />
              <div>
                <p className="text-sm text-muted-foreground">Pipeline</p>
                <p className="text-2xl font-bold text-amber-600">{pipelineCount}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <CheckCircle className="h-8 w-8 text-green-600" />
              <div>
                <p className="text-sm text-muted-foreground">Approved</p>
                <p className="text-2xl font-bold text-green-600">{approvedCount}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Opportunities List */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Opportunities for {targetName}</h3>
        
        {targetOpportunities.map((opportunity) => (
          <Card key={opportunity.id} className="hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between">
                <div className="flex-1 space-y-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-semibold text-lg">{opportunity.opportunityName}</h4>
                      <p className="text-sm text-muted-foreground">{opportunity.description}</p>
                    </div>
                    <Badge className={getStatusColor(opportunity.dealStatus)}>
                      {opportunity.dealStatus}
                    </Badge>
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Asset Manager:</span>
                      <p className="font-medium">{opportunity.assetManager}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Investment Size:</span>
                      <p className="font-medium">{formatCurrency(opportunity.investmentSize)}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Target IRR:</span>
                      <p className="font-medium text-green-600">{opportunity.targetIRR}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Fit Score:</span>
                      <p className="font-medium">{opportunity.fitScore}%</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between pt-3">
                    <div className="flex gap-2">
                      <Badge variant="outline">{opportunity.sector}</Badge>
                      <Badge variant="outline">{opportunity.geography}</Badge>
                      <Badge variant={getOpportunityType(opportunity.dealStatus) === 'Approved' ? 'default' : 'secondary'}>
                        {getOpportunityType(opportunity.dealStatus)}
                      </Badge>
                    </div>
                    
                    <Link to={`/opportunities/${opportunity.id}`}>
                      <Button variant="outline" size="sm">
                        <ExternalLink className="h-4 w-4 mr-2" />
                        View Details
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      
      <div className="flex justify-center pt-4">
        <Link to={`/opportunities?investmentTarget=${encodeURIComponent(targetName)}`}>
          <Button variant="outline">
            <ExternalLink className="h-4 w-4 mr-2" />
            View All Opportunities
          </Button>
        </Link>
      </div>
    </div>
  );
};