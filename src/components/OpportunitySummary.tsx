import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import { useTaskManagement } from '@/hooks/useTaskManagement';
import { CommentingSystem } from './CommentingSystem';
import ScheduleMeetingModal from './ScheduleMeetingModal';
import ComposeEmailModal from './ComposeEmailModal';
import TodoManagement from './TodoManagement';
import { CalendarDays, Users, Clock, Plus, FileText, TrendingUp, MessageCircle, CheckCircle2, Circle, ChevronRight, ChevronDown, Calendar, User2, Target, Search, Gavel, ThumbsUp, AlertTriangle, ArrowLeft, Edit, Share, Building, Download, Filter, CheckSquare, Sparkles, Bot, Star, Eye, Award, ChevronLeft, Mail, Settings } from 'lucide-react';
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
  const [isRightSidebarOpen, setIsRightSidebarOpen] = useState(true);
  const { toast } = useToast();
  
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

  // Mock data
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

  const opportunityTasks = allTasks.filter(task => task.opportunity === opportunity.id);
  const [isScheduleMeetingOpen, setIsScheduleMeetingOpen] = useState(false);

  return (
    <div className="flex h-screen bg-background">
      {/* Header */}
      <div className="fixed top-0 left-0 right-0 z-30 bg-background border-b px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              onClick={() => navigate('/opportunities')}
              className="p-2"
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-foreground">{opportunity.name}</h1>
              <p className="text-sm text-muted-foreground mt-1 max-w-3xl">
                {opportunity.opportunityDescription}
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Assigned Owner</span>
            <Avatar className="h-8 w-8">
              <AvatarImage src={opportunity.assignedOwner.avatar} />
              <AvatarFallback className="text-xs">{opportunity.assignedOwner.initials}</AvatarFallback>
            </Avatar>
            <span className="text-sm font-medium">{opportunity.assignedOwner.name}</span>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex w-full pt-24">
        {/* Left Sidebar - Opportunity Information */}
        <Collapsible 
          open={!isOpportunityInfoCollapsed} 
          onOpenChange={(open) => setIsOpportunityInfoCollapsed(!open)}
          className="flex"
        >
          <div className={`${isOpportunityInfoCollapsed ? 'w-12' : 'w-80'} transition-all duration-300 border-r bg-card flex flex-col`}>
            <div className="p-4 border-b">
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => setIsOpportunityInfoCollapsed(!isOpportunityInfoCollapsed)}
                className="w-full flex items-center justify-center"
              >
                {isOpportunityInfoCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
              </Button>
            </div>
            
            <CollapsibleContent className="flex-1 overflow-y-auto">
              <div className="p-4 space-y-4">
                <div className="pr-8">
                  <h2 className="text-lg font-semibold mb-4">Opportunity Information</h2>
                </div>
                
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
                    <span className="text-sm font-medium text-muted-foreground">Geography</span>
                    <span className="text-sm font-medium">{opportunity.geography}</span>
                  </div>
                </div>

                <Separator />

                <div className="space-y-3">
                  <h4 className="text-sm font-semibold text-foreground">Investment Terms</h4>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-muted-foreground">Fund Size</span>
                    <span className="text-sm font-medium">{opportunity.fundSize}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-muted-foreground">Target IRR</span>
                    <span className="text-sm font-medium">{opportunity.irrTarget}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-muted-foreground">Ticket Size</span>
                    <span className="text-sm font-medium">{opportunity.ticketSize}</span>
                  </div>
                </div>

                <div className="pt-4">
                  <Button variant="outline" size="sm" className="w-full">
                    See All Details
                  </Button>
                </div>
              </div>
            </CollapsibleContent>
          </div>
        </Collapsible>

        {/* Center Content */}
        <div className={`flex-1 p-6 space-y-6 overflow-y-auto ${isRightSidebarOpen ? 'mr-80' : 'mr-16'} transition-all duration-300`}>
          {/* Stage & Deliverables */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg font-semibold">Stage & Deliverables</CardTitle>
              <Badge variant="outline">{opportunity.stage}</Badge>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between mb-6">
                {stages.map((stage, index) => (
                  <div key={stage.name} className="flex flex-col items-center relative">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      stage.completed ? 'bg-primary text-primary-foreground' : 
                      stage.current ? 'bg-primary/20 text-primary border-2 border-primary' : 
                      'bg-muted text-muted-foreground'
                    }`}>
                      <stage.icon className="w-4 h-4" />
                    </div>
                    <span className="text-xs mt-2 text-center">{stage.name}</span>
                    {index < stages.length - 1 && (
                      <div className="absolute top-4 left-8 w-16 h-0.5 bg-muted" />
                    )}
                  </div>
                ))}
              </div>

              <div className="space-y-3">
                <h4 className="font-medium">Current Deliverables</h4>
                {deliverables.map((deliverable, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <deliverable.icon className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium">{deliverable.name}</span>
                    </div>
                    <Badge variant={deliverable.status === 'In progress' ? 'default' : 'secondary'}>
                      {deliverable.status}
                    </Badge>
                  </div>
                ))}
              </div>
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
                  onClick={() => setIsScheduleMeetingOpen(true)}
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
                <div className="flex-1 space-y-4">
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
                  
                  <div className="pt-2 border-t border-border">
                    <p className="text-xs text-muted-foreground text-center">
                      View all tasks in the right sidebar
                    </p>
                  </div>
                </div>
                <Button variant="default" size="sm" className="w-full mt-4">
                  Create Task
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className={`fixed right-0 top-24 bottom-0 ${isRightSidebarOpen ? 'w-80' : 'w-16'} transition-all duration-300 border-l bg-card flex flex-col z-20`}>
          {/* Sidebar Toggle */}
          <div className="p-4 border-b">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => setIsRightSidebarOpen(!isRightSidebarOpen)}
              className="w-full flex items-center justify-center"
            >
              {isRightSidebarOpen ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
            </Button>
          </div>

          {/* Sidebar Content */}
          <div className="flex-1 overflow-y-auto">
            {!isRightSidebarOpen ? (
              /* Collapsed State - Icon Menu */
              <div className="flex flex-col gap-4 p-2">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="h-12 w-12 p-0 flex flex-col items-center justify-center relative"
                  onClick={() => setIsRightSidebarOpen(true)}
                >
                  <FileText className="h-5 w-5" />
                  <span className="absolute -top-1 -right-1 text-xs bg-primary text-primary-foreground rounded-full h-5 w-5 flex items-center justify-center">2</span>
                </Button>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="h-12 w-12 p-0 flex flex-col items-center justify-center relative"
                  onClick={() => setIsRightSidebarOpen(true)}
                >
                  <CheckSquare className="h-5 w-5" />
                  <span className="absolute -top-1 -right-1 text-xs bg-primary text-primary-foreground rounded-full h-5 w-5 flex items-center justify-center">4</span>
                </Button>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="h-12 w-12 p-0 flex flex-col items-center justify-center relative"
                  onClick={() => setIsRightSidebarOpen(true)}
                >
                  <Mail className="h-5 w-5" />
                  <span className="absolute -top-1 -right-1 text-xs bg-primary text-primary-foreground rounded-full h-5 w-5 flex items-center justify-center">3</span>
                </Button>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="h-12 w-12 p-0 flex flex-col items-center justify-center relative"
                  onClick={() => setIsRightSidebarOpen(true)}
                >
                  <MessageCircle className="h-5 w-5" />
                  <span className="absolute -top-1 -right-1 text-xs bg-primary text-primary-foreground rounded-full h-5 w-5 flex items-center justify-center">1</span>
                </Button>
              </div>
            ) : (
              /* Expanded State - Full Content */
              <div className="p-4">
                <h3 className="text-lg font-semibold mb-4">Opportunity Details</h3>
                
                <Tabs defaultValue="deliverables" className="w-full">
                  <TabsList className="grid w-full grid-cols-2 gap-1 mb-4">
                    <TabsTrigger value="deliverables" className="text-xs p-2 flex items-center gap-1">
                      <FileText className="h-3 w-3" />
                      <span>Deliverables</span>
                      <Badge variant="secondary" className="text-xs h-4 px-1">2</Badge>
                    </TabsTrigger>
                    <TabsTrigger value="todo" className="text-xs p-2 flex items-center gap-1">
                      <CheckSquare className="h-3 w-3" />
                      <span>To-do</span>
                      <Badge variant="secondary" className="text-xs h-4 px-1">4</Badge>
                    </TabsTrigger>
                  </TabsList>
                  
                  <TabsList className="grid w-full grid-cols-2 gap-1 mb-4">
                    <TabsTrigger value="communication" className="text-xs p-2 flex items-center gap-1">
                      <Mail className="h-3 w-3" />
                      <span>Communication</span>
                      <Badge variant="secondary" className="text-xs h-4 px-1">3</Badge>
                    </TabsTrigger>
                    <TabsTrigger value="comments" className="text-xs p-2 flex items-center gap-1">
                      <MessageCircle className="h-3 w-3" />
                      <span>Comments</span>
                      <Badge variant="secondary" className="text-xs h-4 px-1">1</Badge>
                    </TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="deliverables" className="mt-4">
                    <div className="space-y-3">
                      <h4 className="font-medium text-sm">Current Deliverables</h4>
                      {deliverables.map((deliverable, index) => (
                        <div key={index} className="flex items-center justify-between p-2 border rounded text-xs">
                          <div className="flex items-center gap-2">
                            <deliverable.icon className="h-3 w-3 text-muted-foreground" />
                            <span className="font-medium">{deliverable.name}</span>
                          </div>
                          <Badge variant={deliverable.status === 'In progress' ? 'default' : 'secondary'} className="text-xs">
                            {deliverable.status}
                          </Badge>
                        </div>
                      ))}
                      <Button size="sm" variant="outline" className="w-full text-xs">View All Deliverables</Button>
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="todo" className="mt-4">
                    <div className="space-y-3">
                      <h4 className="font-medium text-sm">Recent Tasks</h4>
                      <div className="space-y-2">
                        <div className="p-2 border rounded text-xs">
                          <div className="flex items-center gap-2 mb-1">
                            <CheckSquare className="h-3 w-3 text-primary" />
                            <span className="font-medium">Research market trends</span>
                          </div>
                          <div className="text-xs text-muted-foreground">Due: Apr 30, 2024 • Sarah Lee</div>
                        </div>
                        <div className="p-2 border rounded text-xs">
                          <div className="flex items-center gap-2 mb-1">
                            <CheckSquare className="h-3 w-3 text-primary" />
                            <span className="font-medium">Financial analysis</span>
                          </div>
                          <div className="text-xs text-muted-foreground">Due: May 3, 2024 • Michael Rodriguez</div>
                        </div>
                        <div className="p-2 border rounded text-xs">
                          <div className="flex items-center gap-2 mb-1">
                            <CheckSquare className="h-3 w-3 text-primary" />
                            <span className="font-medium">Management presentation</span>
                          </div>
                          <div className="text-xs text-muted-foreground">Due: May 7, 2024 • Anna Larsson</div>
                        </div>
                        <div className="p-2 border rounded text-xs">
                          <div className="flex items-center gap-2 mb-1">
                            <CheckSquare className="h-3 w-3 text-primary" />
                            <span className="font-medium">Investment memo update</span>
                          </div>
                          <div className="text-xs text-muted-foreground">Due: May 10, 2024 • David Kim</div>
                        </div>
                      </div>
                      <Button size="sm" className="w-full text-xs">View All Tasks</Button>
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="communication" className="mt-4">
                    <div className="space-y-3">
                      <h4 className="font-medium text-sm">Communication</h4>
                      <Button onClick={() => setIsComposeEmailOpen(true)} size="sm" className="w-full text-xs">
                        <Mail className="h-3 w-3 mr-1" />
                        Compose Email
                      </Button>
                      <div className="space-y-2">
                        <div className="p-2 border rounded text-xs">
                          <div className="font-medium">Last email</div>
                          <div className="text-muted-foreground">To: john.doe@company.com</div>
                          <div className="text-muted-foreground">Re: Due diligence materials</div>
                        </div>
                      </div>
                      <Button size="sm" variant="outline" className="w-full text-xs">View All Communications</Button>
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="comments" className="mt-4">
                    <div className="space-y-3">
                      <h4 className="font-medium text-sm">Comments & Notes</h4>
                      <div className="space-y-2">
                        <div className="p-2 border rounded text-xs">
                          <div className="font-medium">Sarah Lee</div>
                          <div className="text-muted-foreground">Great potential for market expansion...</div>
                          <div className="text-xs text-muted-foreground mt-1">2 hours ago</div>
                        </div>
                      </div>
                      <Button size="sm" variant="outline" className="w-full text-xs">Add Comment</Button>
                    </div>
                  </TabsContent>
                </Tabs>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Compose Email Modal */}
      <Dialog open={isComposeEmailOpen} onOpenChange={setIsComposeEmailOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] flex flex-col">
          <DialogHeader>
            <DialogTitle>Compose Email</DialogTitle>
          </DialogHeader>
          <div className="flex-1 overflow-auto">
            <ComposeEmailModal 
              isOpen={isComposeEmailOpen}
              onClose={() => setIsComposeEmailOpen(false)}
              opportunityId={id}
              onSave={(emailData) => {
                setEmails(prev => [emailData, ...prev]);
                toast({
                  title: "Email sent successfully",
                  description: "Your email has been sent and logged."
                });
              }}
            />
          </div>
        </DialogContent>
      </Dialog>

      {/* Schedule Meeting Modal */}
      <Dialog open={isScheduleMeetingOpen} onOpenChange={setIsScheduleMeetingOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Schedule Meeting</DialogTitle>
          </DialogHeader>
          <ScheduleMeetingModal
            open={isScheduleMeetingOpen}
            onOpenChange={setIsScheduleMeetingOpen}
            opportunityId={opportunity.id}
            onSave={(meetingData) => {
              setMeetings(prev => [meetingData, ...prev]);
              toast({
                title: "Meeting scheduled successfully",
                description: "Your meeting has been added to the calendar."
              });
            }}
          />
        </DialogContent>
      </Dialog>

      {/* Custom Report Modal */}
      <Dialog open={showCustomReportModal} onOpenChange={setShowCustomReportModal}>
        <DialogContent className="max-w-6xl max-h-[90vh] flex flex-col">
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