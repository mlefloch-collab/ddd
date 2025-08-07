import React, { useState } from 'react';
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
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);

  const handleCreateOpportunity = async (data: OpportunityFormData) => {
    console.log('Creating opportunity:', data);
    setIsCreateDialogOpen(false);
    // Here you would typically call an API to create the opportunity
  };

  // Mock data for dashboard metrics
  const metrics = [
    {
      title: 'Active Opportunities',
      value: '12',
      change: '+3',
      icon: Target,
      color: 'text-blue-600'
    },
    {
      title: 'In Due Diligence',
      value: '5',
      change: '+2',
      icon: FileText,
      color: 'text-purple-600'
    },
    {
      title: 'Pending Approval',
      value: '3',
      change: '-1',
      icon: Clock,
      color: 'text-orange-600'
    },
    {
      title: 'Approved This Month',
      value: '8',
      change: '+4',
      icon: CheckCircle,
      color: 'text-green-600'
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
        <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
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
        {/* Recent Activity */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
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

        {/* Upcoming Tasks */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5" />
              Upcoming Tasks
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {upcomingTasks.map((task) => (
                <div key={task.id} className="p-3 border rounded-lg hover:bg-slate-50 transition-colors">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-slate-900 line-clamp-2">{task.title}</p>
                      <div className="flex items-center space-x-2 mt-1">
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                          task.priority === 'high' ? 'bg-red-100 text-red-800' :
                          task.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-green-100 text-green-800'
                        }`}>
                          {task.priority}
                        </span>
                        <span className="text-xs text-slate-500">{task.dueDate}</span>
                      </div>
                      <p className="text-xs text-slate-500 mt-1">{task.assignee}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button variant="outline" className="h-20 flex-col space-y-2">
              <Target className="h-6 w-6" />
              <span className="text-sm">View Opportunities</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col space-y-2">
              <Building2 className="h-6 w-6" />
              <span className="text-sm">Investment Targets</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col space-y-2">
              <Users className="h-6 w-6" />
              <span className="text-sm">Team Management</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col space-y-2">
              <FileText className="h-6 w-6" />
              <span className="text-sm">Generate Report</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};