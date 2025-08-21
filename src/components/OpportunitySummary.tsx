import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Checkbox } from '@/components/ui/checkbox';
import { useTaskManagement } from '@/hooks/useTaskManagement';
import { CommentingSystem } from './CommentingSystem';
import ScheduleMeetingModal from './ScheduleMeetingModal';
import ComposeEmailModal from './ComposeEmailModal';
import TodoManagement from './TodoManagement';
import { CalendarDays, Users, Clock, Plus, FileText, TrendingUp, MessageCircle, CheckCircle2, Circle, ChevronRight, ChevronDown, Calendar, User2, Target, Search, Gavel, ThumbsUp, AlertTriangle, ArrowLeft, Edit, Share, Building, Download, Filter, CheckSquare } from 'lucide-react';
const OpportunitySummary = () => {
  const [isComposeEmailOpen, setIsComposeEmailOpen] = useState(false);
  const [emails, setEmails] = useState<any[]>([]);
  const [meetings, setMeetings] = useState<any[]>([]);
  const {
    id
  } = useParams<{
    id: string;
  }>();
  const navigate = useNavigate();
  const {
    tasks: allTasks,
    completeTask
  } = useTaskManagement();

  // Mock data - replace with actual data fetching
  const opportunity = {
    id: id || 'OP-2025-001',
    name: 'Nordic Healthcare Platform',
    assetClass: 'Private Equity',
    source: 'Manual Entry',
    created: '10/12/2024, 04:00',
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
    targetCloseDate: '2024-12-31',
    // Extended opportunity data
    assetManager: 'Nordic Ventures',
    geoAllocation: 'Nordic Region (60%), DACH (40%)',
    sectorFocus: 'Healthcare',
    investmentType: 'Growth Equity',
    closingDate: 'TBD',
    minMaxCommitment: 'TBD',
    investmentThesis: 'Leading digital health platform with strong market position.',
    priority: 'High',
    fullLegalName: 'Nordic Healthcare Digital Solutions AB',
    opportunityOwner: '',
    subAssetClass: 'Select sub-asset class...',
    subSector: '',
    opportunityDescription: 'Nordic Healthcare Platform is a leading digital healthcare ecosystem serving over 2M+ patients across Scandinavia with integrated telemedicine, electronic health records (EHR), and patient management solutions.',
    investmentSize: '$45,000,000',
    targetReturn: '18-25%',
    investmentPeriod: 'TBD'
  };
  const stages = [{
    name: 'New',
    completed: true,
    icon: Target
  }, {
    name: 'Pre-screening',
    completed: false,
    current: true,
    icon: Search
  }, {
    name: 'Due Diligence',
    completed: false,
    icon: FileText
  }, {
    name: 'IC Review',
    completed: false,
    icon: Gavel
  }, {
    name: 'Approved',
    completed: false,
    icon: ThumbsUp
  }];
  const deliverables = [{
    name: 'Prescreening Report',
    status: 'In progress',
    icon: Circle
  }, {
    name: 'Investment Memo',
    status: 'Not started',
    icon: FileText
  }];
  const staticMeetings = [{
    date: 'Apr 30, 2024',
    time: '10:00 AM',
    participants: ['John Doe', 'Sarah Lee'],
    additionalCount: 1
  }];

  // IC Meetings data for this opportunity
  const [selectedMeeting, setSelectedMeeting] = useState<string | null>(null);
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const icMeetings = [
    {
      id: 'ic-2025-001',
      title: 'Weekly IC Meeting - Q1 Review',
      date: '2024-01-22',
      time: '10:00 AM',
      status: 'Completed',
      attendees: ['Sarah Chen', 'Michael Rodriguez', 'Anna Larsson', 'David Kim'],
      opportunities: [opportunity.id],
      presenter: 'Sarah Chen',
      duration: '45 mins',
      decision: 'Proceed',
      minutes: {
        summary: 'Weekly IC meeting focusing on Q1 portfolio review and new opportunities assessment.',
        keyPoints: [
          'Strong revenue growth of 150% YoY',
          'Expanding into European markets',
          'Solid management team with proven track record'
        ],
        concerns: [
          'Increasing customer acquisition costs',
          'Competitive market pressures',
          'Dependency on key customers'
        ],
        votingResults: {
          proceed: 4,
          pass: 1,
          abstain: 0
        },
        actions: [
          {
            id: 'action-1',
            title: 'Complete financial due diligence',
            description: 'Conduct comprehensive financial analysis',
            assignee: 'Michael Rodriguez',
            dueDate: '2024-02-15',
            priority: 'High',
            status: 'In Progress',
            category: 'Financial'
          }
        ],
        decisions: [
          {
            id: 'decision-1',
            title: 'Investment Approval',
            description: 'Approve investment in Nordic Healthcare Platform',
            decision: 'Approved',
            conditions: ['Complete due diligence', 'Legal review'],
            opportunityId: opportunity.id
          }
        ]
      }
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed':
        return 'bg-green-100 text-green-800';
      case 'Scheduled':
        return 'bg-blue-100 text-blue-800';
      case 'In Progress':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  // Get tasks related to this opportunity
  const opportunityTasks = allTasks.filter(task => task.opportunity === opportunity.id);
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent':
        return 'text-destructive';
      case 'high':
        return 'text-orange-500';
      case 'medium':
        return 'text-yellow-500';
      default:
        return 'text-muted-foreground';
    }
  };
  
  const handleSaveEmail = (emailData: any) => {
    const newEmail = {
      id: `email-${Date.now()}`,
      ...emailData,
      timestamp: new Date(),
      isRead: true,
      type: 'sent'
    };
    setEmails(prev => [newEmail, ...prev]);
  };

  const handleSaveMeeting = (meetingData: any) => {
    const newMeeting = {
      id: `meeting-${Date.now()}`,
      ...meetingData,
      createdAt: new Date(),
      status: 'scheduled'
    };
    setMeetings(prev => [newMeeting, ...prev]);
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
  return <div className="space-y-6">
      {/* Header with Stage Progress */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            onClick={() => navigate('/opportunities')}
            className="p-2"
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>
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
        
        {/* Compact Stage Progress */}
        <div className="flex items-center gap-1">
          {stages.map((stage, index) => <div key={stage.name} className="flex items-center">
              <div className={`flex items-center gap-1 px-2 py-1 rounded-md transition-all ${stage.completed ? 'bg-primary text-primary-foreground' : stage.current ? 'bg-primary text-primary-foreground ring-2 ring-primary/30' : 'bg-muted text-muted-foreground'}`}>
                <stage.icon className="h-3 w-3" />
                <span className="text-xs font-medium">{stage.name}</span>
              </div>
              {index < stages.length - 1 && <ChevronRight className="h-3 w-3 mx-1 text-muted-foreground" />}
            </div>)}
        </div>
      </div>

      {/* Opportunity Summary - Modern Design */}
      <div className="bg-gradient-to-br from-card via-card to-muted/20 backdrop-blur-sm border border-border/50 rounded-2xl shadow-2xl overflow-hidden">
        {/* Modern Header */}
        <div className="relative bg-gradient-to-r from-muted/30 via-muted/20 to-accent/20 px-8 py-6 border-b border-border/20">
          <div className="absolute inset-0 bg-gradient-to-r from-muted/10 to-accent/10 opacity-70" />
          <div className="relative">
            <h2 className="text-3xl font-bold tracking-tight text-foreground">
              OPPORTUNITY OVERVIEW
            </h2>
            <p className="text-muted-foreground mt-2 font-medium">
              Complete investment analysis and key metrics
            </p>
          </div>
        </div>

        <div className="p-8 space-y-8">
          {/* Key Metrics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="bg-gradient-to-br from-green-50 to-green-100/50 dark:from-green-950/20 dark:to-green-900/10 border-green-200/50 dark:border-green-800/30 hover:shadow-lg transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-green-500/10 rounded-lg">
                    <TrendingUp className="h-5 w-5 text-green-600 dark:text-green-400" />
                  </div>
                  <span className="text-sm font-medium text-green-700 dark:text-green-300">Investment Size</span>
                </div>
                <div className="text-2xl font-bold text-green-800 dark:text-green-200">{opportunity.investmentSize}</div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-blue-50 to-blue-100/50 dark:from-blue-950/20 dark:to-blue-900/10 border-blue-200/50 dark:border-blue-800/30 hover:shadow-lg transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-blue-500/10 rounded-lg">
                    <Target className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <span className="text-sm font-medium text-blue-700 dark:text-blue-300">Target Return</span>
                </div>
                <div className="text-2xl font-bold text-blue-800 dark:text-blue-200">{opportunity.targetReturn}</div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-purple-50 to-purple-100/50 dark:from-purple-950/20 dark:to-purple-900/10 border-purple-200/50 dark:border-purple-800/30 hover:shadow-lg transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-purple-500/10 rounded-lg">
                    <Building className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                  </div>
                  <span className="text-sm font-medium text-purple-700 dark:text-purple-300">Asset Class</span>
                </div>
                <div className="text-lg font-bold text-purple-800 dark:text-purple-200">{opportunity.assetClass}</div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-orange-50 to-orange-100/50 dark:from-orange-950/20 dark:to-orange-900/10 border-orange-200/50 dark:border-orange-800/30 hover:shadow-lg transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-orange-500/10 rounded-lg">
                    <AlertTriangle className="h-5 w-5 text-orange-600 dark:text-orange-400" />
                  </div>
                  <span className="text-sm font-medium text-orange-700 dark:text-orange-300">Priority</span>
                </div>
                <Badge variant={opportunity.priority === 'High' ? 'destructive' : 'secondary'} className="text-lg font-bold px-3 py-1">
                  {opportunity.priority}
                </Badge>
              </CardContent>
            </Card>
          </div>

          {/* Main Information Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Investment Details */}
            <Card className="bg-gradient-to-br from-background to-muted/20 hover:shadow-lg transition-all duration-300">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg font-semibold text-primary flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Investment Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between items-center py-2 border-b border-border/30">
                    <span className="text-sm text-muted-foreground">Investment Type</span>
                    <Badge variant="outline" className="font-medium">{opportunity.investmentType}</Badge>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-border/30">
                    <span className="text-sm text-muted-foreground">Sector Focus</span>
                    <span className="font-medium">{opportunity.sectorFocus}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-border/30">
                    <span className="text-sm text-muted-foreground">Asset Manager</span>
                    <span className="font-medium">{opportunity.assetManager}</span>
                  </div>
                  <div className="flex justify-between items-start py-2">
                    <span className="text-sm text-muted-foreground">Geography</span>
                    <span className="font-medium text-right text-sm max-w-[60%]">{opportunity.geoAllocation}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Timeline & Status */}
            <Card className="bg-gradient-to-br from-background to-muted/20 hover:shadow-lg transition-all duration-300">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg font-semibold text-primary flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Timeline & Status
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between items-center py-2 border-b border-border/30">
                    <span className="text-sm text-muted-foreground">Current Stage</span>
                    <Badge variant="default" className="font-medium">{opportunity.stage}</Badge>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-border/30">
                    <span className="text-sm text-muted-foreground">Closing Date</span>
                    <span className="font-medium">{opportunity.closingDate}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-border/30">
                    <span className="text-sm text-muted-foreground">Created</span>
                    <span className="font-medium">{opportunity.created}</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-sm text-muted-foreground">Source</span>
                    <Badge variant="outline" className="font-medium">{opportunity.source}</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="bg-gradient-to-br from-background to-muted/20 hover:shadow-lg transition-all duration-300">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg font-semibold text-primary flex items-center gap-2">
                  <CheckSquare className="h-5 w-5" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button 
                  className="w-full justify-start" 
                  variant="ghost" 
                  onClick={() => navigate(`/opportunities/${id}/details`)}
                >
                  <FileText className="h-4 w-4 mr-3" />
                  View Full Details
                  <ChevronRight className="h-4 w-4 ml-auto" />
                </Button>
                <Button 
                  className="w-full justify-start" 
                  variant="ghost" 
                  onClick={() => navigate(`/opportunities/${id}/activity`)}
                >
                  <TrendingUp className="h-4 w-4 mr-3" />
                  Activity Timeline
                  <ChevronRight className="h-4 w-4 ml-auto" />
                </Button>
                <Button 
                  className="w-full justify-start" 
                  variant="ghost"
                >
                  <Share className="h-4 w-4 mr-3" />
                  Share Opportunity
                  <ChevronRight className="h-4 w-4 ml-auto" />
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Investment Thesis */}
          <Card className="bg-gradient-to-br from-accent/5 to-accent/10 border-accent/20 hover:shadow-lg transition-all duration-300">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg font-semibold text-primary flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Investment Thesis
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-background/50 backdrop-blur-sm p-6 rounded-xl border border-border/50">
                <p className="text-foreground leading-relaxed font-medium">{opportunity.investmentThesis}</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Stage */}
        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="text-lg">Stage</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center text-muted-foreground">
              Current stage: {opportunity.stage}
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
              {[...meetings, ...staticMeetings].map((meeting, index) => <div key={index} className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span>{meeting.date} {meeting.time}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <User2 className="h-4 w-4 text-muted-foreground" />
                    <div className="text-sm">
                      {meeting.participants.join(', ')}
                      {meeting.additionalCount > 0 && <span className="text-muted-foreground"> +{meeting.additionalCount} additional</span>}
                    </div>
                  </div>
                </div>)}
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
                {opportunityTasks.length > 0 ? opportunityTasks.slice(0, 3).map(task => <div key={task.id} className={`p-3 border rounded-lg space-y-2 ${isOverdue(task.dueDate) ? 'border-destructive/50 bg-destructive/5' : ''}`}>
                      <div className="flex items-start gap-3">
                        <Checkbox checked={task.completed} onCheckedChange={() => completeTask(task.id)} className="mt-0.5" />
                        <div className="flex-1 space-y-1">
                          <div className={`text-sm font-medium ${task.completed ? 'line-through text-muted-foreground' : ''}`}>
                            {task.title}
                          </div>
                          <div className="flex items-center gap-2 text-xs">
                            <Badge variant="outline" className={getPriorityColor(task.priority)}>
                              {task.priority}
                            </Badge>
                            <span className="text-muted-foreground">Due: {task.dueDate}</span>
                            {isOverdue(task.dueDate) && !task.completed && <AlertTriangle className="h-3 w-3 text-destructive" />}
                          </div>
                        </div>
                      </div>
                    </div>) : <div className="text-center text-muted-foreground text-sm py-4">
                    No tasks for this opportunity
                  </div>}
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
                Add New
              </Button>
            </Tabs>
          </CardContent>
        </Card>

      </div>


      {/* Navigation Tabs */}
      <Tabs defaultValue="stage" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="deliverables">Deliverables</TabsTrigger>
          <TabsTrigger value="todo">To-do</TabsTrigger>
          <TabsTrigger value="communication">Communication</TabsTrigger>
          <TabsTrigger value="meetings">Meetings</TabsTrigger>
          <TabsTrigger value="comments">Comments</TabsTrigger>
        </TabsList>
        <TabsContent value="meetings" className="mt-6">
          <div className="space-y-4">
            {/* Meeting Management Actions */}
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Meetings</h3>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={() => setShowScheduleModal(true)}>
                  <Calendar className="h-4 w-4 mr-2" />
                  Schedule Meeting
                </Button>
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
              </div>
            </div>

            {/* Meetings List */}
            {/* Scheduled Meetings */}
            {meetings.length > 0 && (
              <div className="space-y-4">
                <h4 className="text-md font-medium text-muted-foreground">Scheduled Meetings</h4>
                {meetings.map((meeting) => (
                  <Card key={meeting.id} className="border-l-4 border-l-green-500">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <Badge variant="default">Scheduled</Badge>
                            <Badge variant="outline" className={
                              meeting.type === 'due-diligence' ? 'border-blue-500 text-blue-700' :
                              meeting.type === 'management-presentation' ? 'border-purple-500 text-purple-700' :
                              meeting.type === 'ic-meeting' ? 'border-red-500 text-red-700' :
                              'border-gray-500 text-gray-700'
                            }>
                              {meeting.type?.replace('-', ' ') || 'General'}
                            </Badge>
                          </div>
                          <h4 className="font-semibold text-sm">{meeting.title}</h4>
                          <p className="text-xs text-muted-foreground">
                            {meeting.date} at {meeting.time}
                          </p>
                          {meeting.location && (
                            <p className="text-xs text-muted-foreground">
                              Location: {meeting.location}
                            </p>
                          )}
                        </div>
                        <span className="text-xs text-muted-foreground">
                          {meeting.createdAt.toLocaleString()}
                        </span>
                      </div>
                      {meeting.attendees && meeting.attendees.length > 0 && (
                        <div className="flex items-center gap-2 mt-2">
                          <span className="text-xs text-muted-foreground">Attendees:</span>
                          <div className="flex flex-wrap gap-1">
                            {meeting.attendees.split(',').map((attendee: string, idx: number) => (
                              <Badge key={idx} variant="outline" className="text-xs">
                                {attendee.trim()}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}
                      {meeting.agenda && meeting.agenda.length > 0 && (
                        <div className="mt-2">
                          <span className="text-xs text-muted-foreground">Agenda:</span>
                          <ul className="text-xs text-muted-foreground mt-1 ml-4">
                            {meeting.agenda.split('\n').filter((item: string) => item.trim()).map((item: string, idx: number) => (
                              <li key={idx} className="list-disc">{item.trim()}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {/* IC Meetings */}
            <div className="space-y-4">
              <h4 className="text-md font-medium text-muted-foreground">IC Meetings</h4>
            {icMeetings.map((meeting) => (
              <Card 
                key={meeting.id} 
                className={`hover:shadow-md transition-shadow ${
                  selectedMeeting === meeting.id ? 'ring-2 ring-primary' : ''
                }`}
              >
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-2">
                        <h4 className="text-lg font-semibold">{meeting.title}</h4>
                        <Badge className={getStatusColor(meeting.status)}>
                          {meeting.status}
                        </Badge>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <span>{meeting.date}</span>
                          <span>•</span>
                          <span>Created by {meeting.presenter}</span>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4" />
                          <span>{meeting.date} at {meeting.time}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <User2 className="h-4 w-4" />
                          <span>Presenter: {meeting.presenter}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4" />
                          <span>{meeting.duration}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Target className="h-4 w-4" />
                          <span>Decision: {meeting.decision}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="bg-green-50 text-green-700">
                        Final
                      </Badge>
                      <Button size="sm" variant="outline" onClick={(e) => e.stopPropagation()}>
                        <Download className="h-4 w-4 mr-1" />
                        Export
                      </Button>
                      <Button size="sm" variant="outline" onClick={(e) => e.stopPropagation()}>
                        <Edit className="h-4 w-4 mr-1" />
                        Edit
                      </Button>
                      {selectedMeeting === meeting.id ? (
                        <ChevronDown 
                          className="h-5 w-5 text-muted-foreground cursor-pointer" 
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedMeeting(null);
                          }}
                        />
                      ) : (
                        <ChevronRight 
                          className="h-5 w-5 text-muted-foreground cursor-pointer" 
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedMeeting(meeting.id);
                          }}
                        />
                      )}
                    </div>
                  </div>

                  {/* Expanded Meeting Details */}
                  {selectedMeeting === meeting.id && (
                    <div className="mt-6 pt-6 border-t">
                      <Tabs defaultValue="discussions" className="w-full" onClick={(e) => e.stopPropagation()}>
                        <TabsList className="grid w-full grid-cols-4">
                          <TabsTrigger value="discussions">Discussions</TabsTrigger>
                          <TabsTrigger value="decisions">Decisions</TabsTrigger>
                          <TabsTrigger value="actions">Actions</TabsTrigger>
                          <TabsTrigger value="agenda">Agenda</TabsTrigger>
                        </TabsList>
                        
                        <TabsContent value="discussions" className="mt-4">
                          <Card>
                            <CardContent className="pt-6">
                              <div className="space-y-6">
                                {/* Key Points */}
                                <div>
                                  <h5 className="font-semibold mb-3">Key Points:</h5>
                                  <div className="space-y-2">
                                    {meeting.minutes.keyPoints.map((point, index) => (
                                      <div key={index} className="flex items-start gap-2">
                                        <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5" />
                                        <span className="text-sm">{point}</span>
                                      </div>
                                    ))}
                                  </div>
                                </div>

                                {/* Concerns */}
                                <div>
                                  <h5 className="font-semibold mb-3">Concerns:</h5>
                                  <div className="space-y-2">
                                    {meeting.minutes.concerns.map((concern, index) => (
                                      <div key={index} className="flex items-start gap-2">
                                        <AlertTriangle className="h-4 w-4 text-yellow-500 mt-0.5" />
                                        <span className="text-sm">{concern}</span>
                                      </div>
                                    ))}
                                  </div>
                                </div>

                                {/* Voting Results */}
                                <div>
                                  <h5 className="font-semibold mb-3">Voting Results:</h5>
                                  <div className="flex items-center gap-6 text-sm">
                                    <div className="flex items-center gap-2">
                                      <span className="text-green-600 font-medium">Proceed: {meeting.minutes.votingResults.proceed}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                      <span className="text-red-600 font-medium">Pass: {meeting.minutes.votingResults.pass}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                      <span className="text-gray-600 font-medium">Abstain: {meeting.minutes.votingResults.abstain}</span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </TabsContent>
                        
                        <TabsContent value="decisions" className="mt-4">
                          <Card>
                            <CardContent className="pt-6">
                              <div className="space-y-4">
                                {meeting.minutes.decisions.map((decision, index) => (
                                  <div key={index} className="p-4 border rounded-lg">
                                    <div className="flex items-start justify-between mb-2">
                                      <h5 className="font-medium text-sm">{decision.title}</h5>
                                      <Badge variant="default" className="text-xs bg-green-100 text-green-800">
                                        {decision.decision}
                                      </Badge>
                                    </div>
                                    <p className="text-sm text-muted-foreground mb-3">{decision.description}</p>
                                    {decision.conditions && decision.conditions.length > 0 && (
                                      <div className="space-y-1">
                                        <span className="text-xs font-medium text-muted-foreground">Conditions:</span>
                                        {decision.conditions.map((condition, idx) => (
                                          <div key={idx} className="text-xs text-muted-foreground ml-2">
                                            • {condition}
                                          </div>
                                        ))}
                                      </div>
                                    )}
                                  </div>
                                ))}
                              </div>
                            </CardContent>
                          </Card>
                        </TabsContent>
                        
                        <TabsContent value="actions" className="mt-4">
                          <Card>
                            <CardContent className="pt-6">
                              <div className="space-y-3">
                                {meeting.minutes.actions.map((action, index) => (
                                  <div key={index} className="flex items-start gap-3 p-3 border rounded-lg">
                                    <CheckCircle2 className={`h-4 w-4 mt-0.5 ${
                                      action.status === 'Completed' ? 'text-green-500' : 'text-muted-foreground'
                                    }`} />
                                    <div className="flex-1">
                                      <p className="text-sm font-medium">{action.title}</p>
                                      <p className="text-xs text-muted-foreground mt-1">{action.description}</p>
                                      <div className="flex items-center gap-4 mt-2">
                                        <Badge variant="outline" className="text-xs">
                                          {action.assignee}
                                        </Badge>
                                        <span className="text-xs text-muted-foreground">
                                          Due: {action.dueDate}
                                        </span>
                                        <Badge variant={action.priority === 'High' ? 'destructive' : 'secondary'} className="text-xs">
                                          {action.priority}
                                        </Badge>
                                        <Badge variant="outline" className="text-xs">
                                          {action.status}
                                        </Badge>
                                      </div>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </CardContent>
                          </Card>
                        </TabsContent>
                        
                        <TabsContent value="agenda" className="mt-4">
                          <Card>
                            <CardContent className="pt-6">
                              <div className="text-center py-8 text-muted-foreground">
                                <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
                                <p>Meeting agenda details would be displayed here</p>
                              </div>
                            </CardContent>
                          </Card>
                        </TabsContent>
                      </Tabs>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
            </div>
          </div>
        </TabsContent>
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
              <div className="space-y-3">
                {deliverables.map((deliverable, index) => <div key={index} className="flex items-center justify-between p-3 border rounded-lg cursor-pointer hover:bg-muted/50 transition-colors" onClick={() => {
                if (deliverable.name === 'Prescreening Report') {
                  navigate(`/opportunities/${id}/prescreening`);
                } else if (deliverable.name === 'Investment Memo') {
                  navigate(`/opportunities/${id}/memo`);
                }
              }}>
                    <div className="flex items-center gap-3">
                      <deliverable.icon className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium">{deliverable.name}</span>
                    </div>
                    <Badge variant="secondary">{deliverable.status}</Badge>
                  </div>)}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="todo" className="mt-6">
          <TodoManagement opportunityId={opportunity.id} />
        </TabsContent>
        <TabsContent value="communication" className="mt-6">
          <Card>
            <CardContent className="pt-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">Communications</h3>
                <Button onClick={() => setIsComposeEmailOpen(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Compose Email
                </Button>
              </div>
              
              <div className="space-y-4">
                {emails.length > 0 ? (
                  emails.map((email) => (
                    <Card key={email.id} className="border-l-4 border-l-blue-500">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <Badge variant={email.type === 'sent' ? 'default' : 'secondary'}>
                                {email.type === 'sent' ? 'Sent' : 'Received'}
                              </Badge>
                              <Badge variant="outline" className={
                                email.priority === 'high' ? 'border-red-500 text-red-700' :
                                email.priority === 'medium' ? 'border-yellow-500 text-yellow-700' :
                                'border-green-500 text-green-700'
                              }>
                                {email.priority} priority
                              </Badge>
                            </div>
                            <h4 className="font-semibold text-sm">{email.subject}</h4>
                            <p className="text-xs text-muted-foreground">
                              {email.type === 'sent' ? `To: ${email.to}` : `From: ${email.from}`}
                            </p>
                          </div>
                          <span className="text-xs text-muted-foreground">
                            {email.timestamp.toLocaleString()}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground line-clamp-2">
                          {email.message}
                        </p>
                        <div className="flex items-center gap-2 mt-2">
                          <Badge variant="outline" className="text-xs">
                            {email.category}
                          </Badge>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                ) : (
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium">Recent Communications</h4>
                          <p className="text-sm text-muted-foreground">
                            All emails related to this opportunity will appear here
                          </p>
                        </div>
                        <Badge variant="outline">0 emails</Badge>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="comments" className="mt-6">
          <Card>
            <CardContent className="pt-6">
             <CommentingSystem 
               opportunityId={opportunity.id} 
               mode="view"
             />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Schedule Meeting Modal */}
      <ScheduleMeetingModal 
        open={showScheduleModal}
        onOpenChange={setShowScheduleModal}
        onSave={handleSaveMeeting}
        opportunityId={opportunity.id}
        opportunityName={opportunity.name}
      />

      {/* Compose Email Modal */}
      <ComposeEmailModal 
        isOpen={isComposeEmailOpen}
        onClose={() => setIsComposeEmailOpen(false)}
        onSave={handleSaveEmail}
        opportunityId={opportunity.id}
        opportunityName={opportunity.name}
      />
    </div>;
};
export default OpportunitySummary;