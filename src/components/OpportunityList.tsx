import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { OpportunityForm } from '@/components/OpportunityForm';
import { OpportunityFormData } from '@/types/opportunity';
import { useTaskManagement } from '@/hooks/useTaskManagement';
import { getNextAction, createTaskFromOpportunity, getUrgencyColor } from '@/utils/opportunityWorkflow';
import { useToast } from '@/hooks/use-toast';
import { 
  Filter, 
  Search, 
  Plus, 
  TrendingUp, 
  Calendar,
  User,
  DollarSign,
  Target,
  Edit,
  Save,
  X,
  LayoutGrid,
  Kanban,
  BarChart3,
  Clock,
  CheckCircle,
  ArrowRight,
  PlayCircle
} from 'lucide-react';

export const OpportunityList = ({ searchTerm, statusFilter, assetClassFilter, ownerFilter, investmentTargetFilter }: { 
  searchTerm: string; 
  statusFilter: string; 
  assetClassFilter: string; 
  ownerFilter: string;
  investmentTargetFilter?: string;
}) => {
  const [editingOpportunity, setEditingOpportunity] = useState<string | null>(null);
  const [editData, setEditData] = useState<any>({});
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const { addTask } = useTaskManagement();
  const { toast } = useToast();
  const navigate = useNavigate();

  const opportunities = [
    {
      id: 'OP-2025-001',
      name: 'Nordic Healthcare Platform',
      description: 'Digital healthcare solutions serving 2M+ patients across Scandinavia',
      fitScore: 94,
      strategicFit: 'excellent',
      sizeAlignment: 'High',
      geoAlignment: 'Perfect',
      status: 'Pre-Screening',
      assetClass: 'Private Equity',
      value: '$85M',
      analyst: 'Sarah Chen',
      dateAdded: '2025-01-20',
      source: 'AI Sourced',
      priority: 'High'
    },
    {
      id: 'OP-2025-002',
      name: 'European Wind Portfolio',
      description: 'Offshore wind farms across Germany, Denmark, and Netherlands',
      fitScore: 91,
      strategicFit: 'excellent',
      sizeAlignment: 'High',
      geoAlignment: 'Good',
      status: 'Pre-Screening',
      assetClass: 'Infrastructure',
      value: '$125M',
      analyst: 'Mike Johnson',
      dateAdded: '2025-01-19',
      source: 'Email',
      priority: 'Medium'
    },
    {
      id: 'OP-2025-003',
      name: 'Prime Logistics Centers',
      description: 'Last-mile delivery hubs in major European cities',
      fitScore: 88,
      strategicFit: 'good',
      sizeAlignment: 'Medium',
      geoAlignment: 'Good',
      status: 'Pre-Screening',
      assetClass: 'Real Estate',
      value: '$195M',
      analyst: 'Lisa Wang',
      dateAdded: '2025-01-18',
      source: 'Manual Entry',
      priority: 'Low'
    },
    {
      id: 'OP-2025-004',
      name: 'Global Manufacturing Fund',
      description: 'Industrial automation and robotics companies across EMEA',
      fitScore: 82,
      strategicFit: 'good',
      sizeAlignment: 'High',
      geoAlignment: 'Medium',
      status: 'IC Review',
      assetClass: 'Private Equity',
      value: '$275M',
      analyst: 'David Kim',
      dateAdded: '2025-01-17',
      source: 'Web Scraping',
      priority: 'High'
    },
    {
      id: 'OP-2025-005',
      name: 'FinTech Innovation Series',
      description: 'Early-stage financial technology startups focusing on embedded finance',
      fitScore: 96,
      strategicFit: 'excellent',
      sizeAlignment: 'Medium',
      geoAlignment: 'Perfect',
      status: 'Due Diligence',
      assetClass: 'Venture Capital',
      value: '$45M',
      analyst: 'Emma Rodriguez',
      dateAdded: '2025-01-16',
      source: 'AI Sourced',
      priority: 'High'
    },
    {
      id: 'OP-2025-006',
      name: 'Healthcare REIT Portfolio',
      description: 'Medical facilities and senior care properties across Europe',
      fitScore: 87,
      strategicFit: 'good',
      sizeAlignment: 'High',
      geoAlignment: 'Good',
      status: 'Approved',
      assetClass: 'Real Estate',
      value: '$320M',
      analyst: 'David Kim',
      dateAdded: '2025-01-15',
      source: 'Manual Entry',
      priority: 'Medium'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Pre-Screening': return 'bg-yellow-100 text-yellow-800';
      case 'Sniff Test': return 'bg-orange-100 text-orange-800';
      case 'Due Diligence': return 'bg-purple-100 text-purple-800';
      case 'IC Review': return 'bg-blue-100 text-blue-800';
      case 'Approved': return 'bg-green-100 text-green-800';
      case 'Rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getFitScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 80) return 'text-yellow-600';
    if (score >= 70) return 'text-orange-600';
    return 'text-red-600';
  };

  const getStrategicFitColor = (fit: string | undefined | null): string => {
    if (!fit || typeof fit !== 'string') {
      return 'bg-gray-400';
    }
    switch (fit.toLowerCase()) {
      case 'excellent': return 'bg-green-500';
      case 'good': return 'bg-yellow-500';
      case 'poor': return 'bg-red-500';
      default: return 'bg-gray-400';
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

  const startEditing = (opportunity: any) => {
    setEditingOpportunity(opportunity.id);
    setEditData(opportunity);
  };

  const saveEdit = () => {
    // Here you would typically update the opportunity in your state/database
    console.log('Saving opportunity:', editData);
    setEditingOpportunity(null);
    setEditData({});
  };

  const cancelEdit = () => {
    setEditingOpportunity(null);
    setEditData({});
  };

  const updateEditData = (field: string, value: any) => {
    setEditData(prev => ({ ...prev, [field]: value }));
  };

  const handleCreateOpportunity = async (data: OpportunityFormData) => {
    console.log('Creating opportunity:', data);
    setShowCreateDialog(false);
    // Here you would typically call an API to create the opportunity
  };

  const handleEditOpportunity = async (data: OpportunityFormData) => {
    console.log('Updating opportunity:', data);
    setShowEditDialog(false);
    setEditingOpportunity(null);
    // Here you would typically call an API to update the opportunity
  };

  const handleNextAction = (opportunity: any) => {
    console.log('Navigating to opportunity with To-Do focus:', {
      opportunityId: opportunity.id,
      navigationState: {
        activeTab: 'Activity',
        activeSubsection: 'to-do',
        scrollToTodo: true,
        autoSelectTodo: true,
        openTodoTab: true
      }
    });
    
    // Navigate to the opportunity page Activity tab and show the To-Do subsection
    navigate(`/opportunities/${opportunity.id}`, { 
      state: { 
        activeTab: 'Activity',
        activeSubsection: 'to-do',
        scrollToTodo: true,
        autoSelectTodo: true,
        openTodoTab: true,
        forceTabSelection: true
      } 
    });
  };

  // Filter and sort opportunities
  const filteredOpportunities = opportunities
    .filter(opp => {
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
    })
    .sort((a, b) => {
      // Sort: Active opportunities by priority (High > Medium > Low), then Approved/Rejected at end
      const isAFinal = a.status === 'Approved' || a.status === 'Rejected';
      const isBFinal = b.status === 'Approved' || b.status === 'Rejected';
      
      if (isAFinal && !isBFinal) return 1; // A is final, B is active -> B comes first
      if (!isAFinal && isBFinal) return -1; // A is active, B is final -> A comes first
      if (isAFinal && isBFinal) return 0; // Both final -> keep original order
      
      // Both are active, sort by priority
      const priorityOrder = { 'High': 0, 'Medium': 1, 'Low': 2 };
      return priorityOrder[a.priority] - priorityOrder[b.priority];
    });

  return (
    <div className="space-y-6">
      {/* Opportunities Grid */}
      <div className="grid gap-6">
        {filteredOpportunities.map((opportunity, index) => (
          <Card key={`${opportunity.id}-${index}`} className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    {editingOpportunity === opportunity.id ? (
                      <Input
                        value={editData.name || ''}
                        onChange={(e) => updateEditData('name', e.target.value)}
                        className="text-xl font-semibold flex-1"
                      />
                    ) : (
                      <Link 
                        to={`/opportunities/${opportunity.id}`}
                        className="text-xl font-semibold text-slate-900 hover:text-blue-600"
                      >
                        {opportunity.name}
                      </Link>
                    )}
                    
                    {editingOpportunity === opportunity.id ? (
                      <Select value={editData.status || ''} onValueChange={(value) => updateEditData('status', value)}>
                        <SelectTrigger className="w-40">
                          <SelectValue />
                        </SelectTrigger>
                         <SelectContent>
                           <SelectItem value="Pre-Screening">Pre-Screening</SelectItem>
                           <SelectItem value="Sniff Test">Sniff Test</SelectItem>
                           <SelectItem value="Due Diligence">Due Diligence</SelectItem>
                           <SelectItem value="IC Review">IC Review</SelectItem>
                           <SelectItem value="Approved">Approved</SelectItem>
                           <SelectItem value="Rejected">Rejected</SelectItem>
                         </SelectContent>
                      </Select>
                    ) : (
                      <Badge className={getStatusColor(opportunity.status)}>
                        {opportunity.status}
                      </Badge>
                    )}
                    
                    <Badge variant="outline">
                      {opportunity.source}
                    </Badge>

                  </div>
                  
                  {editingOpportunity === opportunity.id ? (
                    <Textarea
                      value={editData.description || ''}
                      onChange={(e) => updateEditData('description', e.target.value)}
                      className="mb-4"
                      rows={2}
                    />
                  ) : (
                    <p className="text-slate-600 mb-4">{opportunity.description}</p>
                  )}
                  
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-sm">
                    <div className="flex items-center">
                      <BarChart3 className="h-4 w-4 mr-2 text-slate-400" />
                      <div>
                        <div className="text-slate-500">Strategic Fit</div>
                        <div className="space-y-1">
                          <div className="flex items-center space-x-2">
                            <div className={`h-2 w-12 rounded-full ${getStrategicFitColor(opportunity.strategicFit || 'poor')}`}></div>
                            <span className="text-xs font-medium capitalize">{opportunity.strategicFit || 'N/A'}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center">
                      <DollarSign className="h-4 w-4 mr-2 text-slate-400" />
                      <div>
                        <div className="text-slate-500">Value</div>
                        {editingOpportunity === opportunity.id ? (
                          <Input
                            value={editData.value || ''}
                            onChange={(e) => updateEditData('value', e.target.value)}
                            className="h-6 text-sm font-medium"
                          />
                        ) : (
                          <div className="font-medium">{opportunity.value}</div>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex items-center">
                      <TrendingUp className="h-4 w-4 mr-2 text-slate-400" />
                      <div>
                        <div className="text-slate-500">Asset Class</div>
                        {editingOpportunity === opportunity.id ? (
                          <Select value={editData.assetClass || ''} onValueChange={(value) => updateEditData('assetClass', value)}>
                            <SelectTrigger className="h-6 text-sm">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Private Equity">Private Equity</SelectItem>
                              <SelectItem value="Real Estate">Real Estate</SelectItem>
                              <SelectItem value="Infrastructure">Infrastructure</SelectItem>
                              <SelectItem value="Venture Capital">Venture Capital</SelectItem>
                            </SelectContent>
                          </Select>
                        ) : (
                          <div className="font-medium">{opportunity.assetClass}</div>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex items-center">
                      <User className="h-4 w-4 mr-2 text-slate-400" />
                      <div>
                        <div className="text-slate-500">Analyst</div>
                        {editingOpportunity === opportunity.id ? (
                          <Input
                            value={editData.analyst || ''}
                            onChange={(e) => updateEditData('analyst', e.target.value)}
                            className="h-6 text-sm font-medium"
                          />
                        ) : (
                          <div className="font-medium">{opportunity.analyst}</div>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-2 text-slate-400" />
                      <div>
                        <div className="text-slate-500">Date Added</div>
                        <div className="font-medium">{opportunity.dateAdded}</div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-col space-y-2 ml-4">
                  {editingOpportunity === opportunity.id ? (
                    <>
                      <Button size="sm" onClick={saveEdit} className="bg-green-600 hover:bg-green-700">
                        <Save className="h-4 w-4 mr-2" />
                        Save
                      </Button>
                      <Button size="sm" variant="outline" onClick={cancelEdit}>
                        <X className="h-4 w-4 mr-2" />
                        Cancel
                      </Button>
                    </>
                  ) : (
                    <>
                      <Button size="sm" variant="outline" asChild>
                        <Link to={`/opportunities/${opportunity.id}`}>
                          View Details
                        </Link>
                      </Button>
                       
                       {/* To-Do Action Button */}
                       {(() => {
                         // Don't show to-do button for approved opportunities
                         if (opportunity.status === 'Approved') return null;
                         
                         // Show to-do for pre-screening and other active statuses with pending items
                         const isPrescreening = opportunity.status === 'Pre-Screening';
                         const hasOtherPendingItems = opportunity.status !== 'Pre-Screening' && 
                           opportunities.findIndex(opp => opp.id === opportunity.id) >= 2; // Current logic for other statuses
                         
                         // Show button if it's pre-screening OR has other pending items
                         const shouldShowButton = isPrescreening || hasOtherPendingItems;
                         
                         if (!shouldShowButton) return null;
                         
                         const actionCount = isPrescreening ? 2 : Math.floor(Math.random() * 3) + 1;
                         
                         return (
                           <div className="relative">
                             <Button 
                               size="sm" 
                               onClick={() => handleNextAction(opportunity)}
                               className="w-full bg-black hover:bg-gray-800 text-white relative"
                             >
                               <Clock className="h-3 w-3 mr-1" />
                               To-Do
                               {/* Red notification badge */}
                               <div className="absolute -top-1 -right-1 h-5 w-5 bg-red-500 rounded-full flex items-center justify-center text-xs font-bold text-white">
                                 {actionCount}
                               </div>
                             </Button>
                           </div>
                         );
                       })()}
                    </>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};
