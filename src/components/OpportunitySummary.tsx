import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Checkbox } from '@/components/ui/checkbox';
import { useTaskManagement } from '@/hooks/useTaskManagement';
import { 
  CalendarDays,
  Users,
  Clock,
  Plus,
  FileText,
  TrendingUp,
  MessageCircle,
  CheckCircle2,
  Circle,
  ChevronRight,
  Calendar,
  User2,
  Target,
  Search,
  Gavel,
  ThumbsUp,
  AlertTriangle
} from 'lucide-react';

const OpportunitySummary = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { tasks: allTasks, completeTask } = useTaskManagement();

  // Mock data - replace with actual data fetching
  const opportunity = {
    id: id || 'OP-2025-001',
    name: 'GreenTech Innovations',
    assignedOwner: {
      name: 'Sarah Lee',
      avatar: '/placeholder.svg',
      initials: 'SL'
    },
    stage: 'Pre-screening',
    stageIndex: 1,
    dealType: 'Equity',
    sector: 'Renewable Energy',
    geography: 'North America',
    fundStage: 'Series B',
    fundSize: '$200M',
    ticketSize: '$15M',
    irrTarget: '25%',
    linkedContact: 'John Doe',
    targetCloseDate: '2024-12-31'
  };

  const stages = [
    { name: 'New', completed: true, icon: Target },
    { name: 'Pre-screening', completed: false, current: true, icon: Search },
    { name: 'Due Diligence', completed: false, icon: FileText },
    { name: 'IC Review', completed: false, icon: Gavel },
    { name: 'Approved', completed: false, icon: ThumbsUp }
  ];

  const deliverables = [
    { name: 'Prescreening Report', status: 'In progress', icon: Circle },
    { name: 'Investment Memo', status: 'Not started', icon: FileText }
  ];

  const meetings = [
    {
      date: 'Apr 30, 2024',
      time: '10:00 AM',
      participants: ['John Doe', 'Sarah Lee'],
      additionalCount: 1
    }
  ];

  // Get tasks related to this opportunity
  const opportunityTasks = allTasks.filter(task => task.opportunity === opportunity.id);
  
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'text-destructive';
      case 'high': return 'text-orange-500';
      case 'medium': return 'text-yellow-500';
      default: return 'text-muted-foreground';
    }
  };
  
  const isOverdue = (dueDate: string) => {
    return new Date(dueDate) < new Date();
  };

  const handleTabNavigation = (tab: string) => {
    switch (tab) {
      case 'opportunity-info':
        navigate(`/opportunities/${id}/details`);
        break;
      case 'activity':
        navigate(`/opportunities/${id}/activity`);
        break;
      default:
        break;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header with Stage Progress */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">{opportunity.name}</h1>
          <div className="flex items-center gap-2 mt-2">
            <span className="text-sm text-muted-foreground">Assigned Owner</span>
            <Avatar className="h-6 w-6">
              <AvatarImage src={opportunity.assignedOwner.avatar} />
              <AvatarFallback className="text-xs">{opportunity.assignedOwner.initials}</AvatarFallback>
            </Avatar>
            <span className="text-sm font-medium">{opportunity.assignedOwner.name}</span>
          </div>
        </div>
        
        {/* Compact Stage Progress */}
        <div className="flex items-center gap-1">
          {stages.map((stage, index) => (
            <div key={stage.name} className="flex items-center">
              <div className={`flex items-center gap-1 px-2 py-1 rounded-md transition-all ${
                stage.completed ? 'bg-primary text-primary-foreground' : 
                stage.current ? 'bg-primary text-primary-foreground ring-2 ring-primary/30' : 
                'bg-muted text-muted-foreground'
              }`}>
                <stage.icon className="h-3 w-3" />
                <span className="text-xs font-medium">{stage.name}</span>
              </div>
              {index < stages.length - 1 && (
                <ChevronRight className="h-3 w-3 mx-1 text-muted-foreground" />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Stage & Deliverables */}
      <Card>
        <CardHeader className="pb-4">
          <CardTitle className="text-lg">Stage & Deliverables</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {deliverables.map((deliverable, index) => (
              <div 
                key={index} 
                className="flex items-center justify-between p-3 border rounded-lg cursor-pointer hover:bg-muted/50 transition-colors"
                onClick={() => {
                  if (deliverable.name === 'Prescreening Report') {
                    navigate(`/opportunities/${id}/prescreening`);
                  }
                }}
              >
                <div className="flex items-center gap-3">
                  <deliverable.icon className="h-4 w-4 text-muted-foreground" />
                  <span className="font-medium">{deliverable.name}</span>
                </div>
                <Badge variant="secondary">{deliverable.status}</Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Opportunity Information */}
        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="text-lg">Opportunity Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Deal Type</span>
                <span className="text-sm font-medium">{opportunity.dealType}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Sector</span>
                <span className="text-sm font-medium">{opportunity.sector}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Geography</span>
                <span className="text-sm font-medium">{opportunity.geography}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Stage</span>
                <span className="text-sm font-medium">{opportunity.fundStage}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Fund Size</span>
                <span className="text-sm font-medium">{opportunity.fundSize}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Ticket Size</span>
                <span className="text-sm font-medium">{opportunity.ticketSize}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">IRR Target</span>
                <span className="text-sm font-medium">{opportunity.irrTarget}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Linked</span>
                <span className="text-sm font-medium">{opportunity.linkedContact}</span>
              </div>
            </div>
            
            <div className="pt-4 border-t">
              <Button 
                className="w-full" 
                variant="outline"
                onClick={() => navigate(`/opportunities/${id}/details`)}
              >
                <FileText className="h-4 w-4 mr-2" />
                View All Opportunity Details
                <ChevronRight className="h-4 w-4 ml-auto" />
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Meetings */}
        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="text-lg">Meetings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {meetings.map((meeting, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span>{meeting.date} {meeting.time}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <User2 className="h-4 w-4 text-muted-foreground" />
                    <div className="text-sm">
                      {meeting.participants.join(', ')}
                      {meeting.additionalCount > 0 && (
                        <span className="text-muted-foreground"> +{meeting.additionalCount} additional</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
              <Button className="w-full" variant="outline">
                Schedule Meeting
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* To-Do */}
        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="text-lg">To-Do</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="tasks" className="w-full">
              <TabsList className="grid w-full grid-cols-3 mb-4">
                <TabsTrigger value="tasks" className="text-xs">
                  Tasks ({opportunityTasks.length})
                </TabsTrigger>
                <TabsTrigger value="client-requests" className="text-xs">
                  Client Requests (0)
                </TabsTrigger>
                <TabsTrigger value="team-requests" className="text-xs">
                  Team Requests (0)
                </TabsTrigger>
              </TabsList>
              
              <TabsContent value="tasks" className="space-y-3">
                {opportunityTasks.length > 0 ? (
                  opportunityTasks.slice(0, 3).map((task) => (
                    <div 
                      key={task.id} 
                      className={`p-3 border rounded-lg space-y-2 ${
                        isOverdue(task.dueDate) ? 'border-destructive/50 bg-destructive/5' : ''
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <Checkbox 
                          checked={task.completed}
                          onCheckedChange={() => completeTask(task.id)}
                          className="mt-0.5"
                        />
                        <div className="flex-1 space-y-1">
                          <div className={`text-sm font-medium ${task.completed ? 'line-through text-muted-foreground' : ''}`}>
                            {task.title}
                          </div>
                          <div className="flex items-center gap-2 text-xs">
                            <Badge variant="outline" className={getPriorityColor(task.priority)}>
                              {task.priority}
                            </Badge>
                            <span className="text-muted-foreground">Due: {task.dueDate}</span>
                            {isOverdue(task.dueDate) && !task.completed && (
                              <AlertTriangle className="h-3 w-3 text-destructive" />
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center text-muted-foreground text-sm py-4">
                    No tasks for this opportunity
                  </div>
                )}
              </TabsContent>
              
              <TabsContent value="client-requests" className="space-y-3">
                <div className="text-center text-muted-foreground text-sm py-4">
                  No client requests for this opportunity
                </div>
              </TabsContent>
              
              <TabsContent value="team-requests" className="space-y-3">
                <div className="text-center text-muted-foreground text-sm py-4">
                  No team requests for this opportunity
                </div>
              </TabsContent>
              
              <Button className="w-full mt-4" variant="outline">
                <Plus className="h-4 w-4 mr-2" />
                Create Task
              </Button>
            </Tabs>
          </CardContent>
        </Card>
      </div>

      {/* Navigation Tabs */}
      <Tabs defaultValue="stage" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="stage">Stage</TabsTrigger>
          <TabsTrigger value="deliverables">Deliverables</TabsTrigger>
          <TabsTrigger value="todo">To-do</TabsTrigger>
          <TabsTrigger value="communication">Communication</TabsTrigger>
          <TabsTrigger value="comments">Comments</TabsTrigger>
        </TabsList>
        <TabsContent value="stage" className="mt-6">
          <Card>
            <CardContent className="pt-6">
              <div className="text-center text-muted-foreground">
                Current stage: {opportunity.stage}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="deliverables" className="mt-6">
          <Card>
            <CardContent className="pt-6">
              <Button 
                onClick={() => handleTabNavigation('opportunity-info')}
                variant="outline" 
                className="w-full justify-start"
              >
                <FileText className="h-4 w-4 mr-2" />
                View Opportunity Information
                <ChevronRight className="h-4 w-4 ml-auto" />
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="todo" className="mt-6">
          <Card>
            <CardContent className="pt-6">
              <Button 
                onClick={() => handleTabNavigation('activity')}
                variant="outline" 
                className="w-full justify-start"
              >
                <CheckCircle2 className="h-4 w-4 mr-2" />
                View Opportunity Activity
                <ChevronRight className="h-4 w-4 ml-auto" />
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="communication" className="mt-6">
          <Card>
            <CardContent className="pt-6">
              <div className="text-center text-muted-foreground">
                Communication tools will be displayed here
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="comments" className="mt-6">
          <Card>
            <CardContent className="pt-6">
              <div className="text-center text-muted-foreground">
                Comments and discussions will be displayed here
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default OpportunitySummary;