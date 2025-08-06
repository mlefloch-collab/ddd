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
import { Progress } from '@/components/ui/progress';
import { 
  Search,
  Filter,
  Plus,
  Mail,
  Phone,
  Building,
  User,
  Calendar,
  Clock,
  CheckCircle,
  AlertTriangle,
  ArrowRight,
  FileText,
  MessageSquare,
  Settings,
  Zap,
  Download,
  Eye,
  Edit,
  Archive,
  Star,
  TrendingUp
} from 'lucide-react';
import { toast } from 'sonner';

interface ClientRequest {
  id: string;
  clientName: string;
  clientCompany: string;
  contactEmail: string;
  contactPhone?: string;
  requestType: 'Information Request' | 'Meeting Request' | 'Document Request' | 'Investment Inquiry' | 'Portfolio Update' | 'Due Diligence' | 'Other';
  subject: string;
  description: string;
  priority: 'Low' | 'Medium' | 'High' | 'Urgent';
  status: 'New' | 'In Review' | 'In Progress' | 'Pending Response' | 'Completed' | 'On Hold';
  assignedTo?: string;
  createdAt: string;
  dueDate?: string;
  lastUpdate: string;
  opportunityId?: string;
  attachments?: string[];
  internalNotes?: string[];
  clientTier: 'Tier 1' | 'Tier 2' | 'Tier 3' | 'Prospect';
  estimatedValue?: number;
  tags: string[];
  workflowStage: number;
  totalStages: number;
}

interface WorkflowStage {
  id: number;
  name: string;
  description: string;
  required: boolean;
  estimatedDuration: string;
  assignedRole: string;
}

