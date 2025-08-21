import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Checkbox } from '@/components/ui/checkbox';
import { 
  Calendar,
  Users,
  Plus,
  Search,
  FileText,
  Clock,
  CheckCircle,
  AlertTriangle,
  MessageSquare,
  Edit,
  Download,
  Share,
  Filter,
  Sparkles,
  User,
  Building,
  CheckSquare,
  Gavel
} from 'lucide-react';
import { toast } from 'sonner';

interface ICMeeting {
  id: string;
  title: string;
  date: string;
  time: string;
  attendees: string[];
  opportunities: string[];
  status: 'Scheduled' | 'In Progress' | 'Completed' | 'Cancelled';
  minutes?: ICMinutes;
}

interface ICMinutes {
  id: string;
  meetingId: string;
  agenda: string[];
  discussions: OpportunityDiscussion[];
  decisions: Decision[];
  actions: Action[];
  nextMeetingDate?: string;
  createdBy: string;
  createdAt: string;
  lastModified: string;
  status: 'Draft' | 'Under Review' | 'Approved' | 'Final';
}

interface OpportunityDiscussion {
  opportunityId: string;
  opportunityName: string;
  presenter: string;
  duration: number;
  keyPoints: string[];
  concerns: string[];
  recommendation: 'Proceed' | 'Pass' | 'More Information Needed' | 'Defer';
  vote?: {
    proceed: number;
    pass: number;
    abstain: number;
  };
}

interface Decision {
  id: string;
  title: string;
  description: string;
  opportunityId?: string;
  decision: 'Approved' | 'Rejected' | 'Conditional' | 'Deferred';
  conditions?: string[];
  votingResults: {
    proceed: number;
    pass: number;
    abstain: number;
  };
}

interface Action {
  id: string;
  title: string;
  description: string;
  assignee: string;
  dueDate: string;
  priority: 'High' | 'Medium' | 'Low';
  status: 'Open' | 'In Progress' | 'Completed' | 'Overdue';
  opportunityId?: string;
  category: 'Due Diligence' | 'Legal' | 'Financial' | 'Commercial' | 'Administrative';
}

