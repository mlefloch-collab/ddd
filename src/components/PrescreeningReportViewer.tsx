import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Switch } from '@/components/ui/switch';
import { TableEditor } from '@/components/ui/table-editor';
import { ListEditor } from '@/components/ui/list-editor';
import { ChartEditor, ChartData } from '@/components/ui/chart-editor';
import { InvestmentTargetSelector } from '@/components/ui/investment-target-selector';
import { useToast } from '@/components/ui/use-toast';
import { EnhancedReportPreview } from '@/components/EnhancedReportPreview';
import { RichTextEditor } from '@/components/ui/rich-text-editor';
import { SectionCommentSystem, Comment } from '@/components/SectionCommentSystem';
import { AICopilot } from '@/components/AICopilot';
import { 
  FileText, 
  Edit3, 
  Wand2, 
  Save, 
  ArrowLeft,
  Settings,
  Plus,
  Sparkles,
  Upload,
  X,
  Lightbulb,
  ChevronRight,
  ChevronLeft,
  MessageSquare,
  HelpCircle,
  User,
  Clock,
  CheckCircle,
  Circle,
  Zap
} from 'lucide-react';
import { PRESCREENING_FIELDS, PRESCREENING_SECTIONS, PrescreeningFieldConfig } from '@/config/prescreeningFields';
import { OpportunityFormData } from '@/types/opportunity';

interface PrescreeningReportViewerProps {
  initialData?: Partial<OpportunityFormData>;
  onSave: (data: any) => Promise<void>;
  onCancel: () => void;
  onCreateOpportunity?: (data: any) => void;
}

interface Question {
  id: string;
  text: string;
  category: string;
  priority: 'high' | 'medium' | 'low';
  answered: boolean;
}

