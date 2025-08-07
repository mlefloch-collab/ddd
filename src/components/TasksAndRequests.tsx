import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useTeamRequestManagement } from '@/hooks/useTeamRequestManagement';
import { 
  CheckSquare, 
  Clock, 
  User, 
  AlertTriangle,
  Calendar,
  Plus,
  Filter,
  Search,
  Mail,
  Phone,
  Building,
  MessageSquare,
  FileText,
  CheckCircle,
  Zap,
  XCircle,
  Eye,
  Send
} from 'lucide-react';
import { InvestmentTargetReviewModal } from '@/components/InvestmentTargetReviewModal';
import { toast } from 'sonner';

interface Task {
  id: string;
  title: string;
  description: string;
  priority: 'High' | 'Medium' | 'Low';
  status: 'Not Started' | 'In Progress' | 'Pending' | 'Completed';
  assignee: string;
  dueDate: string;
  opportunityId?: string;
  category: string;
  completed: boolean;
}

interface ClientRequest {
  id: string;
  clientName: string;
  clientCompany: string;
  contactEmail: string;
  requestType: string;
  subject: string;
  description: string;
  priority: 'Low' | 'Medium' | 'High' | 'Urgent';
  status: 'New' | 'In Review' | 'In Progress' | 'Pending Response' | 'Completed' | 'On Hold';
  assignedTo?: string;
  createdAt: string;
  dueDate?: string;
  opportunityId?: string;
  clientTier: string;
}


