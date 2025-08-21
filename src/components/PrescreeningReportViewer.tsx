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
  const [formData, setFormData] = React.useState<any>(initialData);
  const [activeSection, setActiveSection] = React.useState<'edit' | 'questions' | 'comments' | 'ai'>('edit');
  const [selectedField, setSelectedField] = React.useState<string | null>(null);
  const [originalFieldValue, setOriginalFieldValue] = React.useState<string>('');
  const [isPanelOpen, setIsPanelOpen] = React.useState(false);
  const [aiPrompt, setAiPrompt] = React.useState('');
  const [showAIPrompt, setShowAIPrompt] = React.useState(false);
  const [questions, setQuestions] = React.useState<Question[]>([]);
  const [comments, setComments] = React.useState<Record<string, Comment[]>>({});
  const [selectedCommentSection, setSelectedCommentSection] = React.useState<string | null>(null);
  const [showAICopilot, setShowAICopilot] = React.useState(false);
  const [aiCopilotPrompt, setAiCopilotPrompt] = React.useState('');
  const [aiCopilotLoading, setAiCopilotLoading] = React.useState(false);
  const [uploadedDocuments, setUploadedDocuments] = React.useState<File[]>([]);
  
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

  // AI Copilot suggested prompts
  const aiSuggestedPrompts = [
    'Identify inconsistencies between different deal documents (e.g., IRR shown as 15% in document A and 18% in document B)',
    'Review all financial projections and flag any unrealistic assumptions',
    'Analyze the competitive landscape section and suggest improvements',
    'Check for missing critical information in the investment thesis',
    'Compare valuation metrics across similar deals and highlight discrepancies',
    'Identify potential red flags in the management team assessment',
    'Review ESG considerations and suggest additional factors to evaluate',
    'Analyze the exit strategy and propose alternative scenarios',
    'Check consistency of market sizing data across different sections',
    'Evaluate the risk assessment completeness and suggest additional risks',
    'Review the due diligence checklist for completeness',
    'Analyze cash flow projections for logical consistency'
  ];

  const handleDocumentUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    setUploadedDocuments(prev => [...prev, ...files]);
  };

  const removeDocument = (index: number) => {
    setUploadedDocuments(prev => prev.filter((_, i) => i !== index));
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const handleAICopilotAnalysis = async () => {
    setAiCopilotLoading(true);
    try {
      // Simulate AI analysis
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      // Mock AI response with suggested improvements
      const improvements = [
        'Inconsistency found: IRR mentioned as 15% in Executive Summary but 18% in Financial Projections',
        'Market size calculation appears inconsistent with TAM/SAM figures',
        'Management team section missing key executive backgrounds',
        'Exit strategy timeline may be optimistic given current market conditions'
      ];
      
      toast({
        title: "AI Analysis Complete",
        description: `Found ${improvements.length} areas for improvement`,
      });
      
      // You could set improvements in state and display them
      console.log('AI Improvements:', improvements);
      
    } catch (error) {
      toast({
        title: "Analysis Failed",
        description: "Failed to complete AI analysis",
        variant: "destructive",
      });
    } finally {
      setAiCopilotLoading(false);
      setShowAICopilot(false);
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
      <div className={`bg-white shadow-lg transition-all duration-300 ${isPanelOpen ? 'w-[480px]' : 'w-0'} overflow-hidden`}>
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
            <TabsList className="grid w-full grid-cols-4 mx-2 my-4 h-9">
              <TabsTrigger value="edit" className="text-xs px-2">
                <Edit3 className="h-3 w-3 mr-1" />
                Edit
              </TabsTrigger>
              <TabsTrigger value="questions" className="text-xs px-2">
                <HelpCircle className="h-3 w-3 mr-1" />
                Q&A
              </TabsTrigger>
              <TabsTrigger value="comments" className="text-xs px-2">
                <MessageSquare className="h-3 w-3 mr-1" />
                Notes
              </TabsTrigger>
              <TabsTrigger value="ai" className="text-xs px-2">
                <Sparkles className="h-3 w-3 mr-1" />
                AI
              </TabsTrigger>
            </TabsList>

            <div className="flex-1 overflow-auto">
              <TabsContent value="edit" className="m-0">
                {renderEditPanel()}
              </TabsContent>
              <TabsContent value="questions" className="m-0">
                <div className="p-4">
                  <p className="text-gray-500">Questions panel</p>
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
              <TabsContent value="ai" className="m-0">
                <div className="p-4 space-y-4">
                  <div className="flex items-center space-x-2 mb-4">
                    <Sparkles className="h-5 w-5 text-blue-600" />
                    <h3 className="font-semibold">AI Copilot</h3>
                  </div>
                  
                  <Button 
                    onClick={() => setShowAICopilot(true)}
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                  >
                    <Zap className="h-4 w-4 mr-2" />
                    Enhance Report with AI
                  </Button>
                  
                  <div className="space-y-3">
                    <Label className="text-sm font-medium">Quick Actions</Label>
                    <div className="grid gap-2">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={() => {
                          setAiCopilotPrompt('Identify inconsistencies between different deal documents (e.g., IRR shown as 15% in document A and 18% in document B)');
                          setShowAICopilot(true);
                        }}
                        className="justify-start text-left h-auto py-2 px-3"
                      >
                        <Lightbulb className="h-3 w-3 mr-2 flex-shrink-0" />
                        <span className="text-xs">Find Document Inconsistencies</span>
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={() => {
                          setAiCopilotPrompt('Review all financial projections and flag any unrealistic assumptions');
                          setShowAICopilot(true);
                        }}
                        className="justify-start text-left h-auto py-2 px-3"
                      >
                        <Lightbulb className="h-3 w-3 mr-2 flex-shrink-0" />
                        <span className="text-xs">Review Financial Projections</span>
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={() => {
                          setAiCopilotPrompt('Check for missing critical information in the investment thesis');
                          setShowAICopilot(true);
                        }}
                        className="justify-start text-left h-auto py-2 px-3"
                      >
                        <Lightbulb className="h-3 w-3 mr-2 flex-shrink-0" />
                        <span className="text-xs">Validate Investment Thesis</span>
                      </Button>
                    </div>
                  </div>
                </div>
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
              onClick={() => setShowAICopilot(true)}
              variant="outline"
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white border-none"
            >
              <Zap className="h-4 w-4 mr-2" />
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

      {/* AI Copilot Dialog */}
      <Dialog open={showAICopilot} onOpenChange={setShowAICopilot}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2">
              <Zap className="h-5 w-5 text-blue-600" />
              <span>AI Copilot - Enhance Report</span>
            </DialogTitle>
          </DialogHeader>
          
          <div className="space-y-6">
            {/* Suggested Prompts */}
            <div>
              <Label className="text-sm font-medium mb-3 block">Suggested Analysis Prompts</Label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {aiSuggestedPrompts.map((prompt, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    onClick={() => setAiCopilotPrompt(prompt)}
                    className="justify-start text-left h-auto py-3 px-4 text-sm"
                  >
                    <Lightbulb className="h-4 w-4 mr-2 flex-shrink-0 text-blue-600" />
                    <span className="whitespace-normal">{prompt}</span>
                  </Button>
                ))}
              </div>
            </div>

            {/* Custom Prompt Input */}
            <div className="space-y-3">
              <Label htmlFor="custom-prompt" className="text-sm font-medium">
                Custom Analysis Request
              </Label>
              <Textarea
                id="custom-prompt"
                placeholder="Describe what you'd like the AI to analyze or improve in your report..."
                value={aiCopilotPrompt}
                onChange={(e) => setAiCopilotPrompt(e.target.value)}
                className="min-h-[120px]"
              />
            </div>

            {/* Document Upload */}
            <div className="space-y-3">
              <Label className="text-sm font-medium">
                Upload Additional Documents for Cross-Reference Analysis
              </Label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
                <div className="text-center">
                  <Upload className="h-8 w-8 mx-auto text-gray-400 mb-2" />
                  <p className="text-sm text-gray-600 mb-2">
                    Upload documents to check for inconsistencies
                  </p>
                  <Input
                    type="file"
                    multiple
                    onChange={handleDocumentUpload}
                    className="max-w-xs mx-auto"
                    accept=".pdf,.doc,.docx,.xls,.xlsx,.txt"
                  />
                </div>
              </div>

              {/* Uploaded Documents List */}
              {uploadedDocuments.length > 0 && (
                <div className="space-y-2">
                  <Label className="text-sm font-medium">Uploaded Documents</Label>
                  {uploadedDocuments.map((file, index) => (
                    <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                      <div className="flex items-center space-x-2">
                        <FileText className="h-4 w-4 text-blue-600" />
                        <span className="text-sm">{file.name}</span>
                        <span className="text-xs text-gray-500">({formatFileSize(file.size)})</span>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeDocument(index)}
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end space-x-3 pt-4 border-t">
              <Button variant="outline" onClick={() => setShowAICopilot(false)}>
                Cancel
              </Button>
              <Button
                onClick={handleAICopilotAnalysis}
                disabled={!aiCopilotPrompt.trim() || aiCopilotLoading}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
              >
                {aiCopilotLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Zap className="h-4 w-4 mr-2" />
                    Start AI Analysis
                  </>
                )}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};