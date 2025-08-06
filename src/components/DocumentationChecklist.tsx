import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { cn } from '@/lib/utils';
import { 
  CheckCircle, 
  Circle, 
  Clock, 
  AlertTriangle,
  FileText,
  Download,
  Upload,
  Eye,
  Plus
} from 'lucide-react';

interface ChecklistItem {
  id: string;
  title: string;
  description: string;
  category: 'legal' | 'financial' | 'commercial' | 'technical' | 'regulatory';
  priority: 'high' | 'medium' | 'low';
  completed: boolean;
  completedBy?: string;
  completedDate?: Date;
  requiredDocuments: string[];
  attachedDocuments: string[];
  notes?: string;
}

interface DocumentationChecklistProps {
  opportunityId: string;
  mode?: 'edit' | 'view';
}

const DEFAULT_CHECKLIST_ITEMS: ChecklistItem[] = [
  {
    id: 'due_diligence_report',
    title: 'Due Diligence Report',
    description: 'Comprehensive due diligence report covering all aspects of the investment',
    category: 'financial',
    priority: 'high',
    completed: false,
    requiredDocuments: ['DD Report', 'Financial Analysis', 'Risk Assessment'],
    attachedDocuments: []
  },
  {
    id: 'legal_review',
    title: 'Legal Review',
    description: 'Legal documentation review and compliance check',
    category: 'legal',
    priority: 'high',
    completed: false,
    requiredDocuments: ['Operating Agreement', 'Capital Register', 'Legal Opinion'],
    attachedDocuments: []
  },
  {
    id: 'financial_statements',
    title: 'Financial Statements',
    description: 'Audited financial statements and projections',
    category: 'financial',
    priority: 'high',
    completed: false,
    requiredDocuments: ['Audited Financials', 'Management Projections', 'Cash Flow Models'],
    attachedDocuments: []
  },
  {
    id: 'risk_assessment',
    title: 'Risk Assessment Reports',
    description: 'Comprehensive risk analysis and mitigation strategies',
    category: 'financial',
    priority: 'medium',
    completed: false,
    requiredDocuments: ['Risk Report', 'Stress Testing', 'Scenario Analysis'],
    attachedDocuments: []
  },
  {
    id: 'tax_documents',
    title: 'Tax Documents',
    description: 'Tax structure analysis and documentation',
    category: 'legal',
    priority: 'medium',
    completed: false,
    requiredDocuments: ['Tax Structure', 'Tax Opinion', 'Jurisdiction Analysis'],
    attachedDocuments: []
  },
  {
    id: 'performance_reports',
    title: 'Performance Reports',
    description: 'Historical performance and track record documentation',
    category: 'financial',
    priority: 'medium',
    completed: false,
    requiredDocuments: ['Performance Track Record', 'Benchmark Analysis', 'Attribution Reports'],
    attachedDocuments: []
  },
  {
    id: 'exit_strategy_plan',
    title: 'Exit Strategy Plan',
    description: 'Detailed exit strategy and timeline',
    category: 'commercial',
    priority: 'medium',
    completed: false,
    requiredDocuments: ['Exit Strategy Document', 'Market Analysis', 'Valuation Models'],
    attachedDocuments: []
  },
  {
    id: 'sniff_test_report',
    title: 'Sniff Test Report',
    description: 'Initial screening and preliminary assessment',
    category: 'commercial',
    priority: 'high',
    completed: false,
    requiredDocuments: ['Sniff Test Report', 'Initial Screening', 'Fit Assessment'],
    attachedDocuments: []
  },
  {
    id: 'investment_memo',
    title: 'Investment Memo',
    description: 'Comprehensive investment memorandum',
    category: 'commercial',
    priority: 'high',
    completed: false,
    requiredDocuments: ['Investment Memo', 'Executive Summary', 'Investment Rationale'],
    attachedDocuments: []
  },
  {
    id: 'pitch_deck',
    title: 'Pitch Deck',
    description: 'Management presentation and pitch materials',
    category: 'commercial',
    priority: 'medium',
    completed: false,
    requiredDocuments: ['Management Presentation', 'Pitch Deck', 'Q&A Summary'],
    attachedDocuments: []
  }
];

