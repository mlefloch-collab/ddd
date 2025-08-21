import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Separator } from '@/components/ui/separator';
import { Checkbox } from '@/components/ui/checkbox';
import { useTaskManagement } from '@/hooks/useTaskManagement';
import { CommentingSystem } from './CommentingSystem';
import ScheduleMeetingModal from './ScheduleMeetingModal';
import ComposeEmailModal from './ComposeEmailModal';
import TodoManagement from './TodoManagement';
import { CalendarDays, Users, Clock, Plus, FileText, TrendingUp, MessageCircle, CheckCircle2, Circle, ChevronRight, ChevronDown, Calendar, User2, Target, Search, Gavel, ThumbsUp, AlertTriangle, ArrowLeft, Edit, Share, Building, Download, Filter, CheckSquare, Sparkles, Bot, Star, Eye, Award, ChevronLeft, Upload, Settings, BarChart3, Archive, Shield } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { useToast } from '@/components/ui/use-toast';
import { CustomReportGenerator } from './CustomReportGenerator';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
const OpportunitySummary = () => {
  const [isComposeEmailOpen, setIsComposeEmailOpen] = useState(false);
  const [emails, setEmails] = useState<any[]>([]);
  const [isOpportunityInfoCollapsed, setIsOpportunityInfoCollapsed] = useState(false);
  const [meetings, setMeetings] = useState<any[]>([]);
  const [showActionsMenu, setShowActionsMenu] = useState(false);
  const [showCustomReportModal, setShowCustomReportModal] = useState(false);
  const [aiSummary, setAiSummary] = useState<string>('');
  const [perplexityApiKey, setPerplexityApiKey] = useState<string>('');
  const [isGeneratingSummary, setIsGeneratingSummary] = useState(false);
  const { toast } = useToast();
  
  // Generate AI summary function
  const generateAISummary = async () => {
    if (!perplexityApiKey.trim()) {
      toast({
        title: "API Key Required",
        description: "Please enter your Perplexity API key to generate AI summary.",
        variant: "destructive",
      });
      return;
    }

    setIsGeneratingSummary(true);
    try {
      const response = await fetch('https://api.perplexity.ai/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${perplexityApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'llama-3.1-sonar-small-128k-online',
          messages: [
            {
              role: 'system',
              content: 'You are an investment analyst. Provide a concise summary of investment opportunities and their latest activities. Be precise and professional.'
            },
            {
              role: 'user',
              content: `Analyze this investment opportunity and provide a brief summary including latest market activities:
              
              Name: ${opportunity.name}
              Description: ${opportunity.opportunityDescription}
              Asset Class: ${opportunity.assetClass}
              Sector: ${opportunity.sector}
              Geography: ${opportunity.geography}
              Investment Size: ${opportunity.investmentSize}
              Target Return: ${opportunity.targetReturn}
              Current Stage: ${opportunity.stage}
              
              Please provide a 2-3 sentence summary of this opportunity and any relevant market activities or trends in this sector.`
            }
          ],
          temperature: 0.2,
          top_p: 0.9,
          max_tokens: 300,
          return_images: false,
          return_related_questions: false,
          search_recency_filter: 'month',
          frequency_penalty: 1,
          presence_penalty: 0
        }),
      });

      const data = await response.json();
      if (data.choices && data.choices[0]) {
        setAiSummary(data.choices[0].message.content);
        toast({
          title: "AI Summary Generated",
          description: "Successfully generated opportunity summary with latest activities.",
        });
      } else {
        throw new Error('Invalid response format');
      }
    } catch (error) {
      console.error('Error generating AI summary:', error);
      toast({
        title: "Error",
        description: "Failed to generate AI summary. Please check your API key and try again.",
        variant: "destructive",
      });
    } finally {
      setIsGeneratingSummary(false);
    }
  };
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
  const staticMeetings = [
    {
      name: 'Due Diligence Review',
      date: 'Apr 30, 2024',
      time: '10:00 AM',
      participants: ['John Doe', 'Sarah Lee'],
      additionalCount: 1
    },
    {
      name: 'Management Presentation',
      date: 'May 2, 2024',
      time: '2:00 PM',
      participants: ['Michael Rodriguez', 'Anna Larsson'],
      additionalCount: 0
    },
    {
      name: 'Investment Committee Meeting',
      date: 'May 5, 2024',
      time: '9:30 AM',
      participants: ['David Kim', 'Emily Chen'],
      additionalCount: 2
    },
    {
      name: 'Final Review Session',
      date: 'May 8, 2024',
      time: '11:15 AM',
      participants: ['Robert Johnson', 'Lisa Wang', 'Mark Thompson'],
      additionalCount: 0
    }
  ];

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
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-background border border-border rounded-lg px-8 py-6">
        <div className="flex items-start justify-between gap-8">
          {/* Left Section */}
          <div className="flex items-start gap-4 flex-1">
            <Button
              variant="ghost"
              onClick={() => navigate('/opportunities')}
              className="p-2 mt-1"
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <div className="flex-1 min-w-0">
              <h1 className="text-3xl font-bold text-foreground mb-3">{opportunity.name}</h1>
              
              {/* Tags/Badges Section */}
              <div className="flex items-center gap-2 mb-4">
                <Badge variant="default" className="bg-blue-100 text-blue-800 hover:bg-blue-200">
                  {opportunity.stage}
                </Badge>
                <Badge variant="outline" className="border-border">
                  {opportunity.assetClass}
                </Badge>
                <Badge variant="outline" className="border-border">
                  {opportunity.source}
                </Badge>
                <Badge variant="outline" className="text-muted-foreground border-border">
                  Created: {opportunity.created}
                </Badge>
              </div>
              
              <p className="text-sm text-muted-foreground leading-relaxed max-w-4xl">
                {opportunity.opportunityDescription}
              </p>
            </div>
          </div>
          
          {/* Right Section */}
          <div className="flex flex-col items-end gap-4 flex-shrink-0">
            {/* Actions Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="default" className="min-w-[120px]">
                  <Settings className="h-4 w-4 mr-2" />
                  Actions
                  <ChevronDown className="h-4 w-4 ml-2" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuItem onClick={() => navigate(`/opportunities/${id}/memo`)}>
                  <FileText className="h-4 w-4 mr-2" />
                  Generate Investment Memo
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate(`/opportunities/${id}/prescreening`)}>
                  <BarChart3 className="h-4 w-4 mr-2" />
                  View Sniff Test Report
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <FileText className="h-4 w-4 mr-2" />
                  Due Diligence Questionnaire
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <CheckSquare className="h-4 w-4 mr-2" />
                  Tasks & Requests
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => navigate(`/opportunities/${id}/details`)}>
                  <Edit className="h-4 w-4 mr-2" />
                  Edit Opportunity
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Settings className="h-4 w-4 mr-2" />
                  Quick Edit
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Archive className="h-4 w-4 mr-2" />
                  Archive Opportunity
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Assigned Owner */}
            <div className="flex items-center gap-3 bg-muted/30 rounded-lg px-4 py-2">
              <div className="text-right">
                <span className="text-xs text-muted-foreground block">Assigned Owner</span>
                <span className="text-sm font-medium">{opportunity.assignedOwner.name}</span>
              </div>
              <Avatar className="h-10 w-10">
                <AvatarImage src={opportunity.assignedOwner.avatar} />
                <AvatarFallback className="text-sm font-medium">{opportunity.assignedOwner.initials}</AvatarFallback>
              </Avatar>
            </div>
          </div>
        </div>
      </div>

      {/* Main Tabs */}
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">OVERVIEW</TabsTrigger>
          <TabsTrigger value="activities">ACTIVITIES</TabsTrigger>
          <TabsTrigger value="activity-stream">ACTIVITY STREAM</TabsTrigger>
          <TabsTrigger value="deal-properties">ALL DEAL PROPERTIES</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-6">

      {/* Collapsible Left Sidebar - Opportunity Information */}
      <div className="flex min-h-screen">
        <Collapsible 
          open={!isOpportunityInfoCollapsed} 
          onOpenChange={(open) => setIsOpportunityInfoCollapsed(!open)}
          className="flex"
        >
          <div className={`${isOpportunityInfoCollapsed ? 'w-12' : 'w-80'} transition-all duration-300 border-r bg-card`}>
            <CollapsibleTrigger asChild>
              <Button 
                variant="ghost" 
                size="sm" 
                className="absolute top-4 right-2 z-10 h-8 w-8 p-0"
              >
                {isOpportunityInfoCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
              </Button>
            </CollapsibleTrigger>
            
            <CollapsibleContent className="h-full overflow-y-auto">
              <div className="p-4 space-y-4">
                <div className="pr-8">
                  <h2 className="text-lg font-semibold mb-4">Opportunity Information</h2>
                </div>
              {/* Fund Template Opportunity Information */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-muted-foreground">Opportunity Name</span>
                  <span className="text-sm font-medium text-right">{opportunity.name}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-muted-foreground">Asset Manager</span>
                  <span className="text-sm font-medium">{opportunity.assetManager}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-muted-foreground">Asset Class</span>
                  <span className="text-sm font-medium">{opportunity.assetClass}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-muted-foreground">Sub Asset Class</span>
                  <span className="text-sm font-medium">{opportunity.subAssetClass}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-muted-foreground">Geography</span>
                  <span className="text-sm font-medium">{opportunity.geography}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-muted-foreground">Investment Strategy</span>
                  <span className="text-sm font-medium">{opportunity.investmentType}</span>
                </div>
              </div>

              <Separator />

              {/* Investment Terms */}
              <div className="space-y-3">
                <h4 className="text-sm font-semibold text-foreground">Investment Terms</h4>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-muted-foreground">Fund Size</span>
                  <span className="text-sm font-medium">{opportunity.fundSize}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-muted-foreground">Target IRR Range</span>
                  <span className="text-sm font-medium">{opportunity.irrTarget}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-muted-foreground">Target MOIC Range</span>
                  <span className="text-sm font-medium">2.5x - 3.5x</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-muted-foreground">Target Yield Range</span>
                  <span className="text-sm font-medium">8% - 12%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-muted-foreground">Target Holding Period</span>
                  <span className="text-sm font-medium">5-7 years</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-muted-foreground">Ticket Size</span>
                  <span className="text-sm font-medium">{opportunity.ticketSize}</span>
                </div>
              </div>

              <Separator />

              {/* Timeline & Process */}
              <div className="space-y-3">
                <h4 className="text-sm font-semibold text-foreground">Timeline & Process</h4>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-muted-foreground">Receive Date</span>
                  <span className="text-sm font-medium">{opportunity.created}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-muted-foreground">Expected IC Date</span>
                  <span className="text-sm font-medium">TBD</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-muted-foreground">Closing Date</span>
                  <span className="text-sm font-medium">{opportunity.closingDate}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-muted-foreground">Current Stage</span>
                  <span className="text-sm font-medium">{opportunity.fundStage}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-muted-foreground">Deal Type</span>
                  <span className="text-sm font-medium">{opportunity.dealType}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-muted-foreground">Sector</span>
                  <span className="text-sm font-medium">{opportunity.sector}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-muted-foreground">Linked Contact</span>
                  <span className="text-sm font-medium">{opportunity.linkedContact}</span>
                </div>
              </div>

              {/* See All Details Link */}
              <div className="pt-4 border-t border-border">
                <Button 
                  variant="outline" 
                  className="w-full" 
                  onClick={() => navigate(`/opportunities/${id}/details`)}
                >
                  <Eye className="h-4 w-4 mr-2" />
                  See All Details
                </Button>
              </div>
                </div>
            </CollapsibleContent>
          </div>
        </Collapsible>

        {/* Main Content Area */}
        <div className="flex-1 p-6 space-y-6">
          {/* Stage & Deliverables */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg font-semibold">Stage</CardTitle>
              <div className="text-sm text-muted-foreground flex items-center gap-1">
                <span>Target Close Date:</span>
                <span className="font-medium">{opportunity.targetCloseDate || opportunity.closingDate || 'TBD'}</span>
                <ChevronRight className="h-4 w-4" />
              </div>
            </CardHeader>
            <CardContent>
              {/* Progress Steps */}
              <div className="flex items-center justify-between mb-6">
                {[
                  { name: 'New', icon: Star, completed: true },
                  { name: 'Pre-screening', icon: Search, completed: false, current: true },
                  { name: 'Due Diligence', icon: FileText, completed: false },
                  { name: 'IC Review', icon: Gavel, completed: false },
                  { name: 'Approved', icon: Award, completed: false }
                ].map((stage, index) => (
                  <div key={stage.name} className="flex flex-col items-center animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300 hover-scale ${
                      stage.completed 
                        ? 'bg-green-500 border-green-500 text-white shadow-lg' 
                        : stage.current 
                          ? 'bg-primary border-primary text-primary-foreground shadow-md ring-2 ring-primary/30' 
                          : 'bg-background border-border text-muted-foreground hover:border-primary/50'
                    }`}>
                      <stage.icon className={`h-5 w-5 ${stage.completed ? 'animate-scale-in' : ''}`} />
                    </div>
                    <span className={`text-xs font-medium mt-2 transition-colors ${
                      stage.completed 
                        ? 'text-green-600' 
                        : stage.current 
                          ? 'text-primary font-semibold' 
                          : 'text-muted-foreground'
                    }`}>
                      {stage.name}
                    </span>
                  </div>
                ))}
              </div>

              {/* Deliverables List */}
            </CardContent>
          </Card>

          {/* Deliverables */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Deliverables</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {deliverables.map((deliverable, index) => (
                <div 
                  key={index} 
                  className="flex items-center justify-between p-3 border rounded-lg cursor-pointer hover:bg-muted/50 transition-colors"
                  onClick={() => {
                    if (deliverable.name === 'Prescreening Report') {
                      navigate(`/opportunities/${id}/prescreening`);
                    } else if (deliverable.name === 'Investment Memo') {
                      navigate(`/opportunities/${id}/memo`);
                    }
                  }}
                >
                  <div className="flex items-center gap-3">
                    <deliverable.icon className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm font-medium">{deliverable.name}</span>
                  </div>
                  <Badge variant="secondary" className="text-xs">{deliverable.status}</Badge>
                </div>
              ))}
            </CardContent>
          </Card>


          {/* Meetings and Tasks Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Meetings */}
            <Card className="flex flex-col h-full">
              <CardHeader>
                <CardTitle className="text-lg font-semibold">Upcoming Meetings</CardTitle>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col">
                <div className="flex-1 space-y-4">
                  {staticMeetings.map((meeting, index) => (
                    <div key={index} className="border-l-2 border-primary/20 pl-3 space-y-2">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-primary" />
                        <span className="text-sm font-medium">{meeting.name}</span>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span>{meeting.date}</span>
                        <span>•</span>
                        <span>{meeting.time}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span>{meeting.participants.join(', ')}</span>
                        {meeting.additionalCount > 0 && (
                          <span className="text-xs">+{meeting.additionalCount} additional</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                <Button 
                  variant="default" 
                  size="sm" 
                  className="w-full mt-4"
                  onClick={() => setShowScheduleModal(true)}
                >
                  Schedule Meeting
                </Button>
              </CardContent>
            </Card>

            {/* Tasks */}
            <Card className="flex flex-col h-full">
              <CardHeader>
                <CardTitle className="text-lg font-semibold">New Tasks</CardTitle>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col">
                <div className="flex-1">
                  <div className="space-y-4">
                    {/* Show existing tasks from task management */}
                    {opportunityTasks.length > 0 && (
                      <div className="space-y-3">
                        {opportunityTasks.slice(0, 2).map((task) => (
                          <div key={task.id} className="border-l-2 border-gray-200 pl-3 space-y-2">
                            <div className="flex items-center gap-2">
                              <CheckSquare className="h-4 w-4 text-muted-foreground" />
                              <div className="text-sm font-medium">{task.title}</div>
                            </div>
                            <div className="flex items-center justify-between">
                              <div className="text-xs text-muted-foreground">{task.dueDate}</div>
                              <div className="text-xs text-muted-foreground">Assigned: {task.assignee || 'Unassigned'}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                    
                    {/* Always show static tasks */}
                    <div className="border-l-2 border-primary/20 pl-3 space-y-2">
                      <div className="flex items-center gap-2">
                        <CheckSquare className="h-4 w-4 text-primary" />
                        <div className="text-sm font-medium">Research market trends</div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="text-xs text-muted-foreground">Apr 30, 2024</div>
                        <div className="text-xs text-muted-foreground">Assigned: Sarah Lee</div>
                      </div>
                    </div>
                    <div className="border-l-2 border-primary/20 pl-3 space-y-2">
                      <div className="flex items-center gap-2">
                        <CheckSquare className="h-4 w-4 text-primary" />
                        <div className="text-sm font-medium">Complete financial analysis</div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="text-xs text-muted-foreground">May 3, 2024</div>
                        <div className="text-xs text-muted-foreground">Assigned: Michael Rodriguez</div>
                      </div>
                    </div>
                    <div className="border-l-2 border-primary/20 pl-3 space-y-2">
                      <div className="flex items-center gap-2">
                        <CheckSquare className="h-4 w-4 text-primary" />
                        <div className="text-sm font-medium">Prepare management presentation</div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="text-xs text-muted-foreground">May 7, 2024</div>
                        <div className="text-xs text-muted-foreground">Assigned: Anna Larsson</div>
                      </div>
                    </div>
                    <div className="border-l-2 border-primary/20 pl-3 space-y-2">
                      <div className="flex items-center gap-2">
                        <CheckSquare className="h-4 w-4 text-primary" />
                        <div className="text-sm font-medium">Update investment memo</div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="text-xs text-muted-foreground">May 10, 2024</div>
                        <div className="text-xs text-muted-foreground">Assigned: David Kim</div>
                      </div>
                    </div>
                    
                    {/* Indication for more tasks */}
                    <div className="pt-2 border-t border-border">
                      <p className="text-xs text-muted-foreground text-center">
                        View all tasks in the <span className="font-medium">To-do</span> tab below
                      </p>
                    </div>
                  </div>
                </div>
                <Button variant="default" size="sm" className="w-full mt-4">
                  Create Task
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
        </TabsContent>

        <TabsContent value="activities" className="mt-6">
          {/* Navigation Tabs */}
          <Tabs defaultValue="deliverables" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="deliverables">Deliverables</TabsTrigger>
              <TabsTrigger value="todo">To-do</TabsTrigger>
              <TabsTrigger value="communication">Communication</TabsTrigger>
              <TabsTrigger value="comments">Comments</TabsTrigger>
            </TabsList>

            <TabsContent value="deliverables" className="mt-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="text-lg font-semibold">Deliverables</CardTitle>
                  <Button onClick={() => setShowCustomReportModal(true)} size="sm" variant="outline">
                    <Plus className="h-4 w-4 mr-2" />
                    Create Custom Report
                  </Button>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {deliverables.map((deliverable, index) => (
                      <div 
                        key={index} 
                        className="flex items-center justify-between p-4 border rounded-lg cursor-pointer hover:bg-muted/50 transition-colors" 
                        onClick={() => {
                          if (deliverable.name === 'Prescreening Report') {
                            navigate(`/opportunities/${id}/prescreening`);
                          } else if (deliverable.name === 'Investment Memo') {
                            navigate(`/opportunities/${id}/memo`);
                          }
                        }}
                      >
                        <div className="flex items-center gap-3">
                          <deliverable.icon className="h-5 w-5 text-muted-foreground" />
                          <span className="font-medium">{deliverable.name}</span>
                        </div>
                        <Badge variant="secondary">{deliverable.status}</Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="todo" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg font-semibold">To-do Tasks</CardTitle>
                </CardHeader>
                <CardContent>
                  <TodoManagement opportunityId={opportunity.id} />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="communication" className="mt-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="text-lg font-semibold">Communications</CardTitle>
                  <Button onClick={() => setIsComposeEmailOpen(true)} size="sm" variant="outline">
                    <Plus className="h-4 w-4 mr-2" />
                    Compose Email
                  </Button>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {emails.length > 0 ? (
                      emails.map((email) => (
                        <div key={email.id} className="border rounded-lg p-4 border-l-4 border-l-primary">
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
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
                              <h4 className="font-semibold text-sm mb-1">{email.subject}</h4>
                              <p className="text-xs text-muted-foreground">
                                {email.type === 'sent' ? `To: ${email.to}` : `From: ${email.from}`}
                              </p>
                            </div>
                            <span className="text-xs text-muted-foreground">
                              {email.timestamp.toLocaleString()}
                            </span>
                          </div>
                          <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
                            {email.message}
                          </p>
                          <div className="flex items-center gap-2">
                            <Badge variant="outline" className="text-xs">
                              {email.category}
                            </Badge>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="border rounded-lg p-4 text-center">
                        <div className="flex flex-col items-center gap-2">
                          <MessageCircle className="h-8 w-8 text-muted-foreground" />
                          <div>
                            <h4 className="font-medium">No Communications Yet</h4>
                            <p className="text-sm text-muted-foreground">
                              All emails related to this opportunity will appear here
                            </p>
                          </div>
                          <Badge variant="outline">0 emails</Badge>
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="comments" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg font-semibold">Comments & Notes</CardTitle>
                </CardHeader>
                <CardContent>
                  <CommentingSystem 
                    opportunityId={opportunity.id} 
                    mode="view"
                  />
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </TabsContent>

        <TabsContent value="activity-stream" className="mt-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-lg font-semibold">Activity Stream</CardTitle>
                <p className="text-sm text-muted-foreground mt-1">Complete timeline of opportunity lifecycle</p>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm">
                  All Activities
                  <ChevronDown className="h-4 w-4 ml-2" />
                </Button>
                <Button variant="outline" size="sm">
                  <Calendar className="h-4 w-4 mr-2" />
                  Filter by Date
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Today's Activities */}
                <div>
                  <h3 className="text-sm font-semibold text-foreground mb-4">Today - December 15, 2024</h3>
                  <div className="space-y-4">
                    {/* Field Updated Activity */}
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                        <Edit className="h-4 w-4 text-blue-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-sm font-medium">Field Updated</span>
                          <span className="text-xs text-muted-foreground">15:30</span>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">
                          Sarah Lee updated the Investment Thesis field
                        </p>
                        <div className="bg-muted/50 rounded-lg p-3 text-sm">
                          <div className="font-medium text-foreground mb-2">Investment Thesis</div>
                          <div className="space-y-1">
                            <p className="line-through text-muted-foreground">Leading digital health platform with strong market position.</p>
                            <p className="text-foreground">Leading digital health platform with strong market position and proven scalability across Nordic markets with expansion potential.</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Document Uploaded Activity */}
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                        <Upload className="h-4 w-4 text-green-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-sm font-medium">Document Uploaded</span>
                          <span className="text-xs text-muted-foreground">14:15</span>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">
                          Michael Chen uploaded financial statements
                        </p>
                        <div className="flex items-center gap-2 p-2 bg-muted/50 rounded-lg">
                          <FileText className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm font-medium">Nordic_Healthcare_Financials_Q3_2024.pdf</span>
                          <span className="text-xs text-muted-foreground ml-auto">2.3 MB</span>
                        </div>
                      </div>
                    </div>

                    {/* Comment Added Activity */}
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
                        <MessageCircle className="h-4 w-4 text-purple-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-sm font-medium">Comment Added</span>
                          <span className="text-xs text-muted-foreground">11:45</span>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">
                          Anna Larsson commented on Due Diligence section
                        </p>
                        <div className="bg-muted/50 rounded-lg p-3">
                          <p className="text-sm text-foreground">
                            "The market analysis looks comprehensive. Need to verify the TAM calculations for DACH region expansion."
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Yesterday's Activities */}
                <div>
                  <h3 className="text-sm font-semibold text-foreground mb-4">Yesterday - December 14, 2024</h3>
                  <div className="space-y-4">
                    {/* Status Changed Activity */}
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center flex-shrink-0">
                        <TrendingUp className="h-4 w-4 text-orange-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-sm font-medium">Status Changed</span>
                          <span className="text-xs text-muted-foreground">16:22</span>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          David Kim moved opportunity from <span className="font-medium">New</span> to <span className="font-medium">Pre-screening</span>
                        </p>
                      </div>
                    </div>

                    {/* Meeting Scheduled Activity */}
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                        <Calendar className="h-4 w-4 text-blue-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-sm font-medium">Meeting Scheduled</span>
                          <span className="text-xs text-muted-foreground">09:30</span>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          Sarah Lee scheduled "Due Diligence Review" for December 20, 2024 at 10:00 AM
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="deal-properties" className="mt-6">
          <div className="space-y-6">
            {/* Visibility Level Filter */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-2">
                <Eye className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">Detail Level:</span>
                <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                  L0 Basic
                </Badge>
              </div>
            </div>

            {/* Key Metrics Overview */}
            <div className="space-y-4">
              <h2 className="text-xl font-semibold">Key Investment Metrics</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card className="p-4 hover:shadow-lg transition-shadow duration-200">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <Building className="h-5 w-5 text-blue-600" />
                      <span className="text-sm font-medium text-muted-foreground">Investment Size</span>
                    </div>
                    <Badge variant="outline" className="text-xs bg-green-50 text-green-700 border-green-200">
                      L0
                    </Badge>
                  </div>
                  <div className="text-2xl font-bold">{opportunity.investmentSize}</div>
                  <div className="text-sm text-muted-foreground">Available allocation</div>
                </Card>

                <Card className="p-4 hover:shadow-lg transition-shadow duration-200">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <TrendingUp className="h-5 w-5 text-green-600" />
                      <span className="text-sm font-medium text-muted-foreground">Target Return</span>
                    </div>
                    <Badge variant="outline" className="text-xs bg-green-50 text-green-700 border-green-200">
                      L0
                    </Badge>
                  </div>
                  <div className="text-2xl font-bold">{opportunity.targetReturn}</div>
                  <div className="text-sm text-muted-foreground">IRR projection</div>
                </Card>

                <Card className="p-4 hover:shadow-lg transition-shadow duration-200">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <Shield className="h-5 w-5 text-purple-600" />
                      <span className="text-sm font-medium text-muted-foreground">Investment Type</span>
                    </div>
                    <Badge variant="outline" className="text-xs bg-green-50 text-green-700 border-green-200">
                      L0
                    </Badge>
                  </div>
                  <div className="text-2xl font-bold">{opportunity.investmentType}</div>
                  <div className="text-sm text-muted-foreground">Deal structure</div>
                </Card>

                <Card className="p-4 hover:shadow-lg transition-shadow duration-200">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <Clock className="h-5 w-5 text-orange-600" />
                      <span className="text-sm font-medium text-muted-foreground">Investment Period</span>
                    </div>
                    <Badge variant="outline" className="text-xs bg-green-50 text-green-700 border-green-200">
                      L0
                    </Badge>
                  </div>
                  <div className="text-2xl font-bold">{opportunity.investmentPeriod}</div>
                  <div className="text-sm text-muted-foreground">Investment period</div>
                </Card>
              </div>
            </div>

            {/* Opportunity Overview Section */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-xl font-semibold flex items-center gap-2">
                      <Building className="h-5 w-5" />
                      Opportunity Overview
                    </CardTitle>
                    <p className="text-muted-foreground mt-1">Core investment details and thesis</p>
                  </div>
                  <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                    6 fields
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <Card className="p-4 hover:shadow-lg transition-shadow duration-200">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <span className="text-sm font-medium text-muted-foreground">Asset Manager</span>
                        <div className="flex items-center space-x-2 mt-1">
                          <Building className="h-4 w-4 text-muted-foreground" />
                          <span className="font-medium">{opportunity.assetManager}</span>
                        </div>
                      </div>
                      <Badge variant="outline" className="text-xs bg-green-50 text-green-700 border-green-200">
                        L0
                      </Badge>
                    </div>
                  </Card>
                  
                  <Card className="p-4 hover:shadow-lg transition-shadow duration-200">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <span className="text-sm font-medium text-muted-foreground">Geography</span>
                        <div className="font-medium mt-1">{opportunity.geography}</div>
                      </div>
                      <Badge variant="outline" className="text-xs bg-green-50 text-green-700 border-green-200">
                        L0
                      </Badge>
                    </div>
                  </Card>
                  
                  <Card className="p-4 hover:shadow-lg transition-shadow duration-200">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <span className="text-sm font-medium text-muted-foreground">Sector Focus</span>
                        <div className="font-medium mt-1">{opportunity.sector}</div>
                      </div>
                      <Badge variant="outline" className="text-xs bg-green-50 text-green-700 border-green-200">
                        L0
                      </Badge>
                    </div>
                  </Card>
                  
                  <Card className="p-4 hover:shadow-lg transition-shadow duration-200">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <span className="text-sm font-medium text-muted-foreground">Asset Class</span>
                        <div className="font-medium mt-1">{opportunity.assetClass}</div>
                      </div>
                      <Badge variant="outline" className="text-xs bg-green-50 text-green-700 border-green-200">
                        L0
                      </Badge>
                    </div>
                  </Card>
                  
                  <Card className="p-4 hover:shadow-lg transition-shadow duration-200">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <span className="text-sm font-medium text-muted-foreground">Fund Stage</span>
                        <div className="font-medium mt-1">{opportunity.fundStage}</div>
                      </div>
                      <Badge variant="outline" className="text-xs bg-green-50 text-green-700 border-green-200">
                        L0
                      </Badge>
                    </div>
                  </Card>
                  
                  <Card className="p-4 hover:shadow-lg transition-shadow duration-200">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <span className="text-sm font-medium text-muted-foreground">Deal Type</span>
                        <div className="font-medium mt-1">{opportunity.dealType}</div>
                      </div>
                      <Badge variant="outline" className="text-xs bg-green-50 text-green-700 border-green-200">
                        L0
                      </Badge>
                    </div>
                  </Card>
                </div>
              </CardContent>
            </Card>

            {/* Investment Terms Section */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-xl font-semibold flex items-center gap-2">
                      <TrendingUp className="h-5 w-5" />
                      Investment Terms
                    </CardTitle>
                    <p className="text-muted-foreground mt-1">Financial metrics and return expectations</p>
                  </div>
                  <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                    8 fields
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <Card className="p-4 hover:shadow-lg transition-shadow duration-200">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <span className="text-sm font-medium text-muted-foreground">Fund Size</span>
                        <div className="font-medium mt-1">{opportunity.fundSize}</div>
                      </div>
                      <Badge variant="outline" className="text-xs bg-green-50 text-green-700 border-green-200">
                        L0
                      </Badge>
                    </div>
                  </Card>
                  
                  <Card className="p-4 hover:shadow-lg transition-shadow duration-200">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <span className="text-sm font-medium text-muted-foreground">Target IRR Range</span>
                        <div className="font-medium mt-1">{opportunity.irrTarget}</div>
                      </div>
                      <Badge variant="outline" className="text-xs bg-green-50 text-green-700 border-green-200">
                        L0
                      </Badge>
                    </div>
                  </Card>
                  
                  <Card className="p-4 hover:shadow-lg transition-shadow duration-200">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <span className="text-sm font-medium text-muted-foreground">Target MOIC Range</span>
                        <div className="font-medium mt-1">2.5x - 3.5x</div>
                      </div>
                      <Badge variant="outline" className="text-xs bg-green-50 text-green-700 border-green-200">
                        L0
                      </Badge>
                    </div>
                  </Card>
                  
                  <Card className="p-4 hover:shadow-lg transition-shadow duration-200">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <span className="text-sm font-medium text-muted-foreground">Target Yield Range</span>
                        <div className="font-medium mt-1">8% - 12%</div>
                      </div>
                      <Badge variant="outline" className="text-xs bg-green-50 text-green-700 border-green-200">
                        L0
                      </Badge>
                    </div>
                  </Card>
                  
                  <Card className="p-4 hover:shadow-lg transition-shadow duration-200">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <span className="text-sm font-medium text-muted-foreground">Target Holding Period</span>
                        <div className="font-medium mt-1">5-7 years</div>
                      </div>
                      <Badge variant="outline" className="text-xs bg-green-50 text-green-700 border-green-200">
                        L0
                      </Badge>
                    </div>
                  </Card>
                  
                  <Card className="p-4 hover:shadow-lg transition-shadow duration-200">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <span className="text-sm font-medium text-muted-foreground">Ticket Size</span>
                        <div className="font-medium mt-1">{opportunity.ticketSize}</div>
                      </div>
                      <Badge variant="outline" className="text-xs bg-green-50 text-green-700 border-green-200">
                        L0
                      </Badge>
                    </div>
                  </Card>
                </div>
              </CardContent>
            </Card>

            {/* Timeline & Process Section */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-xl font-semibold flex items-center gap-2">
                      <Calendar className="h-5 w-5" />
                      Timeline & Process
                    </CardTitle>
                    <p className="text-muted-foreground mt-1">Important dates and process information</p>
                  </div>
                  <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                    7 fields
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <Card className="p-4 hover:shadow-lg transition-shadow duration-200">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <span className="text-sm font-medium text-muted-foreground">Target Close Date</span>
                        <div className="font-medium mt-1">{opportunity.targetCloseDate}</div>
                      </div>
                      <Badge variant="outline" className="text-xs bg-green-50 text-green-700 border-green-200">
                        L0
                      </Badge>
                    </div>
                  </Card>
                  
                  <Card className="p-4 hover:shadow-lg transition-shadow duration-200">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <span className="text-sm font-medium text-muted-foreground">Current Stage</span>
                        <div className="font-medium mt-1">{opportunity.stage}</div>
                      </div>
                      <Badge variant="outline" className="text-xs bg-green-50 text-green-700 border-green-200">
                        L0
                      </Badge>
                    </div>
                  </Card>
                  
                  <Card className="p-4 hover:shadow-lg transition-shadow duration-200">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <span className="text-sm font-medium text-muted-foreground">Priority</span>
                        <div className="font-medium mt-1">{opportunity.priority}</div>
                      </div>
                      <Badge variant="outline" className="text-xs bg-green-50 text-green-700 border-green-200">
                        L0
                      </Badge>
                    </div>
                  </Card>
                  
                  <Card className="p-4 hover:shadow-lg transition-shadow duration-200">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <span className="text-sm font-medium text-muted-foreground">Source</span>
                        <div className="font-medium mt-1">{opportunity.source}</div>
                      </div>
                      <Badge variant="outline" className="text-xs bg-green-50 text-green-700 border-green-200">
                        L0
                      </Badge>
                    </div>
                  </Card>
                  
                  <Card className="p-4 hover:shadow-lg transition-shadow duration-200">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <span className="text-sm font-medium text-muted-foreground">Created Date</span>
                        <div className="font-medium mt-1">{opportunity.created}</div>
                      </div>
                      <Badge variant="outline" className="text-xs bg-green-50 text-green-700 border-green-200">
                        L0
                      </Badge>
                    </div>
                  </Card>
                  
                  <Card className="p-4 hover:shadow-lg transition-shadow duration-200">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <span className="text-sm font-medium text-muted-foreground">Linked Contact</span>
                        <div className="font-medium mt-1">{opportunity.linkedContact}</div>
                      </div>
                      <Badge variant="outline" className="text-xs bg-green-50 text-green-700 border-green-200">
                        L0
                      </Badge>
                    </div>
                  </Card>
                  
                  <Card className="p-4 hover:shadow-lg transition-shadow duration-200">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <span className="text-sm font-medium text-muted-foreground">Investment Period</span>
                        <div className="font-medium mt-1">{opportunity.investmentPeriod}</div>
                      </div>
                      <Badge variant="outline" className="text-xs bg-green-50 text-green-700 border-green-200">
                        L0
                      </Badge>
                    </div>
                  </Card>
                </div>
              </CardContent>
            </Card>
          </div>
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

      {/* Custom Report Generator Modal */}
      <Dialog open={showCustomReportModal} onOpenChange={setShowCustomReportModal}>
        <DialogContent className="max-w-7xl h-[90vh] overflow-hidden">
          <DialogHeader>
            <DialogTitle>Create Custom Report</DialogTitle>
          </DialogHeader>
          <div className="flex-1 overflow-auto">
            <CustomReportGenerator 
              opportunityId={id} 
            />
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default OpportunitySummary;