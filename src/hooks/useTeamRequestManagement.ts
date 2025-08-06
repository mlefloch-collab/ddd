import { useState } from 'react';

export interface TeamRequest {
  id: string;
  type: 'target_rejection' | 'target_adjustment' | 'general';
  title: string;
  description: string;
  assignedTo: string;
  createdBy: string;
  createdDate: string;
  status: 'Open' | 'In Progress' | 'Completed' | 'Cancelled';
  priority: 'Low' | 'Medium' | 'High' | 'Urgent';
  dueDate?: string;
  relatedEntityId?: string;
  relatedEntityType?: 'investment_target' | 'opportunity';
  comments: string;
}

const INITIAL_REQUESTS: TeamRequest[] = [
  {
    id: 'TR-2025-001',
    type: 'general',
    title: 'Review Q1 Portfolio Performance',
    description: 'Comprehensive review of portfolio performance for Q1 2025',
    assignedTo: 'john.doe@company.com',
    createdBy: 'sarah.wilson@company.com',
    createdDate: '2025-01-25',
    status: 'Open',
    priority: 'Medium',
    dueDate: '2025-02-15',
    comments: 'Please focus on technology sector performance'
  },
];

export const useTeamRequestManagement = () => {
  const [requests, setRequests] = useState<TeamRequest[]>(INITIAL_REQUESTS);

  const addRequest = (newRequest: Omit<TeamRequest, 'id'>) => {
    const id = `TR-${new Date().getFullYear()}-${String(requests.length + 1).padStart(3, '0')}`;
    const request: TeamRequest = {
      id,
      ...newRequest,
    };
    setRequests(prev => [request, ...prev]);
    return request;
  };

  const updateRequest = (requestId: string, updates: Partial<TeamRequest>) => {
    setRequests(prev =>
      prev.map(request =>
        request.id === requestId ? { ...request, ...updates } : request
      )
    );
  };

  const deleteRequest = (requestId: string) => {
    setRequests(prev => prev.filter(request => request.id !== requestId));
  };

  const getRequestsByAssignee = (assigneeEmail: string) => {
    return requests.filter(request => request.assignedTo === assigneeEmail);
  };

  const getRequestStats = () => {
    return {
      total: requests.length,
      open: requests.filter(r => r.status === 'Open').length,
      inProgress: requests.filter(r => r.status === 'In Progress').length,
      completed: requests.filter(r => r.status === 'Completed').length,
    };
  };

  const createTargetRejectionRequest = (target: any, comments: string, rejectedBy: string) => {
    return addRequest({
      type: 'target_rejection',
      title: `Investment Target Rejected: ${target.name}`,
      description: `Investment target "${target.name}" has been rejected and needs revision.`,
      assignedTo: target.createdBy || 'target.creator@company.com',
      createdBy: rejectedBy,
      createdDate: new Date().toISOString().split('T')[0],
      status: 'Open',
      priority: 'High',
      relatedEntityId: target.id,
      relatedEntityType: 'investment_target',
      comments: comments,
      dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 7 days from now
    });
  };

  const createTargetAdjustmentRequest = (target: any, comments: string, requestedBy: string) => {
    return addRequest({
      type: 'target_adjustment',
      title: `Investment Target Adjustment Requested: ${target.name}`,
      description: `Adjustments have been requested for investment target "${target.name}".`,
      assignedTo: target.createdBy || 'target.creator@company.com',
      createdBy: requestedBy,
      createdDate: new Date().toISOString().split('T')[0],
      status: 'Open',
      priority: 'Medium',
      relatedEntityId: target.id,
      relatedEntityType: 'investment_target',
      comments: comments,
      dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 14 days from now
    });
  };

  return {
    requests,
    addRequest,
    updateRequest,
    deleteRequest,
    getRequestsByAssignee,
    getRequestStats,
    createTargetRejectionRequest,
    createTargetAdjustmentRequest,
  };
};