export const PrescreeningReportViewer: React.FC<PrescreeningReportViewerProps> = ({
  initialData = {},
  onSave,
  onCancel,
  onCreateOpportunity
}) => {
  const { toast } = useToast();
  
  // State management
  const [formData, setFormData] = React.useState<any>(() => ({
    // Basic prescreening data
    opportunityName: 'TechCorp Solutions',
    sector: 'Technology',
    geography: 'North America',
    investmentSize: '$45M',
    assetClass: 'Private Equity',
    opportunityDescription: 'TechCorp is a leading provider of enterprise software solutions with strong market position and growth potential.',
    businessModel: 'SaaS-based enterprise software with recurring revenue model',
    keyHighlights: [
      'Market-leading position in enterprise software',
      'Strong recurring revenue model (85% ARR)',
      'Experienced management team',
      'Clear growth strategy and expansion opportunities'
    ],
    keyMerits: [
      'Strong track record with consistent outperformance',
      'Experienced team with operational backgrounds',
      'Differentiated sourcing through network',
      'Focus on high-growth B2B software sector',
      'Conservative leverage approach'
    ],
    keyRisks: [
      'Competitive market for quality deals',
      'Valuation environment concerns',
      'Key person risk around lead partners',
      'Market cycle timing risk',
      'Integration complexity for add-on acquisitions'
    ],
    investmentRationale: 'Strong fundamentals with significant growth potential in expanding market',
    riskFactors: [
      'Competitive market environment',
      'Technology disruption risks',
      'Key customer concentration'
    ],
    ...initialData
  }));
  const [activeSection, setActiveSection] = React.useState<'edit' | 'questions' | 'comments'>('edit');
  const [selectedField, setSelectedField] = React.useState<string | null>(null);
  const [originalFieldValue, setOriginalFieldValue] = React.useState<string>('');
  const [isPanelOpen, setIsPanelOpen] = React.useState(false);
  const [isAICopilotOpen, setIsAICopilotOpen] = React.useState(false);
  const [questions, setQuestions] = React.useState<Question[]>([]);
  const [comments, setComments] = React.useState<Record<string, Comment[]>>({});
  const [selectedCommentSection, setSelectedCommentSection] = React.useState<string | null>(null);
  
  // Initialize with sample comment
  React.useEffect(() => {
    setComments({
      'Executive Summary': [
        {
          id: '1',
          text: 'HBY',
          author: 'Current User',
          timestamp: new Date('2025-08-21T21:24:00'),
          resolved: false,
          sectionName: 'Executive Summary',
          fieldName: 'opportunityDescription'
        }
      ]
    });
  }, []);

  // Comment management functions
  const getCommentsForSection = (sectionName: string) => {
    return comments[sectionName] || [];
  };

  const getCommentCount = (sectionName: string) => {
    const sectionComments = getCommentsForSection(sectionName);
    return sectionComments.length;
  };

  const getUnresolvedCommentCount = (sectionName: string) => {
    const sectionComments = getCommentsForSection(sectionName);
    return sectionComments.filter(comment => !comment.resolved).length;
  };

  const addComment = (sectionName: string, text: string, fieldName?: string) => {
    const newComment: Comment = {
      id: Date.now().toString(),
      text,
      author: 'Current User',
      timestamp: new Date(),
      resolved: false,
      sectionName,
      fieldName
    };

    setComments(prev => ({
      ...prev,
      [sectionName]: [...(prev[sectionName] || []), newComment]
    }));
  };

  const toggleCommentResolved = (sectionName: string, commentId: string) => {
    setComments(prev => ({
      ...prev,
      [sectionName]: (prev[sectionName] || []).map(comment =>
        comment.id === commentId
          ? { ...comment, resolved: !comment.resolved }
          : comment
      )
    }));
  };

  const deleteComment = (sectionName: string, commentId: string) => {
    setComments(prev => ({
      ...prev,
      [sectionName]: (prev[sectionName] || []).filter(comment => comment.id !== commentId)
    }));
  };

  const handleFieldChange = (fieldName: string, value: any) => {
    setFormData((prev: any) => ({
      ...prev,
      [fieldName]: value
    }));
    
    // Dispatch event for logo updates so EnhancedReportPreview can listen
    if (fieldName === 'companyLogo' || fieldName === 'opportunityLogo') {
      const event = new CustomEvent('setFieldValue', {
        detail: {
          fieldName: fieldName,
          value: value
        }
      });
      window.dispatchEvent(event);
    }
  };

  const handleSave = async () => {
    try {
      await onSave(formData);
      toast({
        title: "Success",
        description: "Report saved successfully",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to save report",
        variant: "destructive",
      });
    }
  };

  const renderReportPreview = () => {
    return (
      <EnhancedReportPreview 
        formData={formData}
        reportType="prescreening"
        onFieldClick={(fieldName) => {
          setSelectedField(fieldName);
          setOriginalFieldValue(formData[fieldName] || '');
          setActiveSection('edit');
          setIsPanelOpen(true);
        }}
        onCommentClick={(sectionName, fieldName) => {
          setSelectedCommentSection(sectionName);
          setSelectedField(fieldName || null);
          setActiveSection('comments');
          setIsPanelOpen(true);
        }}
        comments={comments}
      />
    );
  };

  const renderEditPanel = () => {
    if (!selectedField) {
      return (
        <div className="p-4">
          <p className="text-gray-500">Select a field to edit</p>
        </div>
      );
    }

    const field = PRESCREENING_FIELDS.find(f => f.name === selectedField);
    if (!field) {
      return (
        <div className="p-4">
          <p className="text-gray-500">Field not found</p>
        </div>
      );
    }

    return (
      <div className="p-4 space-y-4">
        <div className="flex items-center space-x-2">
          <Edit3 className="h-4 w-4" />
          <h3 className="font-semibold">{field.label}</h3>
        </div>
        
        <div className="space-y-3">
          <Label htmlFor={field.name}>{field.label}</Label>
          {field.type === 'textarea' || field.type === 'richtext' ? (
            <Textarea
              id={field.name}
              value={formData[field.name] || ''}
              onChange={(e) => handleFieldChange(field.name, e.target.value)}
              placeholder=""
              className="min-h-[200px]"
            />
          ) : field.type === 'select' && field.options ? (
            <Select
              value={formData[field.name] || ''}
              onValueChange={(value) => handleFieldChange(field.name, value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="" />
              </SelectTrigger>
              <SelectContent>
                {(field.options as any[])?.map((option: any, index: number) => (
                  <SelectItem key={typeof option === 'string' ? option : (option.value || index)} value={typeof option === 'string' ? option : (option.value || option)}>
                    {typeof option === 'string' ? option : (option.label || option)}
                  </SelectItem>
                )) || []}
              </SelectContent>
            </Select>
          ) : (
            <Input
              id={field.name}
              type={field.type === 'number' ? 'number' : 'text'}
              value={formData[field.name] || ''}
              onChange={(e) => handleFieldChange(field.name, field.type === 'number' ? parseFloat(e.target.value) : e.target.value)}
              placeholder=""
            />
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Collapsible Left Panel */}
      <div className={`bg-white shadow-lg transition-all duration-300 ${isPanelOpen ? 'w-96' : 'w-0'} overflow-hidden`}>
        <div className="h-full flex flex-col">
          {/* Panel Header */}
          <div className="flex items-center justify-between p-4 border-b">
            <div className="flex items-center space-x-2">
              <Settings className="h-4 w-4" />
              <h2 className="font-semibold">Panel</h2>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsPanelOpen(false)}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

           {/* Panel Tabs */}
           <Tabs value={activeSection} onValueChange={(value) => setActiveSection(value as any)} className="flex-1 flex flex-col">
             <TabsList className="grid w-full grid-cols-3 mx-2 my-4">
                <TabsTrigger value="edit" className="text-xs px-2">
                  <Edit3 className="h-3 w-3 mr-1" />
                  Edit
                </TabsTrigger>
                <TabsTrigger value="questions" className="text-xs px-2">
                  <HelpCircle className="h-3 w-3 mr-1" />
                  Questions
                </TabsTrigger>
                <TabsTrigger value="comments" className="text-xs px-2">
                  <MessageSquare className="h-3 w-3 mr-1" />
                  Comments
                </TabsTrigger>
              </TabsList>

             <div className="flex-1 overflow-auto">
               <TabsContent value="edit" className="m-0">
                 {renderEditPanel()}
               </TabsContent>
               <TabsContent value="questions" className="m-0">
                 <div className="p-4 space-y-4">
                   <div className="flex items-center justify-between">
                     <h3 className="font-semibold">Outstanding Questions</h3>
                     <Badge variant="outline">{questions.length}</Badge>
                   </div>
                   {questions.length > 0 ? (
                     <div className="space-y-3">
                       {questions.map((question) => (
                         <Card key={question.id} className="p-3">
                           <div className="flex items-start justify-between mb-2">
                             <Badge variant={question.priority === 'high' ? 'destructive' : question.priority === 'medium' ? 'default' : 'secondary'}>
                               {question.priority}
                             </Badge>
                             <Button
                               variant="ghost"
                               size="sm"
                               onClick={() => setQuestions(prev => prev.map(q => q.id === question.id ? {...q, answered: !q.answered} : q))}
                             >
                               {question.answered ? <CheckCircle className="h-4 w-4 text-green-600" /> : <Circle className="h-4 w-4" />}
                             </Button>
                           </div>
                           <p className="text-sm mb-2">{question.text}</p>
                           <div className="flex items-center text-xs text-muted-foreground">
                             <Badge variant="outline" className="mr-2">{question.category}</Badge>
                             {question.answered && <span className="text-green-600">Answered</span>}
                           </div>
                         </Card>
                       ))}
                     </div>
                   ) : (
                     <div className="text-center py-8">
                       <HelpCircle className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                       <p className="text-muted-foreground">No outstanding questions</p>
                     </div>
                   )}
                 </div>
               </TabsContent>
               <TabsContent value="comments" className="m-0">
                 <SectionCommentSystem
                   selectedSection={selectedCommentSection}
                   comments={comments}
                   onAddComment={addComment}
                   onToggleResolved={toggleCommentResolved}
                   onDeleteComment={deleteComment}
                   selectedField={selectedField}
                 />
               </TabsContent>
            </div>
          </Tabs>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="bg-white border-b px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button variant="ghost" onClick={onCancel}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            {!isPanelOpen && (
              <Button
                variant="outline"
                onClick={() => setIsPanelOpen(true)}
              >
                <Settings className="h-4 w-4 mr-2" />
                Open Panel
              </Button>
            )}
          </div>
          
           <div className="flex items-center space-x-2">
             <Button 
               variant="outline"
               onClick={() => setIsAICopilotOpen(true)}
               className="border-purple-200 text-purple-700 hover:bg-purple-50"
             >
               <Sparkles className="h-4 w-4 mr-2" />
               AI Copilot
             </Button>
             <Button onClick={handleSave} className="bg-blue-600 hover:bg-blue-700">
               <Save className="h-4 w-4 mr-2" />
               Save Draft
             </Button>
             <Button variant="outline">
               Send for Validation
             </Button>
           </div>
        </div>

         {/* Report Preview */}
         <div className="flex-1 overflow-auto p-6">
           {renderReportPreview()}
         </div>
       </div>

       {/* AI Copilot */}
       <AICopilot
         formData={formData}
         onFieldUpdate={handleFieldChange}
         isOpen={isAICopilotOpen}
         onClose={() => setIsAICopilotOpen(false)}
       />
     </div>
   );
 };