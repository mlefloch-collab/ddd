import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { OpportunityForm } from '@/components/OpportunityForm';
import { OpportunityFormData } from '@/types/opportunity';
import {
  Target,
  Clock,
  CheckCircle,
  FileText,
  TrendingUp,
  Plus,
  BarChart3,
  Users,
  Calendar,
  MessageCircle,
  AlertTriangle,
  Building2
} from 'lucide-react';

export const Dashboard = () => {
  const navigate = useNavigate();
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);

  const handleCreateOpportunity = async (data: OpportunityFormData) => {
    console.log('Creating opportunity:', data);
    setIsCreateDialogOpen(false);
    // Here you would typically call an API to create the opportunity
  };

  // Mock data for dashboard metrics
  const metrics = [
    {
      title: 'Active Deals Total',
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

  // Allocation progress data
  const allocationData = [
    {
      category: 'Private Equity',
      current: 450,
      target: 500,
      percentage: 90
    },
    {
      category: 'Real Estate',
      current: 280,
      target: 400,
      percentage: 70
    },
    {
      category: 'Hedge Funds',
      current: 150,
      target: 300,
      percentage: 50
    },
    {
      category: 'Infrastructure',
      current: 80,
      target: 200,
      percentage: 40
    }
  ];

  const recentActivities = [
    {
      id: 1,
      type: 'opportunity',
      title: 'Nordic Digital Health Solutions',
      action: 'Due diligence call completed',
      user: 'Sarah Chen',
      time: '2 hours ago',
      icon: FileText
    },
    {
      id: 2,
      type: 'approval',
      title: 'European Growth Initiative',
      action: 'IC approval received',
      user: 'Michael Johnson',
      time: '4 hours ago',
      icon: CheckCircle
    },
    {
      id: 3,
      type: 'communication',
      title: 'Asia-Pacific Technology Growth',
      action: 'Management presentation scheduled',
      user: 'Lisa Wang',
      time: '6 hours ago',
      icon: Calendar
    },
    {
      id: 4,
      type: 'task',
      title: 'Emerging Market Opportunities',
      action: 'Financial review completed',
      user: 'David Kim',
      time: '1 day ago',
      icon: TrendingUp
    }
  ];

  const upcomingTasks = [
    {
      id: 1,
      title: 'Complete management references for Nordic Digital Health',
      dueDate: 'Today',
      priority: 'high',
      assignee: 'Sarah Chen'
    },
    {
      id: 2,
      title: 'Finalize IC memo for European Growth Initiative',
      dueDate: 'Tomorrow',
      priority: 'medium',
      assignee: 'Michael Johnson'
    },
    {
      id: 3,
      title: 'Schedule committee review for Asia-Pacific Tech',
      dueDate: 'This Week',
      priority: 'medium',
      assignee: 'Lisa Wang'
    },
    {
      id: 4,
      title: 'Update financial models for Infrastructure Fund',
      dueDate: 'Next Week',
      priority: 'low',
      assignee: 'David Kim'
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
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                New Opportunity
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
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

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Allocation Progress */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Allocation Progress
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {allocationData.map((allocation) => (
                <div key={allocation.category} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">{allocation.category}</span>
                    <span className="text-sm text-muted-foreground">
                      ${allocation.current}M / ${allocation.target}M ({allocation.percentage}%)
                    </span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div 
                      className="bg-foreground h-2 rounded-full transition-all duration-500" 
                      style={{ width: `${allocation.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <Button 
                variant="outline" 
                className="w-full justify-between h-auto p-4 hover:bg-slate-50"
                onClick={() => navigate('/opportunities')}
              >
                <div className="flex items-center">
                  <FileText className="h-5 w-5 mr-3" />
                  <div className="text-left">
                    <div className="font-medium">Review Pending Sniff Tests</div>
                  </div>
                </div>
                <div className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm font-medium">
                  4
                </div>
              </Button>
              <Button 
                variant="outline" 
                className="w-full justify-between h-auto p-4 hover:bg-slate-50"
                onClick={() => navigate('/opportunities')}
              >
                <div className="flex items-center">
                  <Users className="h-5 w-5 mr-3" />
                  <div className="text-left">
                    <div className="font-medium">IC Meeting Preparation</div>
                  </div>
                </div>
                <div className="bg-purple-100 text-purple-800 px-2 py-1 rounded-full text-sm font-medium">
                  2
                </div>
              </Button>
              <Button 
                variant="outline" 
                className="w-full justify-between h-auto p-4 hover:bg-slate-50"
                onClick={() => navigate('/opportunities')}
              >
                <div className="flex items-center">
                  <TrendingUp className="h-5 w-5 mr-3" />
                  <div className="text-left">
                    <div className="font-medium">Review Investment Memos</div>
                  </div>
                </div>
                <div className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-sm font-medium">
                  7
                </div>
              </Button>
              <Button 
                variant="outline" 
                className="w-full justify-between h-auto p-4 hover:bg-slate-50"
                onClick={() => navigate('/opportunities')}
              >
                <div className="flex items-center">
                  <AlertTriangle className="h-5 w-5 mr-3" />
                  <div className="text-left">
                    <div className="font-medium">Overdue Tasks</div>
                  </div>
                </div>
                <div className="bg-red-100 text-red-800 px-2 py-1 rounded-full text-sm font-medium">
                  3
                </div>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Opportunities and Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Opportunities */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Opportunities</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 border rounded-lg hover:bg-slate-50 transition-colors">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-medium">TechCorp Acquisition</h4>
                    <span className="text-lg font-semibold">$50M</span>
                  </div>
                  <div className="flex items-center justify-between text-sm text-muted-foreground mb-2">
                    <span>OP-2024-001</span>
                    <span>Sarah Chen</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Fit Score: 92%</span>
                    <span className="px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full">Sniff Test</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center justify-between p-4 border rounded-lg hover:bg-slate-50 transition-colors">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-medium">Green Energy Fund</h4>
                    <span className="text-lg font-semibold">$75M</span>
                  </div>
                  <div className="flex items-center justify-between text-sm text-muted-foreground mb-2">
                    <span>OP-2024-002</span>
                    <span>Mike Johnson</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Fit Score: 88%</span>
                    <span className="px-2 py-1 text-xs bg-yellow-100 text-yellow-800 rounded-full">Pre-Screening</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center justify-between p-4 border rounded-lg hover:bg-slate-50 transition-colors">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-medium">Healthcare REIT</h4>
                    <span className="text-lg font-semibold">$120M</span>
                  </div>
                  <div className="flex items-center justify-between text-sm text-muted-foreground mb-2">
                    <span>OP-2024-003</span>
                    <span>Lisa Wang</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Fit Score: 85%</span>
                    <span className="px-2 py-1 text-xs bg-slate-900 text-white rounded-full">IC Review</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageCircle className="h-5 w-5" />
              Recent Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-slate-50 transition-colors">
                  <div className={`p-2 rounded-lg ${
                    activity.type === 'opportunity' ? 'bg-blue-100' :
                    activity.type === 'approval' ? 'bg-green-100' :
                    activity.type === 'communication' ? 'bg-purple-100' :
                    'bg-orange-100'
                  }`}>
                    <activity.icon className={`h-4 w-4 ${
                      activity.type === 'opportunity' ? 'text-blue-600' :
                      activity.type === 'approval' ? 'text-green-600' :
                      activity.type === 'communication' ? 'text-purple-600' :
                      'text-orange-600'
                    }`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-900">{activity.title}</p>
                    <p className="text-sm text-slate-600">{activity.action}</p>
                    <div className="flex items-center space-x-2 mt-1">
                      <span className="text-xs text-slate-500">by {activity.user}</span>
                      <span className="text-xs text-slate-400">•</span>
                      <span className="text-xs text-slate-500">{activity.time}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};