export const MoMManagement = () => {
  const [activeTab, setActiveTab] = useState('meetings');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [selectedMeeting, setSelectedMeeting] = useState<string | null>(null);
  const [selectedOpportunities, setSelectedOpportunities] = useState<string[]>([]);

  // IC-ready opportunities (those ready for Investment Committee review)
  const icReadyOpportunities = [
    { id: 'OP-2025-001', name: 'Nordic Healthcare Platform', status: 'IC Review' },
    { id: 'OP-2025-003', name: 'Prime Logistics Centers', status: 'IC Review' },
    { id: 'OP-2025-006', name: 'AI-Powered Fintech Solutions', status: 'IC Review' },
    { id: 'OP-2025-007', name: 'European SaaS Platform', status: 'IC Review' },
    { id: 'OP-2025-008', name: 'Clean Energy Infrastructure', status: 'IC Review' }
  ];

  const toggleOpportunitySelection = (opportunityId: string) => {
    setSelectedOpportunities(prev => 
      prev.includes(opportunityId)
        ? prev.filter(id => id !== opportunityId)
        : [...prev, opportunityId]
    );
  };

  // Mock data
  const icMeetings: ICMeeting[] = [
    {
      id: 'IC001',
      title: 'Weekly IC Meeting - Q1 Review',
      date: '2024-01-22',
      time: '14:00',
      attendees: ['David Kim', 'Lisa Wang', 'Sarah Chen', 'Mike Johnson', 'Alex Thompson'],
      opportunities: ['OP-2025-001', 'OP-2025-002'],
      status: 'Completed',
      minutes: {
        id: 'MIN001',
        meetingId: 'IC001',
        agenda: [
          'Review TechFlow Solutions Series B',
          'Discuss GreenTech Innovations Series A',
          'Portfolio Company Updates',
          'Market Analysis Review'
        ],
        discussions: [
          {
            opportunityId: 'OP-2025-001',
            opportunityName: 'TechFlow Solutions Series B',
            presenter: 'Sarah Chen',
            duration: 45,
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
            recommendation: 'Proceed',
            vote: { proceed: 4, pass: 1, abstain: 0 }
          }
        ],
        decisions: [
          {
            id: 'DEC001',
            title: 'TechFlow Solutions Investment Approval',
            description: 'Approval to proceed with $15M Series B investment',
            opportunityId: 'OP-2025-001',
            decision: 'Approved',
            conditions: [
              'Complete technical due diligence',
              'Finalize key hire for VP of Sales',
              'Review updated cap table'
            ],
            votingResults: { proceed: 4, pass: 1, abstain: 0 }
          }
        ],
        actions: [
          {
            id: 'ACT001',
            title: 'Complete Technical Due Diligence',
            description: 'Engage external technical consultant for code review and architecture assessment',
            assignee: 'Mike Johnson',
            dueDate: '2024-01-30',
            priority: 'High',
            status: 'In Progress',
            opportunityId: 'OP-2025-001',
            category: 'Due Diligence'
          },
          {
            id: 'ACT002',
            title: 'Review Legal Documentation',
            description: 'Legal team to review and finalize investment agreements',
            assignee: 'Lisa Wang',
            dueDate: '2024-02-05',
            priority: 'High',
            status: 'Open',
            opportunityId: 'OP-2025-001',
            category: 'Legal'
          }
        ],
        nextMeetingDate: '2024-01-29',
        createdBy: 'Sarah Chen',
        createdAt: '2024-01-22T15:30:00Z',
        lastModified: '2024-01-22T16:45:00Z',
        status: 'Final'
      }
    },
    {
      id: 'IC002',
      title: 'Monthly Strategic Review',
      date: '2024-01-29',
      time: '15:00',
      attendees: ['David Kim', 'Lisa Wang', 'Sarah Chen', 'Mike Johnson'],
      opportunities: ['OP-2025-003'],
      status: 'Scheduled'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Scheduled': return 'bg-blue-100 text-blue-800';
      case 'In Progress': return 'bg-yellow-100 text-yellow-800';
      case 'Completed': return 'bg-green-100 text-green-800';
      case 'Cancelled': return 'bg-red-100 text-red-800';
      case 'Open': return 'bg-gray-100 text-gray-800';
      case 'Overdue': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High': return 'bg-red-100 text-red-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const allActions = icMeetings
    .filter(meeting => meeting.minutes)
    .flatMap(meeting => meeting.minutes!.actions);

  const overdueTasks = allActions.filter(action => 
    action.status === 'Overdue' || 
    (action.status === 'Open' && new Date(action.dueDate) < new Date())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">IC Meetings</h1>
          <p className="text-muted-foreground">Manage Investment Committee meetings, minutes, and action items</p>
        </div>
        <div className="flex gap-2">
          <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                New Meeting
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Schedule IC Meeting</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label>Meeting Title</Label>
                  <Input placeholder="e.g., Weekly IC Meeting - Q1 Review" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Date</Label>
                    <Input type="date" />
                  </div>
                  <div>
                    <Label>Time</Label>
                    <Input type="time" />
                  </div>
                </div>
                <div>
                  <Label>Agenda Items</Label>
                  <Textarea placeholder="Enter agenda items (one per line)" rows={4} />
                </div>
                <div>
                  <Label>Attendees</Label>
                  <Input placeholder="Select attendees..." />
                </div>
                <div>
                  <Label>Opportunities to Review</Label>
                  <div className="border rounded-lg p-2 max-h-40 overflow-y-auto">
                    <div className="text-sm text-muted-foreground mb-2">
                      Select IC-ready opportunities:
                    </div>
                    <div className="space-y-2">
                      {icReadyOpportunities.map((opportunity) => (
                        <div key={opportunity.id} className="flex items-center space-x-2">
                          <Checkbox
                            id={opportunity.id}
                            checked={selectedOpportunities.includes(opportunity.id)}
                            onCheckedChange={() => toggleOpportunitySelection(opportunity.id)}
                          />
                          <label
                            htmlFor={opportunity.id}
                            className="text-sm font-medium cursor-pointer flex-1"
                          >
                            {opportunity.name}
                          </label>
                          <Badge variant="outline" className="text-xs">
                            {opportunity.status}
                          </Badge>
                        </div>
                      ))}
                    </div>
                    {selectedOpportunities.length > 0 && (
                      <div className="mt-3 pt-2 border-t">
                        <div className="text-xs text-muted-foreground mb-1">
                          Selected ({selectedOpportunities.length}):
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {selectedOpportunities.map((id) => {
                            const opportunity = icReadyOpportunities.find(op => op.id === id);
                            return (
                              <Badge key={id} variant="secondary" className="text-xs">
                                {opportunity?.name}
                              </Badge>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setShowCreateDialog(false)}>
                    Cancel
                  </Button>
                  <Button onClick={() => {
                    toast.success('Meeting scheduled successfully!');
                    setShowCreateDialog(false);
                  }}>
                    Schedule Meeting
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">Upcoming Meetings</p>
                <p className="text-2xl font-bold text-blue-600">3</p>
              </div>
              <Calendar className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">Open Actions</p>
                <p className="text-2xl font-bold text-yellow-600">12</p>
              </div>
              <Clock className="h-8 w-8 text-yellow-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">Overdue Tasks</p>
                <p className="text-2xl font-bold text-red-600">{overdueTasks.length}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-red-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">Decisions Made</p>
                <p className="text-2xl font-bold text-green-600">8</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="meetings">Meetings</TabsTrigger>
          <TabsTrigger value="minutes">Minutes</TabsTrigger>
          <TabsTrigger value="actions">Action Items</TabsTrigger>
          <TabsTrigger value="decisions">Decisions</TabsTrigger>
        </TabsList>

        <TabsContent value="meetings" className="space-y-6">
          {/* Filters */}
          <Card>
            <CardContent className="pt-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search meetings..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9"
                  />
                </div>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="Scheduled">Scheduled</SelectItem>
                    <SelectItem value="In Progress">In Progress</SelectItem>
                    <SelectItem value="Completed">Completed</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline">
                  <Filter className="h-4 w-4 mr-2" />
                  Advanced
                </Button>
                <Button variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Meetings List */}
          <div className="space-y-4">
            {icMeetings.map((meeting) => (
              <Card 
                key={meeting.id} 
                className={`hover:shadow-md transition-shadow cursor-pointer ${
                  selectedMeeting === meeting.id ? 'ring-2 ring-primary' : ''
                }`}
                onClick={() => setSelectedMeeting(selectedMeeting === meeting.id ? null : meeting.id)}
              >
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-2">
                        <h3 className="text-lg font-semibold">{meeting.title}</h3>
                        <Badge className={getStatusColor(meeting.status)}>
                          {meeting.status}
                        </Badge>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4" />
                          <span>{meeting.date} at {meeting.time}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Users className="h-4 w-4" />
                          <span>{meeting.attendees.length} attendees</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Building className="h-4 w-4" />
                          <span>{meeting.opportunities.length} opportunities</span>
                        </div>
                      </div>

                      <div className="mt-3">
                        <p className="text-sm font-medium mb-1">Attendees:</p>
                        <div className="flex flex-wrap gap-1">
                          {meeting.attendees.map((attendee) => (
                            <Badge key={attendee} variant="outline" className="text-xs">
                              {attendee}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {meeting.minutes && (
                        <Button size="sm" variant="outline" onClick={(e) => e.stopPropagation()}>
                          <FileText className="h-4 w-4 mr-1" />
                          View Minutes
                        </Button>
                      )}
                      <Button size="sm" variant="outline" onClick={(e) => e.stopPropagation()}>
                        <Edit className="h-4 w-4 mr-1" />
                        Edit
                      </Button>
                      {meeting.status === 'Completed' && (
                        <Button size="sm" variant="outline" onClick={(e) => e.stopPropagation()}>
                          <Share className="h-4 w-4 mr-1" />
                          Share
                        </Button>
                      )}
                    </div>
                  </div>

                  {/* Expanded Meeting Details */}
                  {selectedMeeting === meeting.id && (
                    <div className="mt-6 pt-6 border-t">
                      <Tabs defaultValue="minutes" className="w-full">
                        <TabsList className="grid w-full grid-cols-3">
                          <TabsTrigger value="minutes">Minutes</TabsTrigger>
                          <TabsTrigger value="actions">Action Items</TabsTrigger>
                          <TabsTrigger value="decisions">Decisions</TabsTrigger>
                        </TabsList>
                        
                        <TabsContent value="minutes" className="mt-4">
                          <Card>
                            <CardContent className="pt-6">
                              <div className="space-y-4">
                                <h4 className="font-semibold">Meeting Minutes</h4>
                                {meeting.minutes ? (
                                  <div className="prose prose-sm max-w-none">
                                    <p className="text-sm text-muted-foreground mb-3">
                                      Meeting held on {meeting.date} at {meeting.time}
                                    </p>
                                    <div className="whitespace-pre-wrap text-sm">
                                      {JSON.stringify(meeting.minutes, null, 2)}
                                    </div>
                                  </div>
                                ) : (
                                  <div className="text-center py-8 text-muted-foreground">
                                    <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
                                    <p>No minutes recorded for this meeting</p>
                                    <Button variant="outline" className="mt-2">
                                      Add Minutes
                                    </Button>
                                  </div>
                                )}
                              </div>
                            </CardContent>
                          </Card>
                        </TabsContent>
                        
                        <TabsContent value="actions" className="mt-4">
                          <Card>
                            <CardContent className="pt-6">
                              <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                  <h4 className="font-semibold">Action Items</h4>
                                  <Button size="sm" variant="outline">
                                    <Plus className="h-4 w-4 mr-1" />
                                    Add Action
                                  </Button>
                                </div>
                                {meeting.minutes && meeting.minutes.actions && meeting.minutes.actions.length > 0 ? (
                                  <div className="space-y-3">
                                    {meeting.minutes.actions.map((action, index) => (
                                      <div key={index} className="flex items-start gap-3 p-3 border rounded-lg">
                                        <CheckCircle className={`h-4 w-4 mt-0.5 ${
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
                                          </div>
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                ) : (
                                  <div className="text-center py-8 text-muted-foreground">
                                    <CheckSquare className="h-12 w-12 mx-auto mb-4 opacity-50" />
                                    <p>No action items recorded for this meeting</p>
                                    <Button variant="outline" className="mt-2">
                                      Add Action Item
                                    </Button>
                                  </div>
                                )}
                              </div>
                            </CardContent>
                          </Card>
                        </TabsContent>
                        
                        <TabsContent value="decisions" className="mt-4">
                          <Card>
                            <CardContent className="pt-6">
                              <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                  <h4 className="font-semibold">Decisions Made</h4>
                                  <Button size="sm" variant="outline">
                                    <Plus className="h-4 w-4 mr-1" />
                                    Add Decision
                                  </Button>
                                </div>
                                {meeting.minutes && meeting.minutes.decisions && meeting.minutes.decisions.length > 0 ? (
                                  <div className="space-y-3">
                                    {meeting.minutes.decisions.map((decision, index) => (
                                      <div key={index} className="p-4 border rounded-lg">
                                        <div className="flex items-start justify-between mb-2">
                                          <h5 className="font-medium text-sm">{decision.title}</h5>
                                           <Badge variant="default" className="text-xs">
                                             {decision.decision}
                                           </Badge>
                                         </div>
                                         <p className="text-sm text-muted-foreground mb-3">{decision.description}</p>
                                         <div className="flex items-center gap-4 text-xs text-muted-foreground">
                                           <span>Decision: {decision.decision}</span>
                                           {decision.conditions && decision.conditions.length > 0 && (
                                             <span>Conditions: {decision.conditions.length}</span>
                                           )}
                                         </div>
                                         {decision.opportunityId && (
                                           <div className="flex items-center gap-2 mt-2">
                                             <span className="text-xs text-muted-foreground">Related:</span>
                                             <Badge variant="outline" className="text-xs">
                                               {decision.opportunityId}
                                             </Badge>
                                           </div>
                                         )}
                                      </div>
                                    ))}
                                  </div>
                                ) : (
                                  <div className="text-center py-8 text-muted-foreground">
                                    <Gavel className="h-12 w-12 mx-auto mb-4 opacity-50" />
                                    <p>No decisions recorded for this meeting</p>
                                    <Button variant="outline" className="mt-2">
                                      Add Decision
                                    </Button>
                                  </div>
                                )}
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
        </TabsContent>

        <TabsContent value="minutes" className="space-y-6">
          <div className="space-y-4">
            {icMeetings
              .filter(meeting => meeting.minutes)
              .map((meeting) => (
                <Card key={meeting.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="text-lg font-semibold">{meeting.title}</h3>
                        <p className="text-sm text-muted-foreground">
                          {meeting.date} • Created by {meeting.minutes!.createdBy}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={getStatusColor(meeting.minutes!.status)}>
                          {meeting.minutes!.status}
                        </Badge>
                        <Button size="sm" variant="outline">
                          <Download className="h-4 w-4 mr-1" />
                          Export
                        </Button>
                        <Button size="sm" variant="outline">
                          <Edit className="h-4 w-4 mr-1" />
                          Edit
                        </Button>
                      </div>
                    </div>

                    <Tabs defaultValue="discussions" className="w-full">
                      <TabsList className="grid w-full grid-cols-4">
                        <TabsTrigger value="discussions">Discussions</TabsTrigger>
                        <TabsTrigger value="decisions">Decisions</TabsTrigger>
                        <TabsTrigger value="actions">Actions</TabsTrigger>
                        <TabsTrigger value="agenda">Agenda</TabsTrigger>
                      </TabsList>

                      <TabsContent value="discussions" className="space-y-4">
                        {meeting.minutes!.discussions.map((discussion, index) => (
                          <div key={index} className="border rounded-lg p-4">
                            <div className="flex items-center justify-between mb-3">
                              <h4 className="font-semibold">{discussion.opportunityName}</h4>
                              <div className="flex items-center gap-2">
                                <Badge variant="outline">
                                  Presenter: {discussion.presenter}
                                </Badge>
                                <Badge variant="outline">
                                  {discussion.duration} mins
                                </Badge>
                                <Badge className={
                                  discussion.recommendation === 'Proceed' ? 'bg-green-100 text-green-800' :
                                  discussion.recommendation === 'Pass' ? 'bg-red-100 text-red-800' :
                                  'bg-yellow-100 text-yellow-800'
                                }>
                                  {discussion.recommendation}
                                </Badge>
                              </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div>
                                <p className="text-sm font-medium mb-2">Key Points:</p>
                                <ul className="text-sm space-y-1">
                                  {discussion.keyPoints.map((point, i) => (
                                    <li key={i} className="flex items-start gap-2">
                                      <CheckCircle className="h-3 w-3 text-green-500 mt-0.5 flex-shrink-0" />
                                      <span>{point}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>

                              <div>
                                <p className="text-sm font-medium mb-2">Concerns:</p>
                                <ul className="text-sm space-y-1">
                                  {discussion.concerns.map((concern, i) => (
                                    <li key={i} className="flex items-start gap-2">
                                      <AlertTriangle className="h-3 w-3 text-yellow-500 mt-0.5 flex-shrink-0" />
                                      <span>{concern}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>

                            {discussion.vote && (
                              <div className="mt-4 pt-4 border-t">
                                <p className="text-sm font-medium mb-2">Voting Results:</p>
                                <div className="flex gap-4 text-sm">
                                  <span className="text-green-600">Proceed: {discussion.vote.proceed}</span>
                                  <span className="text-red-600">Pass: {discussion.vote.pass}</span>
                                  <span className="text-gray-600">Abstain: {discussion.vote.abstain}</span>
                                </div>
                              </div>
                            )}
                          </div>
                        ))}
                      </TabsContent>

                      <TabsContent value="decisions" className="space-y-4">
                        {meeting.minutes!.decisions.map((decision) => (
                          <div key={decision.id} className="border rounded-lg p-4">
                            <div className="flex items-center justify-between mb-3">
                              <h4 className="font-semibold">{decision.title}</h4>
                              <Badge className={
                                decision.decision === 'Approved' ? 'bg-green-100 text-green-800' :
                                decision.decision === 'Rejected' ? 'bg-red-100 text-red-800' :
                                decision.decision === 'Conditional' ? 'bg-yellow-100 text-yellow-800' :
                                'bg-gray-100 text-gray-800'
                              }>
                                {decision.decision}
                              </Badge>
                            </div>
                            
                            <p className="text-sm text-muted-foreground mb-3">{decision.description}</p>
                            
                            {decision.conditions && decision.conditions.length > 0 && (
                              <div className="mb-3">
                                <p className="text-sm font-medium mb-2">Conditions:</p>
                                <ul className="text-sm space-y-1">
                                  {decision.conditions.map((condition, i) => (
                                    <li key={i} className="flex items-start gap-2">
                                      <Clock className="h-3 w-3 text-yellow-500 mt-0.5 flex-shrink-0" />
                                      <span>{condition}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            <div className="flex gap-4 text-sm">
                              <span className="text-green-600">Proceed: {decision.votingResults.proceed}</span>
                              <span className="text-red-600">Pass: {decision.votingResults.pass}</span>
                              <span className="text-gray-600">Abstain: {decision.votingResults.abstain}</span>
                            </div>
                          </div>
                        ))}
                      </TabsContent>

                      <TabsContent value="actions" className="space-y-4">
                        {meeting.minutes!.actions.map((action) => (
                          <div key={action.id} className="border rounded-lg p-4">
                            <div className="flex items-center justify-between mb-3">
                              <h4 className="font-semibold">{action.title}</h4>
                              <div className="flex items-center gap-2">
                                <Badge className={getPriorityColor(action.priority)}>
                                  {action.priority}
                                </Badge>
                                <Badge className={getStatusColor(action.status)}>
                                  {action.status}
                                </Badge>
                              </div>
                            </div>
                            
                            <p className="text-sm text-muted-foreground mb-3">{action.description}</p>
                            
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                              <div className="flex items-center gap-2">
                                <User className="h-4 w-4 text-muted-foreground" />
                                <span>Assigned to: {action.assignee}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Calendar className="h-4 w-4 text-muted-foreground" />
                                <span>Due: {action.dueDate}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Building className="h-4 w-4 text-muted-foreground" />
                                <span>Category: {action.category}</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </TabsContent>

                      <TabsContent value="agenda" className="space-y-4">
                        <div className="border rounded-lg p-4">
                          <h4 className="font-semibold mb-3">Meeting Agenda</h4>
                          <ol className="space-y-2">
                            {meeting.minutes!.agenda.map((item, index) => (
                              <li key={index} className="flex items-start gap-3">
                                <span className="flex-shrink-0 w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs">
                                  {index + 1}
                                </span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ol>
                        </div>
                      </TabsContent>
                    </Tabs>
                  </CardContent>
                </Card>
              ))}
          </div>
        </TabsContent>

        <TabsContent value="actions" className="space-y-6">
          <div className="space-y-4">
            {allActions.map((action) => (
              <Card key={action.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className="font-semibold">{action.title}</h4>
                        <Badge className={getPriorityColor(action.priority)}>
                          {action.priority}
                        </Badge>
                        <Badge className={getStatusColor(action.status)}>
                          {action.status}
                        </Badge>
                      </div>
                      
                      <p className="text-sm text-muted-foreground mb-2">{action.description}</p>
                      
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <User className="h-3 w-3" />
                          <span>{action.assignee}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          <span>{action.dueDate}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Building className="h-3 w-3" />
                          <span>{action.category}</span>
                        </div>
                        {action.opportunityId && (
                          <div className="flex items-center gap-1">
                            <FileText className="h-3 w-3" />
                            <span>{action.opportunityId}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Button size="sm" variant="outline">
                        <Edit className="h-4 w-4 mr-1" />
                        Update
                      </Button>
                      {action.status !== 'Completed' && (
                        <Button size="sm" variant="outline">
                          <CheckCircle className="h-4 w-4 mr-1" />
                          Complete
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="decisions" className="space-y-6">
          <div className="space-y-4">
            {icMeetings
              .filter(meeting => meeting.minutes)
              .flatMap(meeting => meeting.minutes!.decisions)
              .map((decision) => (
                <Card key={decision.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-semibold">{decision.title}</h4>
                      <Badge className={
                        decision.decision === 'Approved' ? 'bg-green-100 text-green-800' :
                        decision.decision === 'Rejected' ? 'bg-red-100 text-red-800' :
                        decision.decision === 'Conditional' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-gray-100 text-gray-800'
                      }>
                        {decision.decision}
                      </Badge>
                    </div>
                    
                    <p className="text-sm text-muted-foreground mb-3">{decision.description}</p>
                    
                    {decision.conditions && decision.conditions.length > 0 && (
                      <div className="mb-3">
                        <p className="text-sm font-medium mb-2">Conditions:</p>
                        <ul className="text-sm space-y-1">
                          {decision.conditions.map((condition, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <Clock className="h-3 w-3 text-yellow-500 mt-0.5 flex-shrink-0" />
                              <span>{condition}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="flex justify-between items-center">
                      <div className="flex gap-4 text-sm">
                        <span className="text-green-600">Proceed: {decision.votingResults.proceed}</span>
                        <span className="text-red-600">Pass: {decision.votingResults.pass}</span>
                        <span className="text-gray-600">Abstain: {decision.votingResults.abstain}</span>
                      </div>
                      
                      {decision.opportunityId && (
                        <Badge variant="outline">
                          {decision.opportunityId}
                        </Badge>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};