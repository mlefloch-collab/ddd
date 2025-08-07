import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from 'sonner';
import { useTeamRequestManagement } from '@/hooks/useTeamRequestManagement';
import { 
  CheckCircle, 
  XCircle, 
  MessageSquare, 
  RefreshCw,
  DollarSign,
  TrendingUp,
  Clock,
  MapPin,
  AlertTriangle,
  Lightbulb,
  Edit3,
  Save,
  X,
  Sparkles,
  Plus,
  User,
  Calendar,
  Trash2
} from 'lucide-react';

interface InvestmentTargetReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  target: any;
  onStatusChange?: (targetId: string, newStatus: string) => void;
  onTargetUpdate?: (updatedTarget: any) => void;
}

interface Comment {
  id: string;
  text: string;
  author: string;
  timestamp: string;
  type: 'review' | 'rejection' | 'adjustment';
}

const ASSET_CLASSES = [
  'Private Equity',
  'Real Estate',
  'Hedge Funds',
  'Infrastructure',
  'Private Credit',
  'Venture Capital',
  'Natural Resources',
  'Commodities',
  'REITs',
  'Fixed Income',
  'Equities',
  'Multi-Asset'
];

export const InvestmentTargetReviewModal: React.FC<InvestmentTargetReviewModalProps> = ({
  isOpen,
  onClose,
  target,
  onStatusChange,
  onTargetUpdate
}) => {
  // Early return BEFORE any hooks
  if (!target) return null;

  const { createTargetRejectionRequest, createTargetAdjustmentRequest } = useTeamRequestManagement();
  const [comments, setComments] = useState('');
  const [newComment, setNewComment] = useState('');
  const [commentHistory, setCommentHistory] = useState<Comment[]>([
    {
      id: '1',
      text: 'Initial review completed. Strategy looks solid but needs minor adjustments.',
      author: 'Sarah Wilson',
      timestamp: '2025-01-20T10:30:00Z',
      type: 'review'
    },
    {
      id: '2', 
      text: 'Please consider adding more ESG criteria to align with our sustainability goals.',
      author: 'Michael Chen',
      timestamp: '2025-01-22T14:15:00Z',
      type: 'adjustment'
    }
  ]);
  const [refinePrompt, setRefinePrompt] = useState('');
  const [showRefineSection, setShowRefineSection] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [editedTarget, setEditedTarget] = useState(null);
  const [previewRefinement, setPreviewRefinement] = useState(null);
  const [showPreview, setShowPreview] = useState(false);

  // Initialize edited target when target changes or edit mode is toggled
  React.useEffect(() => {
    if (target && !editedTarget) {
      setEditedTarget({ ...target });
    }
  }, [target, editedTarget]);

  const handleApprove = () => {
    if (onStatusChange && target.id) {
      onStatusChange(target.id, 'Active');
    }
    toast.success(`"${target.name || target.details?.targetName}" has been approved and is now Active.`);
    onClose();
  };

  const handleReject = () => {
    if (!comments.trim()) {
      toast.error('Please provide comments for rejection.');
      return;
    }
    
    // Create team request for rejection
    createTargetRejectionRequest(target, comments, 'current.user@company.com');
    
    // Add comment to history
    const newCommentObj: Comment = {
      id: Date.now().toString(),
      text: comments,
      author: 'Current User',
      timestamp: new Date().toISOString(),
      type: 'rejection'
    };
    setCommentHistory(prev => [...prev, newCommentObj]);
    
    if (onStatusChange && target.id) {
      onStatusChange(target.id, 'Rejected');
    }
    toast.error(`"${target.name || target.details?.targetName}" has been rejected and a request has been created.`);
    setComments('');
    onClose();
  };

  const handleAskForAdjustment = () => {
    if (!comments.trim()) {
      toast.error('Please provide comments for adjustment request.');
      return;
    }
    
    // Create team request for adjustment
    createTargetAdjustmentRequest(target, comments, 'current.user@company.com');
    
    // Add comment to history
    const newCommentObj: Comment = {
      id: Date.now().toString(),
      text: comments,
      author: 'Current User',
      timestamp: new Date().toISOString(),
      type: 'adjustment'
    };
    setCommentHistory(prev => [...prev, newCommentObj]);
    
    if (onStatusChange && target.id) {
      onStatusChange(target.id, 'Draft');
    }
    toast.info(`"${target.name || target.details?.targetName}" has been returned for adjustments and a request has been created.`);
    setComments('');
    onClose();
  };

  const addComment = () => {
    if (!newComment.trim()) return;
    
    const comment: Comment = {
      id: Date.now().toString(),
      text: newComment,
      author: 'Current User',
      timestamp: new Date().toISOString(),
      type: 'review'
    };
    setCommentHistory(prev => [...prev, comment]);
    setNewComment('');
    toast.success('Comment added successfully.');
  };

  const formatTimestamp = (timestamp: string) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getCommentTypeColor = (type: string) => {
    switch (type) {
      case 'rejection': return 'text-red-600 bg-red-50';
      case 'adjustment': return 'text-orange-600 bg-orange-50';
      default: return 'text-blue-600 bg-blue-50';
    }
  };

  const generateRefinementPreview = () => {
    if (!refinePrompt.trim()) {
      toast.error('Please provide refinement instructions.');
      return;
    }
    
    // Simulate AI refinement by updating the strategy based on the prompt
    const refinedTarget = { ...editedTarget };
    
    // Apply some mock refinements based on common prompts
    if (refinePrompt.toLowerCase().includes('esg') || refinePrompt.toLowerCase().includes('sustainability')) {
      // Add ESG criteria
      if (refinedTarget.details?.criteria) {
        refinedTarget.details.criteria = [
          ...refinedTarget.details.criteria,
          'ESG score of A- or higher required',
          'Carbon footprint reduction targets in place',
          'Board diversity minimum 30% representation'
        ];
      }
      
      // Add sustainable sectors
      if (refinedTarget.details?.sectors) {
        refinedTarget.details.sectors = [
          ...refinedTarget.details.sectors.filter(s => !['Clean Energy', 'Sustainable Infrastructure'].includes(s)),
          'Clean Energy',
          'Sustainable Infrastructure',
          'Green Technology'
        ];
      }
      
      // Update description to include ESG focus
      refinedTarget.description = refinedTarget.description + ' with enhanced focus on ESG compliance and sustainability metrics';
      
      // Adjust expected returns slightly lower for ESG focus
      if (refinedTarget.expectedReturn) {
        const returnRange = refinedTarget.expectedReturn.match(/(\d+)-(\d+)%/);
        if (returnRange) {
          const lower = Math.max(parseInt(returnRange[1]) - 1, 8);
          const upper = Math.max(parseInt(returnRange[2]) - 1, 10);
          refinedTarget.expectedReturn = `${lower}-${upper}%`;
        }
      }
    }
    
    if (refinePrompt.toLowerCase().includes('emerging markets')) {
      if (refinedTarget.details?.geography) {
        refinedTarget.details.geography = [...(refinedTarget.details.geography || []), 'India', 'Brazil', 'Southeast Asia'];
      }
    }
    
    if (refinePrompt.toLowerCase().includes('defensive') || refinePrompt.toLowerCase().includes('risk')) {
      if (refinedTarget.details?.assetClasses) {
        refinedTarget.details.assetClasses = refinedTarget.details.assetClasses.map(ac => ({
          ...ac,
          targetReturn: (parseInt(ac.targetReturn) - 2) + '%-' + (parseInt(ac.targetReturn) - 1) + '%'
        }));
      }
    }
    
    setPreviewRefinement(refinedTarget);
    setShowPreview(true);
    toast.success('Refinement preview generated successfully.');
  };

  const handleApplyRefinement = () => {
    if (previewRefinement) {
      setEditedTarget(previewRefinement);
      setShowPreview(false);
      setPreviewRefinement(null);
      setRefinePrompt('');
      setShowRefineSection(false);
      toast.success('Strategy has been refined based on your instructions.');
    }
  };

  const handleDiscardRefinement = () => {
    setPreviewRefinement(null);
    setShowPreview(false);
  };

  const handleSaveEdits = () => {
    if (onTargetUpdate && editedTarget) {
      onTargetUpdate(editedTarget);
    }
    setEditMode(false);
    toast.success('Changes saved successfully.');
  };

  const handleCancelEdits = () => {
    setEditedTarget({ ...target });
    setEditMode(false);
  };

  const updateEditedField = (path: string, value: any) => {
    const updatedTarget = { ...editedTarget };
    const keys = path.split('.');
    let current = updatedTarget;
    
    for (let i = 0; i < keys.length - 1; i++) {
      if (!current[keys[i]]) current[keys[i]] = {};
      current = current[keys[i]];
    }
    
    current[keys[keys.length - 1]] = value;
    setEditedTarget(updatedTarget);
  };

  const displayTarget = editedTarget || target;

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const promptSuggestions = [
    "Focus more on ESG criteria and sustainability factors",
    "Increase allocation to emerging markets for higher growth potential",
    "Add more defensive assets to reduce overall portfolio risk",
    "Include co-investment opportunities with strategic partners",
    "Emphasize technology disruption themes across sectors",
    "Consider currency hedging strategies for international investments"
  ];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl">
            Review Investment Target: {target.name || target.details?.targetName}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Status Badge - moved from Target Information section */}
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <Badge className={`${target.status === 'Active' ? 'bg-green-100 text-green-800' : target.status === 'Under Review' ? 'bg-blue-100 text-blue-800' : 'bg-yellow-100 text-yellow-800'}`}>
                {target.status}
              </Badge>
              <span className="text-sm text-muted-foreground">
                Created by {target.createdBy || 'target.creator@company.com'} on {target.createdDate}
              </span>
            </div>
          </div>

          {/* Target Overview */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg">Target Overview</CardTitle>
              <div className="flex gap-2">
                {editMode ? (
                  <>
                    <Button size="sm" onClick={handleSaveEdits} className="h-8">
                      <Save className="h-4 w-4 mr-1" />
                      Save
                    </Button>
                    <Button size="sm" variant="outline" onClick={handleCancelEdits} className="h-8">
                      <X className="h-4 w-4 mr-1" />
                      Cancel
                    </Button>
                  </>
                ) : (
                  <Button size="sm" variant="outline" onClick={() => setEditMode(true)} className="h-8">
                    <Edit3 className="h-4 w-4 mr-1" />
                    Edit Fields
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent>
              {/* Investment Type and Client Information */}
              <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <h4 className="font-medium text-blue-900 mb-3">Investment Target Details</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Investment Target Type(s)</p>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {(displayTarget.selectedTypes || displayTarget.details?.selectedTypes || []).map((type, index) => (
                        <Badge key={index} variant="outline" className="text-blue-700 border-blue-300 bg-blue-100">
                          {type.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                        </Badge>
                      ))}
                      {(!displayTarget.selectedTypes && !displayTarget.details?.selectedTypes) && (
                        <span className="text-sm text-muted-foreground">No types specified</span>
                      )}
                    </div>
                  </div>
                  
                  {/* Show client information if it's a client-oriented target */}
                  {((displayTarget.selectedTypes || displayTarget.details?.selectedTypes || []).includes('client-oriented') ||
                    displayTarget.clientName || displayTarget.details?.clientName) && (
                    <div>
                      <p className="text-sm text-muted-foreground">Client</p>
                      <p className="text-lg font-medium text-green-700">
                        {displayTarget.clientName || displayTarget.details?.clientName || 'Client information not available'}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="flex items-center gap-3">
                  <DollarSign className="h-8 w-8 text-green-600" />
                  <div className="w-full">
                    <p className="text-sm text-muted-foreground">Target Allocation</p>
                    {editMode ? (
                      <Input
                        type="number"
                        value={displayTarget.targetAllocation || displayTarget.details?.targetAllocation || ''}
                        onChange={(e) => updateEditedField('targetAllocation', parseInt(e.target.value))}
                        className="mt-1"
                      />
                    ) : (
                      <p className="text-lg font-bold">
                        {formatCurrency(displayTarget.targetAllocation || displayTarget.details?.targetAllocation)}
                      </p>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <TrendingUp className="h-8 w-8 text-blue-600" />
                  <div className="w-full">
                    <p className="text-sm text-muted-foreground">Expected Average Return</p>
                    <p className="text-lg font-bold">
                      {(() => {
                        const assetClasses = displayTarget.details?.assetClasses || displayTarget.assetClasses;
                        if (!assetClasses || assetClasses.length === 0) return 'N/A';
                        
                        let totalWeightedReturn = 0;
                        let totalAllocation = 0;
                        
                        assetClasses.forEach(assetClass => {
                          const allocation = parseFloat(assetClass.allocation?.toString().replace('%', '') || '0') / 100;
                          const returnRange = assetClass.targetReturn?.toString().replace('%', '').split('-');
                          const minReturn = parseFloat(returnRange[0] || '0');
                          const maxReturn = parseFloat(returnRange[1] || returnRange[0] || '0');
                          const medianReturn = (minReturn + maxReturn) / 2;
                          
                          totalWeightedReturn += allocation * medianReturn;
                          totalAllocation += allocation;
                        });
                        
                        if (totalAllocation === 0) return 'N/A';
                        const averageReturn = (totalWeightedReturn / totalAllocation).toFixed(1);
                        return `${averageReturn}%`;
                      })()}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <Clock className="h-8 w-8 text-purple-600" />
                  <div className="w-full">
                    <p className="text-sm text-muted-foreground">Time Horizon</p>
                    {editMode ? (
                      <Input
                        value={displayTarget.timeHorizon || displayTarget.details?.timeHorizon || ''}
                        onChange={(e) => updateEditedField('timeHorizon', e.target.value)}
                        className="mt-1"
                        placeholder="e.g., 5-7 years"
                      />
                    ) : (
                      <p className="text-lg font-bold">
                        {displayTarget.timeHorizon || displayTarget.details?.timeHorizon}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-4">
                <p className="text-sm text-muted-foreground mb-2">Description</p>
                {editMode ? (
                  <Textarea
                    value={displayTarget.description || ''}
                    onChange={(e) => updateEditedField('description', e.target.value)}
                    className="mt-1"
                    rows={3}
                  />
                ) : (
                  <p className="text-sm">{displayTarget.description || 'No description provided'}</p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Strategy Details */}
          {target.details?.strategy && (
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-lg">Investment Strategy</CardTitle>
                <div className="flex gap-2">
                  {editMode ? (
                    <>
                      <Button size="sm" onClick={handleSaveEdits} className="h-8">
                        <Save className="h-4 w-4 mr-1" />
                        Save
                      </Button>
                      <Button size="sm" variant="outline" onClick={handleCancelEdits} className="h-8">
                        <X className="h-4 w-4 mr-1" />
                        Cancel
                      </Button>
                    </>
                  ) : (
                    <Button size="sm" variant="outline" onClick={() => setEditMode(true)} className="h-8">
                      <Edit3 className="h-4 w-4 mr-1" />
                      Edit Fields
                    </Button>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                {editMode ? (
                  <Textarea
                    value={displayTarget.details?.strategy || ''}
                    onChange={(e) => updateEditedField('details.strategy', e.target.value)}
                    className="mb-4"
                    rows={4}
                  />
                ) : (
                  <p className="text-sm mb-4">{target.details.strategy}</p>
                )}
                
                {target.details.assetClasses && (
                  <div className="space-y-4">
                    <h4 className="font-medium">Asset Allocation & Target Returns</h4>
                    {editMode ? (
                      <div className="space-y-3">
                        {(displayTarget.details?.assetClasses || []).map((assetClass, index) => (
                          <div key={index} className="p-3 bg-muted rounded-lg">
                            <div className="space-y-2">
                              <div className="grid grid-cols-3 gap-2">
                                <Select
                                  value={assetClass.name}
                                  onValueChange={(value) => {
                                    const updatedAssetClasses = [...(displayTarget.details?.assetClasses || [])];
                                    updatedAssetClasses[index] = { ...updatedAssetClasses[index], name: value };
                                    updateEditedField('details.assetClasses', updatedAssetClasses);
                                  }}
                                >
                                  <SelectTrigger>
                                    <SelectValue placeholder="Asset class name" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    {ASSET_CLASSES.map((assetClassName) => (
                                      <SelectItem key={assetClassName} value={assetClassName}>
                                        {assetClassName}
                                      </SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                                <Input
                                  type="number"
                                  value={assetClass.allocation?.toString().replace('%', '') || ''}
                                  onChange={(e) => {
                                    const updatedAssetClasses = [...(displayTarget.details?.assetClasses || [])];
                                    updatedAssetClasses[index] = { ...updatedAssetClasses[index], allocation: e.target.value };
                                    updateEditedField('details.assetClasses', updatedAssetClasses);
                                  }}
                                  placeholder="Allocation %"
                                  min="0"
                                  max="100"
                                />
                                <div className="flex gap-1">
                                  <Input
                                    value={assetClass.targetReturn?.toString().replace('%', '') || ''}
                                    onChange={(e) => {
                                      const updatedAssetClasses = [...(displayTarget.details?.assetClasses || [])];
                                      updatedAssetClasses[index] = { ...updatedAssetClasses[index], targetReturn: e.target.value };
                                      updateEditedField('details.assetClasses', updatedAssetClasses);
                                    }}
                                    placeholder="Target return %"
                                  />
                                  <Button 
                                    size="sm" 
                                    variant="ghost" 
                                    onClick={() => {
                                      const updatedAssetClasses = (displayTarget.details?.assetClasses || []).filter((_, i) => i !== index);
                                      updateEditedField('details.assetClasses', updatedAssetClasses);
                                    }}
                                  >
                                    <Trash2 className="h-4 w-4" />
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                        <Button 
                          size="sm"
                          variant="outline" 
                          onClick={() => {
                            const newAssetClass = { name: '', allocation: '', targetReturn: '' };
                            const updatedAssetClasses = [...(displayTarget.details?.assetClasses || []), newAssetClass];
                            updateEditedField('details.assetClasses', updatedAssetClasses);
                          }}
                          className="w-full"
                        >
                          <Plus className="h-4 w-4 mr-1" />
                          Add Asset Class
                        </Button>
                        
                        {/* Allocation Summary */}
                        <div className="mt-4 p-3 bg-secondary rounded-lg">
                          <div className="flex justify-between items-center">
                            <span className="font-medium">Total Allocation:</span>
                            <span className={`font-bold ${(() => {
                              const total = (displayTarget.details?.assetClasses || []).reduce((sum, ac) => {
                                return sum + (parseFloat(ac.allocation?.toString().replace('%', '') || '0'));
                              }, 0);
                              return total === 100 ? 'text-green-600' : total === 0 ? 'text-muted-foreground' : 'text-amber-600';
                            })()}`}>
                              {(displayTarget.details?.assetClasses || []).reduce((sum, ac) => {
                                return sum + (parseFloat(ac.allocation?.toString().replace('%', '') || '0'));
                              }, 0).toFixed(1)}%
                            </span>
                          </div>
                          {(() => {
                            const total = (displayTarget.details?.assetClasses || []).reduce((sum, ac) => {
                              return sum + (parseFloat(ac.allocation?.toString().replace('%', '') || '0'));
                            }, 0);
                            return total !== 100 && total > 0 && (
                              <p className="text-sm text-amber-600 mt-1">
                                Note: Total allocation is {total.toFixed(1)}%. Asset allocation is optional.
                              </p>
                            );
                          })()}
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        {target.details.assetClasses.map((assetClass, index) => (
                          <div key={index} className="flex justify-between items-center p-3 bg-muted rounded-lg">
                            <span className="font-medium">{assetClass.name}</span>
                            <div className="text-sm text-muted-foreground">
                              {assetClass.allocation} • {assetClass.targetReturn} IRR
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {target.details.criteria && (
                  <div className="mt-4">
                    <h4 className="font-medium mb-2">Investment Criteria</h4>
                    {editMode ? (
                      <div className="space-y-2">
                        <Textarea
                          value={displayTarget.details?.criteria ? displayTarget.details.criteria.join('\n') : ''}
                          onChange={(e) => updateEditedField('details.criteria', e.target.value.split('\n').filter(c => c.trim()))}
                          placeholder="Enter investment criteria, one per line..."
                          rows={4}
                          className="text-sm"
                        />
                        <p className="text-xs text-muted-foreground">Enter each criterion on a new line</p>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        {target.details.criteria.map((criterion, index) => (
                          <div key={index} className="flex items-start gap-2 text-sm">
                            <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                            <span>{criterion}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {target.details.sectors && (
                  <div className="mt-4">
                    <h4 className="font-medium mb-2">Target Sectors</h4>
                    {editMode ? (
                      <div className="space-y-2">
                        <Textarea
                          value={displayTarget.details?.sectors ? displayTarget.details.sectors.join(', ') : ''}
                          onChange={(e) => updateEditedField('details.sectors', e.target.value.split(',').map(s => s.trim()).filter(s => s))}
                          placeholder="Enter target sectors, separated by commas..."
                          rows={2}
                          className="text-sm"
                        />
                        <p className="text-xs text-muted-foreground">Separate sectors with commas</p>
                      </div>
                    ) : (
                      <div className="flex flex-wrap gap-2">
                        {target.details.sectors.map((sector, index) => (
                          <Badge key={index} variant="outline">{sector}</Badge>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {target.details.geography && (
                  <div className="mt-4">
                    <h4 className="font-medium mb-2">Geographic Focus</h4>
                    {editMode ? (
                      <div className="space-y-2">
                        <Textarea
                          value={displayTarget.details?.geography ? displayTarget.details.geography.join(', ') : ''}
                          onChange={(e) => updateEditedField('details.geography', e.target.value.split(',').map(g => g.trim()).filter(g => g))}
                          placeholder="Enter geographic regions, separated by commas..."
                          rows={2}
                          className="text-sm"
                        />
                        <p className="text-xs text-muted-foreground">Separate regions with commas</p>
                      </div>
                    ) : (
                      <div className="flex flex-wrap gap-2">
                        {target.details.geography.map((geo, index) => (
                          <Badge key={index} variant="outline">
                            <MapPin className="h-3 w-3 mr-1" />
                            {geo}
                          </Badge>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {target.details.riskFactors && (
                  <div className="mt-4">
                    <h4 className="font-medium mb-2">Risk Factors</h4>
                    {editMode ? (
                      <div className="space-y-2">
                        <Textarea
                          value={displayTarget.details?.riskFactors ? displayTarget.details.riskFactors.join('\n') : ''}
                          onChange={(e) => updateEditedField('details.riskFactors', e.target.value.split('\n').filter(r => r.trim()))}
                          placeholder="Enter risk factors, one per line..."
                          rows={4}
                          className="text-sm"
                        />
                        <p className="text-xs text-muted-foreground">Enter each risk factor on a new line</p>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        {target.details.riskFactors.map((risk, index) => (
                          <div key={index} className="flex items-start gap-2 text-sm">
                            <AlertTriangle className="h-4 w-4 text-orange-500 mt-0.5 flex-shrink-0" />
                            <span>{risk}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {/* Refine Strategy Section */}
          {showRefineSection && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Lightbulb className="h-5 w-5" />
                  Refine Strategy
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="refinePrompt">Refinement Instructions</Label>
                  <Textarea
                    id="refinePrompt"
                    value={refinePrompt}
                    onChange={(e) => setRefinePrompt(e.target.value)}
                    placeholder="Describe the changes you'd like to make to the strategy..."
                    rows={3}
                    className="mt-1"
                  />
                </div>
                
                <div>
                  <Label className="text-sm font-medium">Suggested Prompts</Label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-2">
                    {promptSuggestions.map((suggestion, index) => (
                      <Button
                        key={index}
                        variant="ghost"
                        size="sm"
                        className="justify-start text-left h-auto p-2 text-xs"
                        onClick={() => setRefinePrompt(suggestion)}
                      >
                        {suggestion}
                      </Button>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button onClick={generateRefinementPreview} disabled={!refinePrompt.trim()}>
                    <Lightbulb className="h-4 w-4 mr-1" />
                    Generate Preview
                  </Button>
                  <Button variant="outline" onClick={() => setShowRefineSection(false)}>
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Refinement Preview Section */}
          {showPreview && previewRefinement && (
            <Card className="border-blue-200 bg-blue-50">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-blue-600" />
                  Refinement Preview
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-white p-4 rounded-lg border">
                  <h4 className="font-medium mb-3">Track Changes - Proposed Modifications:</h4>
                  
                  {/* Target Allocation Changes */}
                  {previewRefinement.targetAllocation !== target.targetAllocation && (
                    <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                      <Label className="text-sm font-medium text-gray-700">Target Allocation</Label>
                      <div className="mt-1 space-y-1">
                        <div className="flex items-center gap-2 text-sm">
                          <span className="text-red-600 line-through">{formatCurrency(target.targetAllocation)}</span>
                          <span className="text-red-600">→</span>
                          <span className="text-green-600 font-medium">{formatCurrency(previewRefinement.targetAllocation)}</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Expected Return Changes */}
                  {previewRefinement.expectedReturn !== target.expectedReturn && (
                    <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                      <Label className="text-sm font-medium text-gray-700">Expected Return</Label>
                      <div className="mt-1 space-y-1">
                        <div className="flex items-center gap-2 text-sm">
                          <span className="text-red-600 line-through">{target.expectedReturn}</span>
                          <span className="text-red-600">→</span>
                          <span className="text-green-600 font-medium">{previewRefinement.expectedReturn}</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Description Changes */}
                  {previewRefinement.description !== target.description && (
                    <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                      <Label className="text-sm font-medium text-gray-700">Description</Label>
                      <div className="mt-1 space-y-2">
                        <div className="p-2 bg-red-50 border border-red-200 rounded text-sm">
                          <span className="text-red-600 font-medium">Removed:</span>
                          <p className="text-red-700 line-through mt-1">{target.description}</p>
                        </div>
                        <div className="p-2 bg-green-50 border border-green-200 rounded text-sm">
                          <span className="text-green-600 font-medium">Added:</span>
                          <p className="text-green-700 mt-1">{previewRefinement.description}</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Asset Classes Changes */}
                  {previewRefinement.details?.assetClasses && JSON.stringify(previewRefinement.details.assetClasses) !== JSON.stringify(target.details?.assetClasses) && (
                    <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                      <Label className="text-sm font-medium text-gray-700">Asset Allocation & Target Returns</Label>
                      <div className="mt-2 space-y-2">
                        {target.details?.assetClasses?.map((original, index) => {
                          const updated = previewRefinement.details.assetClasses.find(ac => ac.name === original.name);
                          if (!updated) {
                            return (
                              <div key={index} className="p-2 bg-red-50 border border-red-200 rounded text-sm">
                                <span className="text-red-600 line-through">{original.name}: {original.allocation} • {original.targetReturn} IRR</span>
                                <span className="text-red-600 font-medium ml-2">(Removed)</span>
                              </div>
                            );
                          }
                          if (updated.allocation !== original.allocation || updated.targetReturn !== original.targetReturn) {
                            return (
                              <div key={index} className="p-2 bg-yellow-50 border border-yellow-200 rounded text-sm">
                                <div className="text-yellow-700 font-medium">{original.name}:</div>
                                <div className="ml-2 space-y-1">
                                  {updated.allocation !== original.allocation && (
                                    <div className="flex items-center gap-2">
                                      <span className="text-red-600 line-through">{original.allocation}</span>
                                      <span className="text-red-600">→</span>
                                      <span className="text-green-600">{updated.allocation}</span>
                                    </div>
                                  )}
                                  {updated.targetReturn !== original.targetReturn && (
                                    <div className="flex items-center gap-2">
                                      <span className="text-red-600 line-through">{original.targetReturn} IRR</span>
                                      <span className="text-red-600">→</span>
                                      <span className="text-green-600">{updated.targetReturn} IRR</span>
                                    </div>
                                  )}
                                </div>
                              </div>
                            );
                          }
                          return null;
                        })}
                        {previewRefinement.details.assetClasses?.filter(ac => !target.details?.assetClasses?.find(orig => orig.name === ac.name)).map((newAsset, index) => (
                          <div key={index} className="p-2 bg-green-50 border border-green-200 rounded text-sm">
                            <span className="text-green-600 font-medium">+ {newAsset.name}: {newAsset.allocation} • {newAsset.targetReturn} IRR</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {/* Investment Criteria Changes */}
                  {previewRefinement.details?.criteria && JSON.stringify(previewRefinement.details.criteria) !== JSON.stringify(target.details?.criteria) && (
                    <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                      <Label className="text-sm font-medium text-gray-700">Investment Criteria</Label>
                      <div className="mt-2 space-y-1">
                        {target.details?.criteria?.filter(c => !previewRefinement.details.criteria.includes(c)).map((criterion, index) => (
                          <div key={index} className="flex items-center gap-2 text-sm p-2 bg-red-50 border border-red-200 rounded">
                            <XCircle className="h-3 w-3 text-red-600" />
                            <span className="text-red-700 line-through">{criterion}</span>
                          </div>
                        ))}
                        {previewRefinement.details.criteria.filter(c => !target.details?.criteria?.includes(c)).map((criterion, index) => (
                          <div key={index} className="flex items-center gap-2 text-sm p-2 bg-green-50 border border-green-200 rounded">
                            <Plus className="h-3 w-3 text-green-600" />
                            <span className="text-green-700">{criterion}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {/* Sectors Changes */}
                  {previewRefinement.details?.sectors && JSON.stringify(previewRefinement.details.sectors) !== JSON.stringify(target.details?.sectors) && (
                    <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                      <Label className="text-sm font-medium text-gray-700">Target Sectors</Label>
                      <div className="mt-2 space-y-2">
                        <div className="flex flex-wrap gap-1">
                          {target.details?.sectors?.filter(s => !previewRefinement.details.sectors.includes(s)).map((sector, index) => (
                            <Badge key={index} variant="outline" className="text-red-600 border-red-300 bg-red-50 line-through">
                              {sector}
                            </Badge>
                          ))}
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {previewRefinement.details.sectors.filter(s => !target.details?.sectors?.includes(s)).map((sector, index) => (
                            <Badge key={index} variant="outline" className="text-green-600 border-green-300 bg-green-50">
                              + {sector}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {/* Geography Changes */}
                  {previewRefinement.details?.geography && JSON.stringify(previewRefinement.details.geography) !== JSON.stringify(target.details?.geography) && (
                    <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                      <Label className="text-sm font-medium text-gray-700">Geographic Focus</Label>
                      <div className="mt-2 space-y-2">
                        <div className="flex flex-wrap gap-1">
                          {target.details?.geography?.filter(g => !previewRefinement.details.geography.includes(g)).map((geo, index) => (
                            <Badge key={index} variant="outline" className="text-red-600 border-red-300 bg-red-50 line-through">
                              <MapPin className="h-3 w-3 mr-1" />
                              {geo}
                            </Badge>
                          ))}
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {previewRefinement.details.geography.filter(g => !target.details?.geography?.includes(g)).map((geo, index) => (
                            <Badge key={index} variant="outline" className="text-green-600 border-green-300 bg-green-50">
                              <MapPin className="h-3 w-3 mr-1" />
                              + {geo}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Risk Factors Changes */}
                  {previewRefinement.details?.riskFactors && JSON.stringify(previewRefinement.details.riskFactors) !== JSON.stringify(target.details?.riskFactors) && (
                    <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                      <Label className="text-sm font-medium text-gray-700">Risk Factors</Label>
                      <div className="mt-2 space-y-1">
                        {target.details?.riskFactors?.filter(r => !previewRefinement.details.riskFactors.includes(r)).map((risk, index) => (
                          <div key={index} className="flex items-center gap-2 text-sm p-2 bg-red-50 border border-red-200 rounded">
                            <XCircle className="h-3 w-3 text-red-600" />
                            <span className="text-red-700 line-through">{risk}</span>
                          </div>
                        ))}
                        {previewRefinement.details.riskFactors.filter(r => !target.details?.riskFactors?.includes(r)).map((risk, index) => (
                          <div key={index} className="flex items-center gap-2 text-sm p-2 bg-green-50 border border-green-200 rounded">
                            <Plus className="h-3 w-3 text-green-600" />
                            <span className="text-green-700">{risk}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Summary of Changes */}
                  <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <h5 className="text-sm font-medium text-blue-700 mb-2">Summary of Changes:</h5>
                    <div className="text-xs text-blue-600 space-y-1">
                      <div>• Changes will be applied to {Object.keys(previewRefinement).length} sections</div>
                      <div>• Review all modifications above before applying</div>
                      <div>• You can discard these changes and try different refinement instructions</div>
                    </div>
                  </div>
                </div>
                
                <div className="flex gap-2">
                  <Button onClick={handleApplyRefinement} className="bg-blue-600 hover:bg-blue-700">
                    Apply Changes
                  </Button>
                  <Button variant="outline" onClick={handleDiscardRefinement}>
                    Discard
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Comments Section with Tab Toggle */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <MessageSquare className="h-5 w-5" />
                Comments
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="review-action" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="review-action">Review Action Comments</TabsTrigger>
                  <TabsTrigger value="history">History</TabsTrigger>
                </TabsList>
                
                <TabsContent value="review-action" className="mt-4">
                  <div className="space-y-2">
                    <Label htmlFor="comments">Comments (required for rejection/adjustment)</Label>
                    <Textarea
                      id="comments"
                      value={comments}
                      onChange={(e) => setComments(e.target.value)}
                      placeholder="Provide your feedback, concerns, or required changes..."
                      rows={4}
                    />
                  </div>
                </TabsContent>
                
                <TabsContent value="history" className="mt-4">
                  <div className="space-y-4">
                    {/* Investment Target Activity Log */}
                    <div className="space-y-3">
                      <h4 className="font-medium text-sm">Investment Target Activity Log</h4>
                      <div className="space-y-2">
                        <div className="border rounded-lg p-3 bg-green-50">
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex items-center gap-2">
                              <User className="h-4 w-4 text-muted-foreground" />
                              <span className="font-medium text-sm">{target.createdBy || 'System'}</span>
                              <Badge className="text-xs bg-green-100 text-green-800">Created</Badge>
                            </div>
                            <span className="text-xs text-muted-foreground">{formatTimestamp(target.createdDate || new Date().toISOString())}</span>
                          </div>
                          <p className="text-sm">Investment target "{target.name || target.details?.targetName}" was created</p>
                        </div>
                        
                        <div className="border rounded-lg p-3 bg-blue-50">
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex items-center gap-2">
                              <User className="h-4 w-4 text-muted-foreground" />
                              <span className="font-medium text-sm">System</span>
                              <Badge className="text-xs bg-blue-100 text-blue-800">Status Change</Badge>
                            </div>
                            <span className="text-xs text-muted-foreground">{formatTimestamp(new Date().toISOString())}</span>
                          </div>
                          <p className="text-sm">Status changed to "{target.status}"</p>
                        </div>
                      </div>
                    </div>

                    {/* Review Comments History */}
                    <div className="space-y-3">
                      <h4 className="font-medium text-sm">Review Comments</h4>
                      <div className="space-y-2">
                        {commentHistory.map((comment) => (
                          <div key={comment.id} className="border rounded-lg p-3">
                            <div className="flex items-start justify-between mb-2">
                              <div className="flex items-center gap-2">
                                <User className="h-4 w-4 text-muted-foreground" />
                                <span className="font-medium text-sm">{comment.author}</span>
                                <Badge className={`text-xs ${getCommentTypeColor(comment.type)}`}>
                                  {comment.type === 'rejection' ? 'Rejected' : comment.type === 'adjustment' ? 'Adjustment' : 'Review'}
                                </Badge>
                              </div>
                              <span className="text-xs text-muted-foreground">{formatTimestamp(comment.timestamp)}</span>
                            </div>
                            <p className="text-sm">{comment.text}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    {/* Add New Comment */}
                    <div className="border-2 border-dashed border-muted rounded-lg p-4">
                      <div className="space-y-3">
                        <Label htmlFor="newComment">Add New Comment</Label>
                        <Textarea
                          id="newComment"
                          value={newComment}
                          onChange={(e) => setNewComment(e.target.value)}
                          placeholder="Add your review comment..."
                          rows={3}
                        />
                        <Button size="sm" onClick={addComment} disabled={!newComment.trim()}>
                          <MessageSquare className="h-4 w-4 mr-1" />
                          Add Comment
                        </Button>
                      </div>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          <Separator />

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3 justify-end">
            {target.status === 'Draft' ? (
              <>
                <Button
                  variant="outline"
                  onClick={() => setShowRefineSection(!showRefineSection)}
                  className="flex items-center gap-2"
                >
                  <Lightbulb className="h-4 w-4" />
                  Refine Strategy
                </Button>
                
                {editMode ? (
                  <>
                    <Button size="sm" onClick={handleSaveEdits} className="h-8">
                      <Save className="h-4 w-4 mr-1" />
                      Save Changes
                    </Button>
                    <Button size="sm" variant="outline" onClick={handleCancelEdits} className="h-8">
                      <X className="h-4 w-4 mr-1" />
                      Cancel
                    </Button>
                  </>
                ) : (
                  <Button
                    variant="outline"
                    onClick={() => setEditMode(true)}
                    className="flex items-center gap-2"
                  >
                    <Edit3 className="h-4 w-4" />
                    Edit Target
                  </Button>
                )}
              </>
            ) : (
              <>
                <Button
                  variant="outline"
                  onClick={() => setShowRefineSection(!showRefineSection)}
                  className="flex items-center gap-2"
                >
                  <Lightbulb className="h-4 w-4" />
                  Refine Strategy
                </Button>
                
                <Button
                  variant="outline"
                  onClick={handleAskForAdjustment}
                  className="flex items-center gap-2"
                >
                  <RefreshCw className="h-4 w-4" />
                  Ask Owner for Adjustment
                </Button>
                
                <Button
                  variant="destructive"
                  onClick={handleReject}
                  className="flex items-center gap-2"
                >
                  <XCircle className="h-4 w-4" />
                  Reject
                </Button>
                
                <Button
                  onClick={handleApprove}
                  className="flex items-center gap-2"
                >
                  <CheckCircle className="h-4 w-4" />
                  Approve
                </Button>
              </>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};