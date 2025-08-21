import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import AddTaskModal from './AddTaskModal';
import AddRequestModal from './AddRequestModal';
import { 
  CheckSquare, 
  Clock, 
  MessageSquare, 
  AlertTriangle, 
  User, 
  Calendar, 
  Filter,
  Plus,
  Search
} from 'lucide-react';

interface TodoManagementProps {
  opportunityId: string;
}

const TodoManagement = ({ opportunityId }: TodoManagementProps) => {
  const [activeTab, setActiveTab] = useState('tasks');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [isClientRequestModalOpen, setIsClientRequestModalOpen] = useState(false);
  const [isTeamRequestModalOpen, setIsTeamRequestModalOpen] = useState(false);

  // Mock data - replace with actual data fetching
  const [tasks, setTasks] = useState([
    {
      id: 'task-1',
      title: 'Complete Investment Memo for Nordic Healthcare',
      description: 'Finalize investment memo with updated financial projections and market analysis',
      assignee: 'Sarah Chen',
      dueDate: '2024-01-25',
      category: 'Investment Analysis',
      priority: 'High',
      status: 'In Progress',
      opportunityId: 'OP-2025-001',
      completed: false
    },
    {
      id: 'task-2',
      title: 'Legal Due Diligence Review',
      description: 'Review legal DD findings and prepare summary for IC presentation',
      assignee: 'David Kim',
      dueDate: '2024-01-28',
      category: 'Legal',
      priority: 'Medium',
      status: 'Pending',
      opportunityId: 'OP-2025-001',
      completed: false
    },
    {
      id: 'task-3',
      title: 'IC Presentation Preparation',
      description: 'Prepare slides for Investment Committee meeting on Nordic Healthcare',
      assignee: 'Sarah Chen',
      dueDate: '2024-01-30',
      category: 'Presentation',
      priority: 'High',
      status: 'Not Started',
      opportunityId: 'OP-2025-001',
      completed: false
    }
  ]);

  const [clientRequests, setClientRequests] = useState([

  
    {
      id: 'req-1',
      title: 'Additional Financial Information',
      description: 'Client requested updated financial statements for Q4',
      requester: 'Nordic Ventures',
      dueDate: '2024-01-26',
      priority: 'High',
      status: 'Pending',
      type: 'Information Request'
    },
    {
      id: 'req-2',
      title: 'Management Interview Schedule',
      description: 'Schedule follow-up interviews with key management team',
      requester: 'Nordic Ventures',
      dueDate: '2024-01-29',
      priority: 'Medium',
      status: 'In Progress',
      type: 'Meeting Request'
    }
  ]);

  const [teamRequests, setTeamRequests] = useState([

  
    {
      id: 'team-1',
      title: 'Technical DD Support',
      description: 'Need technical team input on platform architecture',
      requester: 'Sarah Chen',
      dueDate: '2024-01-27',
      priority: 'Medium',
      status: 'Assigned',
      assignee: 'Tech Team'
    }
  ]);

  const stats = {
    totalTasks: tasks.length,
    inProgress: tasks.filter(t => t.status === 'In Progress').length,
    clientRequests: clientRequests.length,
    highPriority: [...tasks, ...clientRequests, ...teamRequests].filter(item => item.priority === 'High').length
  };

  const handleAddTask = (newTask: any) => {
    const task = {
      ...newTask,
      id: `task-${Date.now()}`,
    };
    setTasks(prev => [...prev, task]);
  };

  const handleAddClientRequest = (newRequest: any) => {
    const request = {
      ...newRequest,
      id: `req-${Date.now()}`,
    };
    setClientRequests(prev => [...prev, request]);
  };

  const handleAddTeamRequest = (newRequest: any) => {
    const request = {
      ...newRequest,
      id: `team-${Date.now()}`,
    };
    setTeamRequests(prev => [...prev, request]);
  };

  const getPriorityColor = (priority: string) => {
    switch (priority.toLowerCase()) {
      case 'high':
        return 'destructive';
      case 'medium':
        return 'outline';
      case 'low':
        return 'secondary';
      default:
        return 'outline';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'in progress':
        return 'bg-blue-100 text-blue-800';
      case 'pending':
        return 'bg-orange-100 text-orange-800';
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'not started':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const StatCard = ({ title, value, icon: Icon, color }: any) => (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">{title}</p>
            <p className="text-2xl font-bold">{value}</p>
          </div>
          <Icon className={`h-8 w-8 ${color}`} />
        </div>
      </CardContent>
    </Card>
  );

  const TaskItem = ({ task, onToggle }: any) => (
    <div className="flex items-start gap-3 p-4 border rounded-lg hover:bg-muted/50 transition-colors">
      <Checkbox 
        checked={task.completed} 
        onCheckedChange={() => onToggle(task.id)}
        className="mt-1"
      />
      <div className="flex-1 space-y-2">
        <div className="flex items-start justify-between">
          <h4 className={`font-medium ${task.completed ? 'line-through text-muted-foreground' : ''}`}>
            {task.title}
          </h4>
          <div className="flex items-center gap-2">
            <Badge variant={getPriorityColor(task.priority)}>{task.priority}</Badge>
            <Badge className={getStatusColor(task.status)}>{task.status}</Badge>
          </div>
        </div>
        <p className="text-sm text-muted-foreground">{task.description}</p>
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <User className="h-3 w-3" />
            <span>{task.assignee}</span>
          </div>
          <div className="flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            <span>Due: {task.dueDate}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            <span>{task.category}</span>
          </div>
          <span>•</span>
          <span>{task.opportunityId}</span>
        </div>
      </div>
    </div>
  );

  const RequestItem = ({ request }: any) => (
    <div className="p-4 border rounded-lg space-y-2">
      <div className="flex items-start justify-between">
        <h4 className="font-medium">{request.title}</h4>
        <div className="flex items-center gap-2">
          <Badge variant={getPriorityColor(request.priority)}>{request.priority}</Badge>
          <Badge className={getStatusColor(request.status)}>{request.status}</Badge>
        </div>
      </div>
      <p className="text-sm text-muted-foreground">{request.description}</p>
      <div className="flex items-center gap-4 text-xs text-muted-foreground">
        <div className="flex items-center gap-1">
          <User className="h-3 w-3" />
          <span>{request.requester}</span>
        </div>
        <div className="flex items-center gap-1">
          <Calendar className="h-3 w-3" />
          <span>Due: {request.dueDate}</span>
        </div>
        {request.type && (
          <div className="flex items-center gap-1">
            <MessageSquare className="h-3 w-3" />
            <span>{request.type}</span>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">To-Do</h2>
            <p className="text-muted-foreground">Manage tasks and client requests for opportunity activities</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => setIsTaskModalOpen(true)}>
              <Plus className="h-4 w-4 mr-2" />
              New Task
            </Button>
            <Button size="sm" onClick={() => {
              if (activeTab === 'client-requests') {
                setIsClientRequestModalOpen(true);
              } else {
                setIsTeamRequestModalOpen(true);
              }
            }}>
              <Plus className="h-4 w-4 mr-2" />
              New Request
            </Button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard 
          title="Total Tasks" 
          value={stats.totalTasks} 
          icon={CheckSquare} 
          color="text-blue-500" 
        />
        <StatCard 
          title="In Progress" 
          value={stats.inProgress} 
          icon={Clock} 
          color="text-orange-500" 
        />
        <StatCard 
          title="Client Requests" 
          value={stats.clientRequests} 
          icon={MessageSquare} 
          color="text-purple-500" 
        />
        <StatCard 
          title="High Priority" 
          value={stats.highPriority} 
          icon={AlertTriangle} 
          color="text-red-500" 
        />
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="tasks">Tasks ({tasks.length})</TabsTrigger>
          <TabsTrigger value="client-requests">Client Requests ({clientRequests.length})</TabsTrigger>
          <TabsTrigger value="team-requests">Team Requests ({teamRequests.length})</TabsTrigger>
        </TabsList>

        {/* Filters */}
        <div className="flex items-center gap-4 py-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="All Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="in-progress">In Progress</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="not-started">Not Started</SelectItem>
            </SelectContent>
          </Select>
          <Select value={priorityFilter} onValueChange={setPriorityFilter}>
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="All Priority" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Priority</SelectItem>
              <SelectItem value="high">High</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="low">Low</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm">
            <Filter className="h-4 w-4 mr-2" />
            Advanced Filters
          </Button>
        </div>

        <TabsContent value="tasks" className="space-y-4">
          {tasks.map((task) => (
            <TaskItem 
              key={task.id} 
              task={task} 
              onToggle={(id: string) => {
                // Handle task toggle
                console.log('Toggle task:', id);
              }}
            />
          ))}
        </TabsContent>

        <TabsContent value="client-requests" className="space-y-4">
          {clientRequests.map((request) => (
            <RequestItem key={request.id} request={request} />
          ))}
        </TabsContent>

        <TabsContent value="team-requests" className="space-y-4">
          {teamRequests.map((request) => (
            <RequestItem key={request.id} request={request} />
          ))}
        </TabsContent>
      </Tabs>

      <AddTaskModal
        isOpen={isTaskModalOpen}
        onClose={() => setIsTaskModalOpen(false)}
        onSave={handleAddTask}
        opportunityId={opportunityId}
      />

      <AddRequestModal
        isOpen={isClientRequestModalOpen}
        onClose={() => setIsClientRequestModalOpen(false)}
        onSave={handleAddClientRequest}
        opportunityId={opportunityId}
        requestType="client"
      />

      <AddRequestModal
        isOpen={isTeamRequestModalOpen}
        onClose={() => setIsTeamRequestModalOpen(false)}
        onSave={handleAddTeamRequest}
        opportunityId={opportunityId}
        requestType="team"
      />
    </div>
  );
};

export default TodoManagement;