export const DocumentationChecklist = ({ opportunityId, mode = 'edit' }: DocumentationChecklistProps) => {
  const [checklistItems, setChecklistItems] = useState<ChecklistItem[]>(DEFAULT_CHECKLIST_ITEMS);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [showDetails, setShowDetails] = useState<string | null>(null);

  const isReadonly = mode === 'view';

  const toggleItemCompletion = (itemId: string) => {
    if (isReadonly) return;
    
    setChecklistItems(items => 
      items.map(item => 
        item.id === itemId 
          ? { 
              ...item, 
              completed: !item.completed,
              completedBy: !item.completed ? 'Current User' : undefined,
              completedDate: !item.completed ? new Date() : undefined
            }
          : item
      )
    );
  };

  const getCompletionStats = () => {
    const total = checklistItems.length;
    const completed = checklistItems.filter(item => item.completed).length;
    const highPriorityTotal = checklistItems.filter(item => item.priority === 'high').length;
    const highPriorityCompleted = checklistItems.filter(item => item.priority === 'high' && item.completed).length;
    
    return {
      total,
      completed,
      percentage: total > 0 ? Math.round((completed / total) * 100) : 0,
      highPriorityTotal,
      highPriorityCompleted,
      highPriorityPercentage: highPriorityTotal > 0 ? Math.round((highPriorityCompleted / highPriorityTotal) * 100) : 0
    };
  };

  const getCategoryItems = (category: string) => {
    return checklistItems.filter(item => category === 'all' || item.category === category);
  };

  const getCategoryColor = (category: string) => {
    const colors = {
      legal: 'bg-blue-50 text-blue-700 border-blue-200',
      financial: 'bg-green-50 text-green-700 border-green-200',
      commercial: 'bg-purple-50 text-purple-700 border-purple-200',
      technical: 'bg-orange-50 text-orange-700 border-orange-200',
      regulatory: 'bg-red-50 text-red-700 border-red-200'
    };
    return colors[category as keyof typeof colors] || 'bg-gray-50 text-gray-700 border-gray-200';
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'high':
        return <AlertTriangle className="h-4 w-4 text-red-500" />;
      case 'medium':
        return <Clock className="h-4 w-4 text-yellow-500" />;
      case 'low':
        return <Circle className="h-4 w-4 text-gray-400" />;
      default:
        return null;
    }
  };

  const stats = getCompletionStats();
  const categories = ['all', 'legal', 'financial', 'commercial', 'technical', 'regulatory'];

  return (
    <div className="space-y-6">
      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Overall Progress</p>
                <p className="text-2xl font-bold">{stats.completed}/{stats.total}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-muted-foreground">{stats.percentage}%</p>
                <Progress value={stats.percentage} className="w-20" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">High Priority</p>
                <p className="text-2xl font-bold">{stats.highPriorityCompleted}/{stats.highPriorityTotal}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-muted-foreground">{stats.highPriorityPercentage}%</p>
                <Progress value={stats.highPriorityPercentage} className="w-20" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Documentation Status</p>
                <p className="text-lg font-bold">
                  {stats.highPriorityPercentage === 100 ? 'Complete' : 
                   stats.highPriorityPercentage >= 75 ? 'Mostly Complete' :
                   stats.highPriorityPercentage >= 50 ? 'In Progress' : 'Incomplete'}
                </p>
              </div>
              <div className="text-right">
                <Badge 
                  variant="outline"
                  className={cn(
                    stats.highPriorityPercentage === 100 ? 'bg-green-50 text-green-700 border-green-200' :
                    stats.highPriorityPercentage >= 75 ? 'bg-blue-50 text-blue-700 border-blue-200' :
                    stats.highPriorityPercentage >= 50 ? 'bg-yellow-50 text-yellow-700 border-yellow-200' :
                    'bg-red-50 text-red-700 border-red-200'
                  )}
                >
                  {stats.highPriorityPercentage === 100 ? 'Ready' : 
                   stats.highPriorityPercentage >= 50 ? 'In Progress' : 'Needs Work'}
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Category Filter */}
      <div className="flex gap-2 flex-wrap">
        {categories.map(category => {
          const categoryItems = getCategoryItems(category);
          const completed = categoryItems.filter(item => item.completed).length;
          
          return (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category)}
              className="h-auto py-2"
            >
              <div className="text-center">
                <div className="font-medium capitalize">
                  {category === 'all' ? 'All Items' : category}
                </div>
                <div className="text-xs opacity-75">
                  {completed}/{categoryItems.length}
                </div>
              </div>
            </Button>
          );
        })}
      </div>

      {/* Checklist Items */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Documentation Checklist
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {getCategoryItems(selectedCategory).map(item => (
              <div key={item.id} className="border rounded-lg p-4 space-y-3">
                <div className="flex items-start gap-3">
                  <Checkbox
                    checked={item.completed}
                    onCheckedChange={() => toggleItemCompletion(item.id)}
                    disabled={isReadonly}
                    className="mt-1"
                  />
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center gap-2">
                      <h4 className={cn(
                        "font-medium",
                        item.completed && "line-through text-muted-foreground"
                      )}>
                        {item.title}
                      </h4>
                      {getPriorityIcon(item.priority)}
                      <Badge variant="outline" className={getCategoryColor(item.category)}>
                        {item.category}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                    
                    {/* Required Documents */}
                    <div className="space-y-2">
                      <Label className="text-xs font-medium">Required Documents:</Label>
                      <div className="flex flex-wrap gap-1">
                        {item.requiredDocuments.map(doc => (
                          <Badge key={doc} variant="secondary" className="text-xs">
                            {doc}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    
                    {/* Attached Documents */}
                    {item.attachedDocuments.length > 0 && (
                      <div className="space-y-2">
                        <Label className="text-xs font-medium">Attached Documents:</Label>
                        <div className="flex flex-wrap gap-1">
                          {item.attachedDocuments.map(doc => (
                            <Badge key={doc} variant="outline" className="text-xs">
                              <FileText className="h-3 w-3 mr-1" />
                              {doc}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    {/* Completion Info */}
                    {item.completed && item.completedBy && (
                      <div className="text-xs text-muted-foreground">
                        Completed by {item.completedBy} on {item.completedDate?.toLocaleDateString()}
                      </div>
                    )}
                  </div>
                  
                  <div className="flex gap-1">
                    {!isReadonly && (
                      <Button variant="ghost" size="sm">
                        <Upload className="h-4 w-4" />
                      </Button>
                    )}
                    <Button variant="ghost" size="sm" onClick={() => setShowDetails(item.id)}>
                      <Eye className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};