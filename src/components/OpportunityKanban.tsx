import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { OpportunityForm } from '@/components/OpportunityForm';
import { OpportunityFormData } from '@/types/opportunity';
import { 
  Target, 
  DollarSign, 
  TrendingUp, 
  User, 
  Calendar,
  Plus
} from 'lucide-react';

interface Opportunity {
  id: string;
  name: string;
  description: string;
  fitScore: number;
  status: string;
  assetClass: string;
  value: string;
  analyst: string;
  dateAdded: string;
  source: string;
}

interface KanbanColumnProps {
  title: string;
  status: string;
  opportunities: Opportunity[];
  count: number;
}

interface OpportunityCardProps {
  opportunity: Opportunity;
}

const OpportunityCard: React.FC<OpportunityCardProps> = ({ opportunity }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: opportunity.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const getFitScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 80) return 'text-yellow-600';
    if (score >= 70) return 'text-orange-600';
    return 'text-red-600';
  };

  return (
    <Card
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="mb-3 cursor-grab hover:shadow-md transition-shadow"
    >
      <CardContent className="p-4">
        <div className="space-y-3">
          <div>
            <Link 
              to={`/opportunities/${opportunity.id}`}
              className="font-semibold text-sm text-slate-900 hover:text-blue-600 line-clamp-2"
            >
              {opportunity.name}
            </Link>
            <p className="text-xs text-slate-600 mt-1 line-clamp-2">
              {opportunity.description}
            </p>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-1">
              <Target className="h-3 w-3 text-slate-400" />
              <span className={`text-xs font-medium ${getFitScoreColor(opportunity.fitScore)}`}>
                {opportunity.fitScore}%
              </span>
            </div>
            <Badge variant="outline" className="text-xs">
              {opportunity.source}
            </Badge>
          </div>
          
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="flex items-center">
              <DollarSign className="h-3 w-3 mr-1 text-slate-400" />
              <span className="font-medium">{opportunity.value}</span>
            </div>
            <div className="flex items-center">
              <TrendingUp className="h-3 w-3 mr-1 text-slate-400" />
              <span className="truncate">{opportunity.assetClass}</span>
            </div>
            <div className="flex items-center">
              <User className="h-3 w-3 mr-1 text-slate-400" />
              <span className="truncate">{opportunity.analyst}</span>
            </div>
            <div className="flex items-center">
              <Calendar className="h-3 w-3 mr-1 text-slate-400" />
              <span>{opportunity.dateAdded}</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

const KanbanColumn: React.FC<KanbanColumnProps> = ({ title, status, opportunities, count }) => {
  const getColumnColor = (status: string) => {
    switch (status) {
      case 'Pre-Screening': return 'border-t-yellow-500 bg-yellow-50';
      case 'Due Diligence': return 'border-t-purple-500 bg-purple-50';
      case 'IC Review': return 'border-t-orange-500 bg-orange-50';
      case 'Approved': return 'border-t-green-500 bg-green-50';
      case 'Rejected': return 'border-t-red-500 bg-red-50';
      default: return 'border-t-gray-500 bg-gray-50';
    }
  };

  return (
    <div className={`flex-shrink-0 w-80 ${getColumnColor(status)} rounded-lg border-t-4 p-4`}>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-semibold text-slate-900">{title}</h3>
          <span className="text-sm text-slate-600">{count} opportunities</span>
        </div>
        <Button size="sm" variant="ghost">
          <Plus className="h-4 w-4" />
        </Button>
      </div>
      
      <SortableContext items={opportunities.map(o => o.id)} strategy={verticalListSortingStrategy}>
        <div className="space-y-2 min-h-32">
          {opportunities.map((opportunity) => (
            <OpportunityCard key={opportunity.id} opportunity={opportunity} />
          ))}
        </div>
      </SortableContext>
    </div>
  );
};

export const OpportunityKanban: React.FC<{
  searchTerm: string;
  statusFilter: string;
  assetClassFilter: string;
  ownerFilter: string;
  investmentTargetFilter?: string;
}> = ({ searchTerm, statusFilter, assetClassFilter, ownerFilter, investmentTargetFilter }) => {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [opportunities, setOpportunities] = useState<Opportunity[]>([
    {
      id: 'OP-2025-001',
      name: 'Nordic Healthcare Platform',
      description: 'Digital healthcare solutions serving 2M+ patients across Scandinavia',
      fitScore: 94,
      status: 'Pre-Screening',
      assetClass: 'Private Equity',
      value: '$85M',
      analyst: 'Sarah Chen',
      dateAdded: '2025-01-20',
      source: 'AI Sourced'
    },
    {
      id: 'OP-2025-002',
      name: 'European Wind Portfolio',
      description: 'Offshore wind farms across Germany, Denmark, and Netherlands',
      fitScore: 91,
      status: 'Pre-Screening',
      assetClass: 'Infrastructure',
      value: '$125M',
      analyst: 'Mike Johnson',
      dateAdded: '2025-01-19',
      source: 'Email'
    },
    {
      id: 'OP-2025-003',
      name: 'Prime Logistics Centers',
      description: 'Last-mile delivery hubs in major European cities',
      fitScore: 88,
      status: 'IC Review',
      assetClass: 'Real Estate',
      value: '$195M',
      analyst: 'Lisa Wang',
      dateAdded: '2025-01-18',
      source: 'Manual Entry'
    },
    {
      id: 'OP-2025-004',
      name: 'Global Manufacturing Fund',
      description: 'Industrial automation and robotics companies across EMEA',
      fitScore: 82,
      status: 'Approved',
      assetClass: 'Private Equity',
      value: '$275M',
      analyst: 'David Kim',
      dateAdded: '2025-01-17',
      source: 'Web Scraping'
    },
    {
      id: 'OP-2025-005',
      name: 'FinTech Innovation Series',
      description: 'Early-stage financial technology startups focusing on embedded finance',
      fitScore: 96,
      status: 'Due Diligence',
      assetClass: 'Venture Capital',
      value: '$45M',
      analyst: 'Emma Rodriguez',
      dateAdded: '2025-01-16',
      source: 'AI Sourced'
    }
  ]);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  const columns = [
    { id: 'Pre-Screening', title: 'Pre-Screening' },
    { id: 'Due Diligence', title: 'Due Diligence' },
    { id: 'IC Review', title: 'IC Review' },
    { id: 'Approved', title: 'Approved' },
    { id: 'Rejected', title: 'Rejected' },
  ];

  // Filter opportunities based on search and filters
  const filteredOpportunities = opportunities.filter(opp => {
    const matchesSearch = !searchTerm || 
      opp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      opp.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || 
      opp.status.toLowerCase().replace(' ', '-') === statusFilter;
    
    const matchesAssetClass = assetClassFilter === 'all' || 
      opp.assetClass.toLowerCase().replace(' ', '-') === assetClassFilter;
    
    const matchesOwner = ownerFilter === 'all' || 
      opp.analyst.toLowerCase().replace(' ', '-') === ownerFilter;
    
    return matchesSearch && matchesStatus && matchesAssetClass && matchesOwner;
  });

  const getOpportunitiesByStatus = (status: string) => {
    return filteredOpportunities.filter(opp => opp.status === status);
  };

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as string);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    
    if (!over) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    // Find the active opportunity
    const activeOpportunity = opportunities.find(opp => opp.id === activeId);
    if (!activeOpportunity) return;

    // Determine the new status based on which column it was dropped in
    let newStatus = activeOpportunity.status;
    
    // Check if it's dropped over a column (column IDs are the status names)
    if (columns.some(col => col.id === overId)) {
      newStatus = overId;
    } else {
      // If dropped over another opportunity, find that opportunity's status
      const targetOpportunity = opportunities.find(opp => opp.id === overId);
      if (targetOpportunity) {
        newStatus = targetOpportunity.status;
      }
    }

    // Update the opportunity status
    if (newStatus !== activeOpportunity.status) {
      setOpportunities(prevOpportunities =>
        prevOpportunities.map(opp =>
          opp.id === activeId ? { ...opp, status: newStatus } : opp
        )
      );
    }

    setActiveId(null);
  };

  const activeOpportunity = activeId ? opportunities.find(opp => opp.id === activeId) : null;

  const handleCreateOpportunity = async (data: OpportunityFormData) => {
    console.log('Creating opportunity:', data);
    setShowCreateDialog(false);
    // Here you would typically call an API to create the opportunity
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-slate-900">Opportunities Kanban</h1>
        <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              New Opportunity
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Create New Opportunity</DialogTitle>
            </DialogHeader>
            <OpportunityForm
              mode="create"
              onSubmit={handleCreateOpportunity}
              onCancel={() => setShowCreateDialog(false)}
            />
          </DialogContent>
        </Dialog>
      </div>

      <DndContext
        sensors={sensors}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div className="flex gap-4 overflow-x-auto pb-4 max-w-full">
          <div className="flex gap-4 min-w-fit">
            {columns.map((column) => {
              const columnOpportunities = getOpportunitiesByStatus(column.id);
              return (
                <KanbanColumn
                  key={column.id}
                  title={column.title}
                  status={column.id}
                  opportunities={columnOpportunities}
                  count={columnOpportunities.length}
                />
              );
            })}
          </div>
        </div>

        <DragOverlay>
          {activeOpportunity ? (
            <OpportunityCard opportunity={activeOpportunity} />
          ) : null}
        </DragOverlay>
      </DndContext>
    </div>
  );
};