export const TasksAndRequests = () => {
  const { requests: teamRequests, updateRequest, getRequestStats } = useTeamRequestManagement();
  const [activeTab, setActiveTab] = useState('tasks');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [showCreateTaskDialog, setShowCreateTaskDialog] = useState(false);
  const [showCreateRequestDialog, setShowCreateRequestDialog] = useState(false);
  const [reviewTarget, setReviewTarget] = useState(null);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);

  // Mock data for tasks
  const tasks: Task[] = [
    {
      id: 'TSK-001',
      title: 'Complete Investment Memo for Nordic Healthcare',
      description: 'Finalize investment memo with updated financial projections and market analysis',
      priority: 'High',
      status: 'In Progress',
      assignee: 'Sarah Chen',
      dueDate: '2024-01-25',
      opportunityId: 'OP-2025-001',
      category: 'Investment Analysis',
      completed: false
    },
    {
      id: 'TSK-002',
      title: 'Legal Due Diligence Review',
      description: 'Review legal DD findings and prepare summary for IC presentation',
      priority: 'Medium',
      status: 'Pending',
      assignee: 'David Kim',
      dueDate: '2024-01-28',
      opportunityId: 'OP-2025-001',
      category: 'Legal',
      completed: false
    },
    {
      id: 'TSK-003',
      title: 'IC Presentation Preparation',
      description: 'Prepare slides for Investment Committee meeting on Nordic Healthcare',
      priority: 'High',
      status: 'Not Started',
      assignee: 'Lisa Wang',
      dueDate: '2024-01-30',
      opportunityId: 'OP-2025-001',
      category: 'IC Preparation',
      completed: false
    }
  ];

  const handleTeamRequestStatusChange = (requestId: string, newStatus: string) => {
    updateRequest(requestId, { status: newStatus as 'Open' | 'In Progress' | 'Completed' | 'Cancelled' });
  };

  // Mock data for client requests
  const clientRequests: ClientRequest[] = [
    {
      id: 'REQ001',
      clientName: 'John Smith',
      clientCompany: 'Pension Fund ABC',
      contactEmail: 'john.smith@pensionfund.com',
      requestType: 'Investment Inquiry',
      subject: 'Interest in Nordic Healthcare Co-Investment',
      description: 'Our pension fund is interested in co-investing in the Nordic Healthcare opportunity. Please provide investment details and terms.',
      priority: 'High',
      status: 'In Progress',
      assignedTo: 'Sarah Chen',
      createdAt: '2024-01-20T14:00:00Z',
      dueDate: '2024-01-25',
      opportunityId: 'OP-2025-001',
      clientTier: 'Tier 1'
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
      clientTier: 'Tier 2'
    }
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High': case 'Urgent': return 'bg-red-100 text-red-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed': return 'bg-green-100 text-green-800';
      case 'In Progress': return 'bg-blue-100 text-blue-800';
      case 'Pending': case 'Pending Response': return 'bg-orange-100 text-orange-800';
      case 'New': return 'bg-blue-100 text-blue-800';
      case 'In Review': return 'bg-yellow-100 text-yellow-800';
      case 'Not Started': case 'On Hold': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const isOverdue = (dueDate: string) => {
    return new Date(dueDate) < new Date();
  };

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         task.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || task.status === statusFilter;
    const matchesPriority = priorityFilter === 'all' || task.priority === priorityFilter;
    return matchesSearch && matchesStatus && matchesPriority;
  });

  const filteredRequests = clientRequests.filter(request => {
    const matchesSearch = request.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.clientCompany.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.subject.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || request.status === statusFilter;
    const matchesPriority = priorityFilter === 'all' || request.priority === priorityFilter;
    return matchesSearch && matchesStatus && matchesPriority;
  });

  const filteredTeamRequests = teamRequests.filter(request => {
    const matchesSearch = request.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || request.status === statusFilter;
    const matchesPriority = priorityFilter === 'all' || request.priority === priorityFilter;
    return matchesSearch && matchesStatus && matchesPriority;
  });

  const teamRequestStats = getRequestStats();

  const taskStats = {
    total: tasks.length,
    completed: tasks.filter(t => t.completed).length,
    inProgress: tasks.filter(t => t.status === 'In Progress').length,
    overdue: tasks.filter(t => isOverdue(t.dueDate) && !t.completed).length
  };

  const requestStats = {
    total: clientRequests.length,
    new: clientRequests.filter(r => r.status === 'New').length,
    inProgress: clientRequests.filter(r => r.status === 'In Progress').length,
    highPriority: clientRequests.filter(r => r.priority === 'High' || r.priority === 'Urgent').length
  };

  const handleValidationAction = (action, request) => {
    const targetName = request.title;
    
    if (action === 'approve') {
      toast.success(`"${targetName}" has been approved and is now Active.`);
    } else if (action === 'reject') {
      toast.error(`"${targetName}" has been rejected.`);
    } else if (action === 'review') {
      setReviewTarget(request);
      setIsReviewModalOpen(true);
    }
  };

  // Request Form Component
  const RequestForm = ({ onClose }: { onClose: () => void }) => {
    const [requestType, setRequestType] = useState('');
    const [selectedInvestment, setSelectedInvestment] = useState('');
    
    const isClientRequest = ['Information Request', 'Meeting Request', 'Investment Inquiry'].includes(requestType);
    
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label>Request Type</Label>
            <Select value={requestType} onValueChange={setRequestType}>
              <SelectTrigger>
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Information Request">Information Request</SelectItem>
                <SelectItem value="Meeting Request">Meeting Request</SelectItem>
                <SelectItem value="Investment Inquiry">Investment Inquiry</SelectItem>
                <SelectItem value="Document Request">Document Request</SelectItem>
                <SelectItem value="Internal Task">Internal Task</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Associated Investment</Label>
            <Select value={selectedInvestment} onValueChange={setSelectedInvestment}>
              <SelectTrigger>
                <SelectValue placeholder="Select investment" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="OP-2025-001">Nordic Digital Health Solutions</SelectItem>
                <SelectItem value="OP-2025-002">European Growth Initiative</SelectItem>
                <SelectItem value="OP-2025-003">Asia-Pacific Technology Growth</SelectItem>
                <SelectItem value="none">No specific investment</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        
        {isClientRequest && (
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
        )}
        
        {isClientRequest && (
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Email</Label>
              <Input type="email" placeholder="client@company.com" />
            </div>
            <div>
              <Label>Client Tier</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Tier" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Tier 1">Tier 1</SelectItem>
                  <SelectItem value="Tier 2">Tier 2</SelectItem>
                  <SelectItem value="Tier 3">Tier 3</SelectItem>
                  <SelectItem value="Prospect">Prospect</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        )}
        
        <div>
          <Label>Subject</Label>
          <Input placeholder="Enter request subject" />
        </div>
        <div>
          <Label>Description</Label>
          <Textarea placeholder="Describe the request..." rows={3} />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label>Priority</Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Priority" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Low">Low</SelectItem>
                <SelectItem value="Medium">Medium</SelectItem>
                <SelectItem value="High">High</SelectItem>
                <SelectItem value="Urgent">Urgent</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Due Date</Label>
            <Input type="date" />
          </div>
        </div>
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={() => {
            toast.success('Request created successfully!');
            onClose();
          }}>
            Create Request
          </Button>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">To-Do</h1>
          <p className="text-muted-foreground">Manage tasks and client requests for opportunity activities</p>
        </div>
        <div className="flex items-center gap-2">
          <Dialog open={showCreateTaskDialog} onOpenChange={setShowCreateTaskDialog}>
            <DialogTrigger asChild>
              <Button variant="outline">
                <Plus className="h-4 w-4 mr-2" />
                New Task
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Create New Task</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Task Title</Label>
                    <Input placeholder="Enter task title" />
                  </div>
                  <div>
                    <Label>Assignee</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select assignee" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="sarah">Sarah Chen</SelectItem>
                        <SelectItem value="david">David Kim</SelectItem>
                        <SelectItem value="lisa">Lisa Wang</SelectItem>
                        <SelectItem value="mike">Mike Johnson</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div>
                  <Label>Description</Label>
                  <Textarea placeholder="Describe the task..." rows={3} />
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <Label>Priority</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Priority" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Low">Low</SelectItem>
                        <SelectItem value="Medium">Medium</SelectItem>
                        <SelectItem value="High">High</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Due Date</Label>
                    <Input type="date" />
                  </div>
                  <div>
                    <Label>Category</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Investment Analysis">Investment Analysis</SelectItem>
                        <SelectItem value="Legal">Legal</SelectItem>
                        <SelectItem value="IC Preparation">IC Preparation</SelectItem>
                        <SelectItem value="Due Diligence">Due Diligence</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setShowCreateTaskDialog(false)}>
                    Cancel
                  </Button>
                  <Button onClick={() => {
                    toast.success('Task created successfully!');
                    setShowCreateTaskDialog(false);
                  }}>
                    Create Task
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>

          <Dialog open={showCreateRequestDialog} onOpenChange={setShowCreateRequestDialog}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                New Request
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Create New Request</DialogTitle>
              </DialogHeader>
              <RequestForm onClose={() => setShowCreateRequestDialog(false)} />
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
                <p className="text-sm font-medium">Total Tasks</p>
                <p className="text-2xl font-bold">{taskStats.total}</p>
              </div>
              <CheckSquare className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">In Progress</p>
                <p className="text-2xl font-bold text-blue-600">{taskStats.inProgress}</p>
              </div>
              <Clock className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">Client Requests</p>
                <p className="text-2xl font-bold text-purple-600">{requestStats.total}</p>
              </div>
              <MessageSquare className="h-8 w-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">High Priority</p>
                <p className="text-2xl font-bold text-red-600">{requestStats.highPriority}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-red-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="tasks">Tasks ({tasks.length})</TabsTrigger>
          <TabsTrigger value="requests">Client Requests ({clientRequests.length})</TabsTrigger>
          <TabsTrigger value="team-requests">Team Requests ({teamRequests.length})</TabsTrigger>
        </TabsList>

        {/* Filters */}
        <Card>
          <CardContent className="pt-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search..."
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
                  {activeTab === 'tasks' ? (
                    <>
                      <SelectItem value="Not Started">Not Started</SelectItem>
                      <SelectItem value="In Progress">In Progress</SelectItem>
                      <SelectItem value="Pending">Pending</SelectItem>
                      <SelectItem value="Completed">Completed</SelectItem>
                    </>
                  ) : (
                    <>
                      <SelectItem value="New">New</SelectItem>
                      <SelectItem value="In Review">In Review</SelectItem>
                      <SelectItem value="In Progress">In Progress</SelectItem>
                      <SelectItem value="Pending Response">Pending Response</SelectItem>
                      <SelectItem value="Completed">Completed</SelectItem>
                    </>
                  )}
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
                  {activeTab === 'requests' && <SelectItem value="Urgent">Urgent</SelectItem>}
                </SelectContent>
              </Select>

              <Button variant="outline">
                <Filter className="h-4 w-4 mr-2" />
                Advanced Filters
              </Button>
            </div>
          </CardContent>
        </Card>

        <TabsContent value="tasks" className="space-y-4">
          {filteredTasks.map((task) => (
            <Card key={task.id} className={`hover:shadow-lg transition-shadow cursor-pointer ${
              task.completed ? 'bg-gray-50' : ''
            } ${isOverdue(task.dueDate) && !task.completed ? 'border-red-200' : ''}`}>
              <CardContent className="p-6">
                <div className="flex items-start space-x-3">
                  <Checkbox
                    checked={task.completed}
                    className="mt-1"
                  />
                  
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h3 className={`text-lg font-semibold mb-2 ${task.completed ? 'line-through text-slate-500' : 'text-slate-900'}`}>
                          {task.title}
                        </h3>
                        <p className="text-sm text-slate-600">{task.description}</p>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        {isOverdue(task.dueDate) && !task.completed && (
                          <AlertTriangle size={16} className="text-red-500" />
                        )}
                        <Badge className={getPriorityColor(task.priority)}>
                          {task.priority}
                        </Badge>
                        <Badge className={getStatusColor(task.status)}>
                          {task.status}
                        </Badge>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4 text-sm text-slate-500 mt-3">
                      <div className="flex items-center space-x-1">
                        <User size={14} />
                        <span>{task.assignee}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar size={14} />
                        <span>Due: {task.dueDate}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock size={14} />
                        <span>{task.category}</span>
                      </div>
                      {task.opportunityId && (
                        <>
                          <span>•</span>
                          <span>{task.opportunityId}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="requests" className="space-y-4">
          {filteredRequests.map((request) => (
            <Card key={request.id} className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardContent className="p-6">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-4 gap-3">
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-semibold text-slate-900 break-words mb-2">{request.subject}</h3>
                    <p className="text-sm text-slate-600 break-words">{request.description}</p>
                  </div>
                  
                  <div className="flex flex-wrap items-center gap-2 sm:flex-nowrap sm:space-x-2">
                    <Badge className={getPriorityColor(request.priority)}>
                      {request.priority}
                    </Badge>
                    <Badge className={getStatusColor(request.status)}>
                      {request.status}
                    </Badge>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm text-slate-500">
                  <div className="flex items-center space-x-1 min-w-0">
                    <User size={14} className="flex-shrink-0" />
                    <span className="truncate">{request.clientName}</span>
                  </div>
                  <div className="flex items-center space-x-1 min-w-0">
                    <Building size={14} className="flex-shrink-0" />
                    <span className="truncate">{request.clientCompany}</span>
                  </div>
                  <div className="flex items-center space-x-1 min-w-0">
                    <Mail size={14} className="flex-shrink-0" />
                    <span className="truncate">{request.contactEmail}</span>
                  </div>
                  <div className="flex items-center space-x-1 min-w-0">
                    <FileText size={14} className="flex-shrink-0" />
                    <span className="truncate">{request.requestType}</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between mt-3 pt-3 border-t">
                  <div className="flex items-center space-x-4 text-sm text-slate-500">
                    {request.assignedTo && (
                      <div className="flex items-center space-x-1">
                        <User size={14} />
                        <span>Assigned to {request.assignedTo}</span>
                      </div>
                    )}
                    {request.dueDate && (
                      <div className="flex items-center space-x-1">
                        <Calendar size={14} />
                        <span>Due: {request.dueDate}</span>
                      </div>
                    )}
                    <Badge variant="outline" className="text-xs">
                      {request.clientTier}
                    </Badge>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Button size="sm" variant="outline">
                      <MessageSquare className="h-4 w-4 mr-1" />
                      Reply
                    </Button>
                    <Button size="sm" variant="outline">
                      View Details
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="team-requests" className="space-y-4">
          {filteredTeamRequests.map((request) => (
            <Card key={request.id}>
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-medium text-slate-900">{request.title}</h3>
                    <p className="text-sm text-slate-600 mt-1">{request.description}</p>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Badge className={getPriorityColor(request.priority)}>
                      {request.priority}
                    </Badge>
                    <Badge className={getStatusColor(request.status)}>
                      {request.status}
                    </Badge>
                  </div>
                </div>

                {request.type === 'target_rejection' || request.type === 'target_adjustment' ? (
                  <div className="bg-muted rounded-lg p-3 mb-3">
                    <h4 className="font-medium text-sm mb-2">Investment Target Request</h4>
                    <div className="grid grid-cols-1 gap-2 text-xs">
                      <div>
                        <span className="font-medium">Type:</span> {request.type === 'target_rejection' ? 'Rejection' : 'Adjustment Required'}
                      </div>
                      <div>
                        <span className="font-medium">Related Target:</span> {request.relatedEntityId}
                      </div>
                      <div>
                        <span className="font-medium">Comments:</span> {request.comments}
                      </div>
                    </div>
                  </div>
                ) : null}
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-slate-500">
                  <div className="flex items-center space-x-1">
                    <User size={14} />
                    <span>Created by: {request.createdBy}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <FileText size={14} />
                    <span>Type: {request.type.replace('_', ' ')}</span>
                  </div>
                  {request.dueDate && (
                    <div className="flex items-center space-x-1">
                      <Calendar size={14} />
                      <span>Due: {request.dueDate}</span>
                    </div>
                  )}
                  {request.relatedEntityId && (
                    <div className="flex items-center space-x-1">
                      <span>ID: {request.relatedEntityId}</span>
                    </div>
                  )}
                </div>
                
                <div className="flex items-center justify-between mt-3 pt-3 border-t">
                  <div className="text-xs text-slate-500">
                    Created: {new Date(request.createdDate).toLocaleDateString()}
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="text-red-600 border-red-200 hover:bg-red-50"
                      onClick={() => handleValidationAction('reject', request)}
                    >
                      <XCircle className="h-4 w-4 mr-1" />
                      Reject
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => handleValidationAction('review', request)}
                    >
                      <Eye className="h-4 w-4 mr-1" />
                      Review
                    </Button>
                    <Button 
                      size="sm" 
                      className="bg-green-600 hover:bg-green-700"
                      onClick={() => handleValidationAction('approve', request)}
                    >
                      <CheckCircle className="h-4 w-4 mr-1" />
                      Approve
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>
      </Tabs>

      {/* Review Modal */}
      <InvestmentTargetReviewModal
        isOpen={isReviewModalOpen}
        onClose={() => {
          setIsReviewModalOpen(false);
          setReviewTarget(null);
        }}
        target={reviewTarget}
        onStatusChange={handleTeamRequestStatusChange}
      />
    </div>
  );
};