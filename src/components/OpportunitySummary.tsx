import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Checkbox } from '@/components/ui/checkbox';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { useTaskManagement } from '@/hooks/useTaskManagement';
import { CommentingSystem } from './CommentingSystem';
import ScheduleMeetingModal from './ScheduleMeetingModal';
import ComposeEmailModal from './ComposeEmailModal';
import TodoManagement from './TodoManagement';
import { CalendarDays, Users, Clock, Plus, FileText, TrendingUp, MessageCircle, CheckCircle2, Circle, ChevronRight, ChevronDown, Calendar, User2, Target, Search, Gavel, ThumbsUp, AlertTriangle, ArrowLeft, Edit, Share, Building, Download, Filter, CheckSquare, DollarSign, MapPin, Phone, Mail, Globe, Briefcase, PieChart, BarChart3, Activity, Award, Shield } from 'lucide-react';

const OpportunitySummary = () => {
  const [isComposeEmailOpen, setIsComposeEmailOpen] = useState(false);
  const [emails, setEmails] = useState<any[]>([]);
  const [meetings, setMeetings] = useState<any[]>([]);
  const [selectedMeeting, setSelectedMeeting] = useState<string | null>(null);
  const [showScheduleModal, setShowScheduleModal] = useState(false);

  const { id } = useParams<{ id: string; }>();
  const navigate = useNavigate();
  const { tasks: allTasks, completeTask } = useTaskManagement();

  // Mock data - replace with actual data fetching
  const opportunity = {
    id: id || 'OP-2025-001',
    name: 'Nordic Healthcare Platform',
    description: 'Leading digital healthcare ecosystem serving 2M+ patients across Scandinavia',
    assetManager: 'Nordic Ventures',
    investmentAmount: '45M',
    expectedReturns: '18-25%',
    investmentTerm: '5-7 years',
    riskProfile: 'Moderate',
    geography: 'Nordic Region',
    stage: 'Due Diligence',
    createdDate: '10/12/2024',
    teamMembers: [
      { name: 'Sarah Chen', role: 'Lead Analyst', avatar: '/placeholder.svg' },
      { name: 'Michael Rodriguez', role: 'Senior Partner', avatar: '/placeholder.svg' },
      { name: 'Anna Larsson', role: 'Investment Manager', avatar: '/placeholder.svg' }
    ],
    recentActivity: [
      { action: 'Due diligence report updated', timestamp: '2 hours ago' },
      { action: 'Meeting scheduled with management', timestamp: '1 day ago' },
      { action: 'Financial projections reviewed', timestamp: '3 days ago' }
    ]
  };

  const staticMeetings = [{
    date: 'Apr 30, 2024',
    time: '10:00 AM',
    participants: ['John Doe', 'Sarah Lee'],
    additionalCount: 1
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

  // IC Meetings data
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

  // Get tasks related to this opportunity
  const opportunityTasks = allTasks.filter(task => task.opportunity === opportunity.id);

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

  return (
    <div className="container mx-auto p-6 space-y-8 bg-gradient-to-br from-background to-muted/20">
      {/* Modern Header Section */}
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-blue-500/5 rounded-2xl" />
        <Card className="relative border-0 shadow-lg">
          <CardContent className="p-8">
            <div className="flex items-start justify-between mb-6">
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => navigate('/opportunities')}
                    className="text-muted-foreground hover:text-foreground"
                  >
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Back to Opportunities
                  </Button>
                </div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent">
                  {opportunity.name}
                </h1>
                <p className="text-xl text-muted-foreground">{opportunity.description}</p>
              </div>
              <div className="flex items-center gap-3">
                <Badge variant={
                  opportunity.stage === 'Initial Screening' ? 'secondary' :
                  opportunity.stage === 'Due Diligence' ? 'default' :
                  opportunity.stage === 'Investment Committee' ? 'destructive' :
                  'outline'
                } className="text-sm px-4 py-2">
                  {opportunity.stage}
                </Badge>
                <Button variant="outline" size="sm">
                  <Edit className="h-4 w-4 mr-2" />
                  Edit
                </Button>
                <Button variant="outline" size="sm">
                  <Share className="h-4 w-4 mr-2" />
                  Share
                </Button>
              </div>
            </div>

            {/* Key Metrics Dashboard */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              {/* Investment Amount */}
              <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-2 bg-green-100 rounded-lg">
                      <DollarSign className="h-6 w-6 text-green-600" />
                    </div>
                    <span className="text-sm text-green-600 font-medium">+12.5%</span>
                  </div>
                  <div className="space-y-1">
                    <p className="text-2xl font-bold text-green-700">${opportunity.investmentAmount}</p>
                    <p className="text-sm text-green-600">Investment Amount</p>
                  </div>
                  <Progress value={75} className="mt-3 h-2" />
                </CardContent>
              </Card>

              {/* Investment Term */}
              <Card className="bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-200">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <Clock className="h-6 w-6 text-blue-600" />
                    </div>
                    <span className="text-sm text-blue-600 font-medium">Long-term</span>
                  </div>
                  <div className="space-y-1">
                    <p className="text-2xl font-bold text-blue-700">{opportunity.investmentTerm}</p>
                    <p className="text-sm text-blue-600">Investment Term</p>
                  </div>
                  <div className="mt-3 flex items-center">
                    <div className="flex-1 bg-blue-100 rounded-full h-2">
                      <div className="bg-blue-500 h-2 rounded-full" style={{ width: '60%' }}></div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Risk Profile */}
              <Card className="bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-2 bg-amber-100 rounded-lg">
                      <Shield className="h-6 w-6 text-amber-600" />
                    </div>
                    <div className="w-8 h-8 rounded-full border-2 border-amber-500 flex items-center justify-center">
                      <div className="w-3 h-3 bg-amber-500 rounded-full"></div>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <p className="text-2xl font-bold text-amber-700">{opportunity.riskProfile}</p>
                    <p className="text-sm text-amber-600">Risk Profile</p>
                  </div>
                </CardContent>
              </Card>

              {/* Expected Returns */}
              <Card className="bg-gradient-to-br from-purple-50 to-violet-50 border-purple-200">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-2 bg-purple-100 rounded-lg">
                      <TrendingUp className="h-6 w-6 text-purple-600" />
                    </div>
                    <span className="text-sm text-purple-600 font-medium">Target</span>
                  </div>
                  <div className="space-y-1">
                    <p className="text-2xl font-bold text-purple-700">{opportunity.expectedReturns}</p>
                    <p className="text-sm text-purple-600">Expected Returns</p>
                  </div>
                  <Progress value={80} className="mt-3 h-2" />
                </CardContent>
              </Card>
            </div>

            {/* Secondary Metrics Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">Geography</p>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <p className="font-semibold">{opportunity.geography}</p>
                </div>
              </div>
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">Asset Manager</p>
                <div className="flex items-center gap-2">
                  <Building className="h-4 w-4 text-muted-foreground" />
                  <p className="font-semibold">{opportunity.assetManager}</p>
                </div>
              </div>
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">Created Date</p>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <p className="font-semibold">{opportunity.createdDate}</p>
                </div>
              </div>
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">Deal ID</p>
                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4 text-muted-foreground" />
                  <Badge variant="outline" className="font-mono">{opportunity.id}</Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Investment Objectives & Constraints */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5 text-primary" />
              Investment Objectives
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground leading-relaxed">
              Investment Policy Statement (IPS) objectives define an investor's specific goals, risk tolerance, return expectations, time horizon, liquidity needs, and any unique constraints. They guide portfolio construction and management to ensure investment decisions align with the investor's financial purpose and comfort with risk.
            </p>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                <div>
                  <p className="font-medium">Return Target</p>
                  <p className="text-sm text-muted-foreground">Target annual returns of {opportunity.expectedReturns}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                <div>
                  <p className="font-medium">Time Horizon</p>
                  <p className="text-sm text-muted-foreground">{opportunity.investmentTerm} investment period</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                <div>
                  <p className="font-medium">Risk Profile</p>
                  <p className="text-sm text-muted-foreground">{opportunity.riskProfile} risk tolerance with diversified exposure</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-primary" />
              Investment Constraints
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                <span className="text-sm font-medium">Compliance Filter</span>
                <Badge variant="outline">Shariah-screened</Badge>
              </div>
              <div className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                <span className="text-sm font-medium">Instruments Allowed</span>
                <Badge variant="outline">Equities & Sukuk</Badge>
              </div>
              <div className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                <span className="text-sm font-medium">Time Horizon</span>
                <Badge variant="outline">Long-term (10+ years)</Badge>
              </div>
              <div className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                <span className="text-sm font-medium">Liquidity Needs</span>
                <Badge variant="outline">10-15% liquid assets</Badge>
              </div>
              <div className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                <span className="text-sm font-medium">ESG Requirements</span>
                <Badge variant="outline">Sustainable investing</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Strategic Asset Allocation & Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PieChart className="h-5 w-5 text-primary" />
              Strategic Asset Allocation
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-slate-800 rounded-full"></div>
                      <span className="text-sm">Private Equity</span>
                    </div>
                    <span className="text-sm font-semibold">28%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                      <span className="text-sm">Real Estate</span>
                    </div>
                    <span className="text-sm font-semibold">8%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      <span className="text-sm">Private Debt</span>
                    </div>
                    <span className="text-sm font-semibold">12%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                      <span className="text-sm">Liquid Investment</span>
                    </div>
                    <span className="text-sm font-semibold">11%</span>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-cyan-500 rounded-full"></div>
                      <span className="text-sm">Equities</span>
                    </div>
                    <span className="text-sm font-semibold">7%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-amber-500 rounded-full"></div>
                      <span className="text-sm">Fixed Income</span>
                    </div>
                    <span className="text-sm font-semibold">8%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-gray-500 rounded-full"></div>
                      <span className="text-sm">Cash & Equivalents</span>
                    </div>
                    <span className="text-sm font-semibold">6%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-rose-500 rounded-full"></div>
                      <span className="text-sm">Alternatives</span>
                    </div>
                    <span className="text-sm font-semibold">8%</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-primary" />
              Performance Overview
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <p className="text-2xl font-bold text-green-600">12.5%</p>
                  <p className="text-sm text-green-600">YTD Return</p>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <p className="text-2xl font-bold text-blue-600">8.2%</p>
                  <p className="text-sm text-blue-600">3Y Average</p>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <p className="text-2xl font-bold text-purple-600">15.1%</p>
                  <p className="text-sm text-purple-600">5Y Average</p>
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Volatility</span>
                  <span className="text-sm font-semibold">Low</span>
                </div>
                <Progress value={30} className="h-2" />
                
                <div className="flex justify-between items-center">
                  <span className="text-sm">Sharpe Ratio</span>
                  <span className="text-sm font-semibold">1.45</span>
                </div>
                <Progress value={72} className="h-2" />
                
                <div className="flex justify-between items-center">
                  <span className="text-sm">Max Drawdown</span>
                  <span className="text-sm font-semibold">-5.2%</span>
                </div>
                <Progress value={15} className="h-2" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Separator className="my-8" />

      {/* Navigation Tabs */}
      <Tabs defaultValue="deliverables" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="deliverables">Deliverables</TabsTrigger>
          <TabsTrigger value="todo">To-do</TabsTrigger>
          <TabsTrigger value="communication">Communication</TabsTrigger>
          <TabsTrigger value="meetings">Meetings</TabsTrigger>
          <TabsTrigger value="comments">Comments</TabsTrigger>
        </TabsList>

        <TabsContent value="deliverables" className="mt-6">
          <Card>
            <CardContent className="pt-6">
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

        <TabsContent value="meetings" className="mt-6">
          <div className="space-y-4">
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
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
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

      {/* Modals */}
      <ScheduleMeetingModal 
        open={showScheduleModal}
        onOpenChange={setShowScheduleModal}
        onSave={handleSaveMeeting}
        opportunityId={opportunity.id}
        opportunityName={opportunity.name}
      />

      <ComposeEmailModal 
        isOpen={isComposeEmailOpen}
        onClose={() => setIsComposeEmailOpen(false)}
        onSave={handleSaveEmail}
        opportunityId={opportunity.id}
        opportunityName={opportunity.name}
      />
    </div>
  );
};

export default OpportunitySummary;