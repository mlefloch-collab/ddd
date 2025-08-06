
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { OpportunityForm } from '@/components/OpportunityForm';
import { OpportunityFormData } from '@/types/opportunity';
import { 
  TrendingUp, 
  Target, 
  Clock, 
  CheckCircle, 
  AlertTriangle,
  DollarSign,
  FileText,
  Users
} from 'lucide-react';

export const Dashboard = () => {
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);

  const handleCreateOpportunity = async (data: OpportunityFormData) => {
    console.log('Creating opportunity:', data);
    // Here you would typically save to your backend/database
    setIsCreateDialogOpen(false);
  };
  const metrics = [
    {
      title: 'Deals Total',
      value: '247',
      change: '+12%',
      icon: Target,
      color: 'text-blue-600'
    },
    {
      title: 'In Due Diligence',
      value: '34',
      change: '+8%',
      icon: FileText,
      color: 'text-purple-600'
    },
    {
      title: 'Pending Approval',
      value: '8',
      change: '-2%',
      icon: Clock,
      color: 'text-orange-600'
    },
    {
      title: 'Approved',
      value: '156',
      change: '+18%',
      icon: CheckCircle,
      color: 'text-green-600'
    }
  ];

  const recentOpportunities = [
    {
      id: 'OP-2024-001',
      name: 'TechCorp Acquisition',
      fitScore: 92,
      status: 'Sniff Test',
      value: '$50M',
      analyst: 'Sarah Chen'
    },
    {
      id: 'OP-2024-002',
      name: 'Green Energy Fund',
      fitScore: 88,
      status: 'Pre-Screening',
      value: '$75M',
      analyst: 'Mike Johnson'
    },
    {
      id: 'OP-2024-003',
      name: 'Healthcare REIT',
      fitScore: 85,
      status: 'IC Review',
      value: '$120M',
      analyst: 'Lisa Wang'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-slate-900">Investment Dashboard</h1>
        <div className="flex space-x-2">
          <Button variant="outline">Export Report</Button>
          <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button>New Opportunity</Button>
            </DialogTrigger>
            <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Create New Opportunity</DialogTitle>
              </DialogHeader>
              <OpportunityForm
                mode="create"
                onSubmit={handleCreateOpportunity}
                onCancel={() => setIsCreateDialogOpen(false)}
              />
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, index) => (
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
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Allocation Progress */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Target className="h-5 w-5 mr-2" />
              Allocation Progress
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Private Equity</span>
                <span>$450M / $500M (90%)</span>
              </div>
              <Progress value={90} className="h-2" />
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Real Estate</span>
                <span>$280M / $400M (70%)</span>
              </div>
              <Progress value={70} className="h-2" />
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Hedge Funds</span>
                <span>$150M / $300M (50%)</span>
              </div>
              <Progress value={50} className="h-2" />
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Infrastructure</span>
                <span>$80M / $200M (40%)</span>
              </div>
              <Progress value={40} className="h-2" />
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button className="w-full justify-start" variant="outline">
              <FileText className="h-4 w-4 mr-2" />
              Review Pending Sniff Tests
            </Button>
            <Button className="w-full justify-start" variant="outline">
              <Users className="h-4 w-4 mr-2" />
              IC Meeting Preparation
            </Button>
            <Button className="w-full justify-start" variant="outline">
              <DollarSign className="h-4 w-4 mr-2" />
              Capital Call Requests
            </Button>
            <Button className="w-full justify-start" variant="outline">
              <AlertTriangle className="h-4 w-4 mr-2" />
              Overdue Tasks
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Recent Opportunities */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Opportunities</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentOpportunities.map((opp) => (
              <div key={opp.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center space-x-4">
                  <div>
                    <div className="font-medium">{opp.name}</div>
                    <div className="text-sm text-slate-600">{opp.id}</div>
                  </div>
                  <Badge variant="outline">
                    Fit Score: {opp.fitScore}%
                  </Badge>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <div className="font-medium">{opp.value}</div>
                    <div className="text-sm text-slate-600">{opp.analyst}</div>
                  </div>
                  <Badge 
                    variant={opp.status === 'IC Review' ? 'default' : 'secondary'}
                  >
                    {opp.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
