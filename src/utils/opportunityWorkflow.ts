export interface NextAction {
  actionType: 'task' | 'review' | 'approval';
  title: string;
  description: string;
  taskTemplate: {
    title: string;
    description: string;
    category: string;
    priority: 'High' | 'Medium' | 'Low';
    estimatedDays: number;
  };
  buttonText: string;
  buttonVariant: 'default' | 'outline' | 'secondary';
  urgency: 'urgent' | 'normal' | 'low';
}

export const OPPORTUNITY_WORKFLOW: Record<string, NextAction> = {
  'Pre-Screening': {
    actionType: 'task',
    title: 'Generate Sniff Test',
    description: 'Initial screening and fit assessment required',
    taskTemplate: {
      title: 'Generate Sniff Test Analysis',
      description: 'Complete initial screening assessment including strategic fit, size alignment, and basic due diligence',
      category: 'Pre-Screening',
      priority: 'High',
      estimatedDays: 3
    },
    buttonText: 'Generate Sniff Test',
    buttonVariant: 'default',
    urgency: 'urgent'
  },
  'Sniff Test': {
    actionType: 'task',
    title: 'Complete DD Preparation',
    description: 'Prepare for comprehensive due diligence',
    taskTemplate: {
      title: 'Due Diligence Preparation',
      description: 'Prepare DD checklist, assign team members, and schedule management meetings',
      category: 'DD Preparation',
      priority: 'High',
      estimatedDays: 5
    },
    buttonText: 'Start DD Prep',
    buttonVariant: 'default',
    urgency: 'urgent'
  },
  'Due Diligence': {
    actionType: 'task',
    title: 'Finalize Investment Memo',
    description: 'Complete investment memo and prepare for IC',
    taskTemplate: {
      title: 'Investment Memo Completion',
      description: 'Finalize investment memo with financial models, risk assessment, and recommendation',
      category: 'Investment Analysis',
      priority: 'High',
      estimatedDays: 7
    },
    buttonText: 'Complete Memo',
    buttonVariant: 'default',
    urgency: 'normal'
  },
  'IC Review': {
    actionType: 'task',
    title: 'Prepare IC Presentation',
    description: 'Create presentation for Investment Committee',
    taskTemplate: {
      title: 'IC Presentation Preparation',
      description: 'Prepare comprehensive presentation slides and supporting materials for Investment Committee meeting',
      category: 'IC Preparation',
      priority: 'High',
      estimatedDays: 2
    },
    buttonText: 'Prepare IC',
    buttonVariant: 'default',
    urgency: 'urgent'
  },
  'Approved': {
    actionType: 'task',
    title: 'Execute Investment',
    description: 'Begin legal documentation and capital deployment',
    taskTemplate: {
      title: 'Investment Execution',
      description: 'Execute legal documentation, coordinate capital calls, and manage investment closing',
      category: 'Post-Approval',
      priority: 'Medium',
      estimatedDays: 14
    },
    buttonText: 'Execute Investment',
    buttonVariant: 'secondary',
    urgency: 'normal'
  }
};

export const getNextAction = (status: string): NextAction | null => {
  return OPPORTUNITY_WORKFLOW[status] || null;
};

export const createTaskFromOpportunity = (
  opportunity: any, 
  action: NextAction, 
  assignee: string = opportunity.analyst
) => {
  const dueDate = new Date();
  dueDate.setDate(dueDate.getDate() + action.taskTemplate.estimatedDays);

  return {
    id: `TSK-${Date.now()}`,
    title: action.taskTemplate.title,
    description: action.taskTemplate.description,
    priority: action.taskTemplate.priority,
    status: 'Not Started' as const,
    assignee: assignee,
    dueDate: dueDate.toISOString().split('T')[0],
    opportunity: opportunity.id,
    category: action.taskTemplate.category,
    completed: false,
    createdFrom: 'opportunity_workflow',
    opportunityName: opportunity.name
  };
};

export const getUrgencyColor = (urgency: string) => {
  switch (urgency) {
    case 'urgent': return 'bg-red-50 border-red-200 text-red-800';
    case 'normal': return 'bg-blue-50 border-blue-200 text-blue-800';
    case 'low': return 'bg-gray-50 border-gray-200 text-gray-800';
    default: return 'bg-gray-50 border-gray-200 text-gray-800';
  }
};