export const ClientRequests = () => {
  const [activeTab, setActiveTab] = useState('requests');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [showWorkflowDialog, setShowWorkflowDialog] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState<ClientRequest | null>(null);

  // Mock data
  const clientRequests: ClientRequest[] = [
    {
      id: 'REQ001',
      clientName: 'John Smith',
      clientCompany: 'Pension Fund ABC',
      contactEmail: 'john.smith@pensionfund.com',
      contactPhone: '+1-555-0123',
      requestType: 'Investment Inquiry',
      subject: 'Interest in TechFlow Solutions Investment',
      description: 'Our pension fund is interested in co-investing in the TechFlow Solutions Series B round. Please provide investment details and terms.',
      priority: 'High',
      status: 'In Progress',
      assignedTo: 'Sarah Chen',
      createdAt: '2024-01-15T10:30:00Z',
      dueDate: '2024-01-25',
      lastUpdate: '2024-01-20T14:00:00Z',
      opportunityId: 'OP-2025-001',
      clientTier: 'Tier 1',
      estimatedValue: 5000000,
      tags: ['Co-Investment', 'Tier 1', 'Series B'],
      workflowStage: 3,
      totalStages: 5,
      internalNotes: [
        'Client has $500M+ AUM, strong fit for co-investment',
        'Previous successful co-investments with our fund',
        'Fast decision-making process expected'
      ]
    },
    {
      id: 'REQ002',
      clientName: 'Maria Garcia',
      clientCompany: 'Family Office XYZ',
      contactEmail: 'maria@familyoffice.com',
      requestType: 'Document Request',
      subject: 'Q4 Portfolio Performance Report',
      description: 'Request for detailed Q4 performance report for all investments in our portfolio.',
      priority: 'Medium',
      status: 'Pending Response',
      assignedTo: 'Mike Johnson',
      createdAt: '2024-01-18T09:15:00Z',
      dueDate: '2024-01-30',
      lastUpdate: '2024-01-19T11:30:00Z',
      clientTier: 'Tier 2',
      tags: ['Reporting', 'Portfolio', 'Q4'],
      workflowStage: 4,
      totalStages: 4
    },
    {
      id: 'REQ003',
      clientName: 'Robert Chen',
      clientCompany: 'Sovereign Wealth Fund',
      contactEmail: 'r.chen@swf.gov',
      requestType: 'Meeting Request',
      subject: 'Annual Portfolio Review Meeting',
      description: 'Schedule annual review meeting to discuss portfolio performance and upcoming investment opportunities.',
      priority: 'High',
      status: 'New',
      createdAt: '2024-01-20T16:45:00Z',
      dueDate: '2024-02-01',
      lastUpdate: '2024-01-20T16:45:00Z',
      clientTier: 'Tier 1',
      estimatedValue: 25000000,
      tags: ['Annual Review', 'Strategic', 'Tier 1'],
      workflowStage: 1,
      totalStages: 6
    }
  ];

  const workflowStages: WorkflowStage[] = [
    {
      id: 1,
      name: 'Initial Review',
      description: 'Review request and assign to appropriate team member',
      required: true,
      estimatedDuration: '1-2 hours',
      assignedRole: 'Client Relations Manager'
    },
    {
      id: 2,
      name: 'Information Gathering',
      description: 'Collect all relevant information and documents',
      required: true,
      estimatedDuration: '1-2 days',
      assignedRole: 'Investment Analyst'
    },
    {
      id: 3,
      name: 'Internal Review',
      description: 'Internal team review and approval process',
      required: true,
      estimatedDuration: '2-3 days',
      assignedRole: 'Investment Director'
    },
    {
      id: 4,
      name: 'Response Preparation',
      description: 'Prepare comprehensive response with all required materials',
      required: true,
      estimatedDuration: '1-2 days',
      assignedRole: 'Investment Analyst'
    },
    {
      id: 5,
      name: 'Final Review',
      description: 'Final review and approval before client communication',
      required: false,
      estimatedDuration: '0.5-1 day',
      assignedRole: 'Partner'
    },
    {
      id: 6,
      name: 'Client Communication',
      description: 'Send response to client and follow up',
      required: true,
      estimatedDuration: '0.5 day',
      assignedRole: 'Client Relations Manager'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'New': return 'bg-blue-100 text-blue-800';
      case 'In Review': return 'bg-yellow-100 text-yellow-800';
      case 'In Progress': return 'bg-orange-100 text-orange-800';
      case 'Pending Response': return 'bg-purple-100 text-purple-800';
      case 'Completed': return 'bg-green-100 text-green-800';
      case 'On Hold': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'Urgent': return 'bg-red-100 text-red-800';
      case 'High': return 'bg-orange-100 text-orange-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'Tier 1': return 'bg-gold-100 text-gold-800';
      case 'Tier 2': return 'bg-silver-100 text-silver-800';
      case 'Tier 3': return 'bg-bronze-100 text-bronze-800';
      case 'Prospect': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredRequests = clientRequests.filter(request => {
    const matchesSearch = request.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.clientCompany.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.subject.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || request.status === statusFilter;
    const matchesPriority = priorityFilter === 'all' || request.priority === priorityFilter;
    const matchesType = typeFilter === 'all' || request.requestType === typeFilter;
    
    return matchesSearch && matchesStatus && matchesPriority && matchesType;
  });

  const getWorkflowProgress = (stage: number, totalStages: number) => {
    return (stage / totalStages) * 100;
  };

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Client Requests</h1>
          <p className="text-muted-foreground">Manage and process client requests with automated workflows</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setShowWorkflowDialog(true)}>
            <Settings className="h-4 w-4 mr-2" />
            Workflows
          </Button>
          <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                New Request
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Create New Client Request</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Client Name</Label>
                    <Input placeholder="Enter client name" />
                  </div>
                  <div>
                    <Label>Company</Label>
                    <Input placeholder="Enter company name" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Email</Label>
                    <Input type="email" placeholder="client@company.com" />
                  </div>
                  <div>
                    <Label>Phone</Label>
                    <Input placeholder="+1-555-0123" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Request Type</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Information Request">Information Request</SelectItem>
                        <SelectItem value="Meeting Request">Meeting Request</SelectItem>
                        <SelectItem value="Document Request">Document Request</SelectItem>
                        <SelectItem value="Investment Inquiry">Investment Inquiry</SelectItem>
                        <SelectItem value="Portfolio Update">Portfolio Update</SelectItem>
                        <SelectItem value="Due Diligence">Due Diligence</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Priority</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select priority" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Low">Low</SelectItem>
                        <SelectItem value="Medium">Medium</SelectItem>
                        <SelectItem value="High">High</SelectItem>
                        <SelectItem value="Urgent">Urgent</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div>
                  <Label>Subject</Label>
                  <Input placeholder="Enter request subject" />
                </div>
                <div>
                  <Label>Description</Label>
                  <Textarea placeholder="Describe the request in detail" rows={4} />
                </div>
                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setShowCreateDialog(false)}>
                    Cancel
                  </Button>
                  <Button onClick={() => {
                    toast.success('Client request created successfully!');
                    setShowCreateDialog(false);
                  }}>
                    Create Request
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">Total Requests</p>
                <p className="text-2xl font-bold">{clientRequests.length}</p>
              </div>
              <FileText className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">New Requests</p>
                <p className="text-2xl font-bold text-blue-600">
                  {clientRequests.filter(r => r.status === 'New').length}
                </p>
              </div>
              <Clock className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">In Progress</p>
                <p className="text-2xl font-bold text-orange-600">
                  {clientRequests.filter(r => r.status === 'In Progress').length}
                </p>
              </div>
              <Zap className="h-8 w-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">High Priority</p>
                <p className="text-2xl font-bold text-red-600">
                  {clientRequests.filter(r => r.priority === 'High' || r.priority === 'Urgent').length}
                </p>
              </div>
              <AlertTriangle className="h-8 w-8 text-red-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">Completed</p>
                <p className="text-2xl font-bold text-green-600">
                  {clientRequests.filter(r => r.status === 'Completed').length}
                </p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="requests">Requests</TabsTrigger>
          <TabsTrigger value="workflows">Workflows</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="requests" className="space-y-6">
          {/* Filters */}
          <Card>
            <CardContent className="pt-6">
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search requests..."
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
                    <SelectItem value="New">New</SelectItem>
                    <SelectItem value="In Review">In Review</SelectItem>
                    <SelectItem value="In Progress">In Progress</SelectItem>
                    <SelectItem value="Pending Response">Pending Response</SelectItem>
                    <SelectItem value="Completed">Completed</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Priority" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Priority</SelectItem>
                    <SelectItem value="Low">Low</SelectItem>
                    <SelectItem value="Medium">Medium</SelectItem>
                    <SelectItem value="High">High</SelectItem>
                    <SelectItem value="Urgent">Urgent</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="Information Request">Information Request</SelectItem>
                    <SelectItem value="Meeting Request">Meeting Request</SelectItem>
                    <SelectItem value="Document Request">Document Request</SelectItem>
                    <SelectItem value="Investment Inquiry">Investment Inquiry</SelectItem>
                  </SelectContent>
                </Select>

                <Button variant="outline">
                  <Filter className="h-4 w-4 mr-2" />
                  Advanced
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Requests List */}
          <div className="space-y-4">
            {filteredRequests.map((request) => (
              <Card key={request.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold">{request.subject}</h3>
                        <Badge className={getStatusColor(request.status)}>
                          {request.status}
                        </Badge>
                        <Badge className={getPriorityColor(request.priority)}>
                          {request.priority}
                        </Badge>
                        <Badge className={getTierColor(request.clientTier)}>
                          {request.clientTier}
                        </Badge>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm text-muted-foreground mb-3">
                        <div className="flex items-center gap-2">
                          <User className="h-4 w-4" />
                          <span>{request.clientName}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Building className="h-4 w-4" />
                          <span>{request.clientCompany}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Mail className="h-4 w-4" />
                          <span>{request.contactEmail}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4" />
                          <span>Created: {new Date(request.createdAt).toLocaleDateString()}</span>
                        </div>
                      </div>

                      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                        {request.description}
                      </p>

                      {/* Workflow Progress */}
                      <div className="mb-4">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium">Workflow Progress</span>
                          <span className="text-sm text-muted-foreground">
                            Stage {request.workflowStage} of {request.totalStages}
                          </span>
                        </div>
                        <Progress 
                          value={getWorkflowProgress(request.workflowStage, request.totalStages)} 
                          className="h-2"
                        />
                      </div>

                      <div className="flex items-center gap-4 text-sm">
                        <Badge variant="outline">{request.requestType}</Badge>
                        {request.assignedTo && (
                          <span className="text-muted-foreground">
                            Assigned to: {request.assignedTo}
                          </span>
                        )}
                        {request.dueDate && (
                          <span className="text-muted-foreground">
                            Due: {request.dueDate}
                          </span>
                        )}
                        {request.estimatedValue && (
                          <span className="text-green-600 font-medium">
                            Est. Value: ${(request.estimatedValue / 1000000).toFixed(1)}M
                          </span>
                        )}
                      </div>

                      {request.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-3">
                          {request.tags.map((tag) => (
                            <Badge key={tag} variant="outline" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <Button size="sm" variant="outline">
                        <Eye className="h-4 w-4 mr-1" />
                        View
                      </Button>
                      <Button size="sm" variant="outline">
                        <Edit className="h-4 w-4 mr-1" />
                        Update
                      </Button>
                      <Button size="sm" variant="outline">
                        <MessageSquare className="h-4 w-4 mr-1" />
                        Message
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="workflows" className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Request Processing Workflows</h2>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Create Workflow
            </Button>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Standard Client Request Workflow</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {workflowStages.map((stage, index) => (
                  <div key={stage.id} className="flex items-center gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-medium">
                        {stage.id}
                      </div>
                    </div>
                    <div className="flex-1 border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold">{stage.name}</h4>
                        <div className="flex items-center gap-2">
                          {stage.required && (
                            <Badge variant="outline" className="text-red-600">
                              Required
                            </Badge>
                          )}
                          <Badge variant="secondary">
                            {stage.estimatedDuration}
                          </Badge>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">
                        {stage.description}
                      </p>
                      <div className="text-sm">
                        <span className="font-medium">Assigned Role:</span> {stage.assignedRole}
                      </div>
                    </div>
                    {index < workflowStages.length - 1 && (
                      <ArrowRight className="h-4 w-4 text-muted-foreground" />
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Request Volume</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span>This Month</span>
                    <span className="font-bold">47</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Last Month</span>
                    <span className="font-bold">32</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Growth</span>
                    <span className="font-bold text-green-600">+47%</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Response Times</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span>Average Response</span>
                    <span className="font-bold">2.3 days</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Target SLA</span>
                    <span className="font-bold">3.0 days</span>
                  </div>
                  <div className="flex justify-between">
                    <span>SLA Compliance</span>
                    <span className="font-bold text-green-600">94%</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Client Satisfaction</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span>Average Rating</span>
                    <span className="font-bold">4.8/5.0</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Response Rate</span>
                    <span className="font-bold">89%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Recommendation Score</span>
                    <span className="font-bold text-green-600">9.2/10</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Request Type Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { type: 'Investment Inquiry', count: 15, percentage: 35 },
                  { type: 'Document Request', count: 12, percentage: 28 },
                  { type: 'Meeting Request', count: 8, percentage: 19 },
                  { type: 'Portfolio Update', count: 5, percentage: 12 },
                  { type: 'Due Diligence', count: 3, percentage: 6 }
                ].map((item) => (
                  <div key={item.type} className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span>{item.type}</span>
                      <span>{item.count} ({item.percentage}%)</span>
                    </div>
                    <Progress value={item.percentage} className="h-2" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Workflow Dialog */}
      <Dialog open={showWorkflowDialog} onOpenChange={setShowWorkflowDialog}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>Workflow Management</DialogTitle>
          </DialogHeader>
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Active Workflows</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span>Standard Request Process</span>
                      <Badge variant="secondary">Active</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Investment Inquiry Process</span>
                      <Badge variant="secondary">Active</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Meeting Request Process</span>
                      <Badge variant="outline">Draft</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Automation Rules</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span>Auto-assign by client tier</span>
                      <Badge className="bg-green-100 text-green-800">Enabled</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Urgent priority escalation</span>
                      <Badge className="bg-green-100 text-green-800">Enabled</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>SLA breach notifications</span>
                      <Badge className="bg-green-100 text-green-800">Enabled</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};