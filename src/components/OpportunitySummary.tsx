import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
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
  User2
} from 'lucide-react';

const OpportunitySummary = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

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
    { name: 'Sourcing', completed: true },
    { name: 'Pre-screening', completed: false, current: true },
    { name: 'IC Review', completed: false },
    { name: 'Due Diligence', completed: false },
    { name: 'Execution', completed: false }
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

  const tasks = [
    {
      title: 'Research market trends',
      dueDate: 'Apr 30, 2024'
    }
  ];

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
      {/* Header */}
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
      </div>

      {/* Stage Progress */}
      <Card>
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">Stage & Deliverables</CardTitle>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>Target Close Date</span>
              <ChevronRight className="h-4 w-4" />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between mb-6">
            {stages.map((stage, index) => (
              <div key={stage.name} className="flex flex-col items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${
                  stage.completed ? 'bg-primary border-primary' : 
                  stage.current ? 'bg-primary border-primary' : 'border-muted'
                }`}>
                  {stage.completed ? (
                    <CheckCircle2 className="h-4 w-4 text-primary-foreground" />
                  ) : stage.current ? (
                    <CheckCircle2 className="h-4 w-4 text-primary-foreground" />
                  ) : (
                    <Circle className="h-4 w-4 text-muted-foreground" />
                  )}
                </div>
                <span className="text-xs mt-2 text-center">{stage.name}</span>
              </div>
            ))}
          </div>
          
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
              <h4 className="font-medium mb-3">Deliverables</h4>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <FileText className="h-4 w-4" />
                  <span>Prescreening Report</span>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="h-6 w-6 p-0 ml-auto"
                    onClick={() => navigate(`/opportunities/${id}/prescreening`)}
                  >
                    <ChevronRight className="h-3 w-3" />
                  </Button>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <TrendingUp className="h-4 w-4" />
                  <span>Investment Memo</span>
                  <Button variant="ghost" size="sm" className="h-6 w-6 p-0 ml-auto">
                    <ChevronRight className="h-3 w-3" />
                  </Button>
                </div>
              </div>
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

        {/* Tasks */}
        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="text-lg">Tasks</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {tasks.map((task, index) => (
                <div key={index} className="space-y-1">
                  <div className="text-sm font-medium">{task.title}</div>
                  <div className="text-xs text-muted-foreground">{task.dueDate}</div>
                </div>
              ))}
              <Button className="w-full" variant="outline">
                <Plus className="h-4 w-4 mr-2" />
                Create Task
              </Button>
            </div>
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