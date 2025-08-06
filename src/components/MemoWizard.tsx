import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Checkbox } from '@/components/ui/checkbox';
import { RichTextEditor } from '@/components/ui/rich-text-editor';
import { 
  ChevronLeft,
  ChevronRight,
  FileText,
  Image,
  BarChart3,
  TrendingUp,
  PieChart,
  Activity,
  Sparkles,
  Send,
  Eye,
  Edit,
  Clock,
  CheckCircle,
  AlertTriangle,
  HelpCircle,
  Save,
  Plus,
  Upload,
  Table
} from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { CardDescription } from '@/components/ui/card';
import { toast } from 'sonner';

interface WizardStep {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  required: boolean;
}

interface MemoData {
  title: string;
  template: string;
  sections: Record<string, {
    content: string;
    aiGenerated: boolean;
    visualElements: string[];
    questions: string[];
  }>;
  approvalStatus: 'draft' | 'pending' | 'approved' | 'rejected';
  reviewers: string[];
  missingData: string[];
  savedAt?: Date;
  isComplete: boolean;
}

interface MemoWizardProps {
  opportunityId: string;
  opportunityName: string;
  onClose: () => void;
  onMemoGenerated?: (memo: any) => void;
  isInvestmentMemo?: boolean; // New prop to identify if this is an IC Investment Memo
}

export const MemoWizard: React.FC<MemoWizardProps> = ({ 
  opportunityId, 
  opportunityName, 
  onClose,
  onMemoGenerated,
  isInvestmentMemo = false
}) => {
  // Initialize current step based on memo type - skip template for Investment Memos
  const [currentStep, setCurrentStep] = useState(isInvestmentMemo ? 1 : 0);
  
  const [memoData, setMemoData] = useState<MemoData>({
    title: isInvestmentMemo ? `Investment Committee Memo - ${opportunityName}` : `Investment Memo - ${opportunityName}`,
    template: isInvestmentMemo ? 'IC Investment Memo' : '', // Auto-selected for Investment Memos
    sections: isInvestmentMemo ? {
      'Executive Summary': {
        content: 'Auto-generated executive summary based on sniff test findings and opportunity data. This section provides a comprehensive overview of the investment opportunity, highlighting key value drivers, market position, and strategic rationale for the proposed investment.',
        aiGenerated: true,
        visualElements: [],
        questions: []
      },
      'Investment Thesis': {
        content: 'Auto-generated investment thesis outlining the key value proposition and competitive advantages. The thesis is built upon thorough analysis of the target company\'s market position, growth potential, and alignment with our investment strategy.',
        aiGenerated: true,
        visualElements: [],
        questions: []
      },
      'Market Analysis': {
        content: 'Auto-generated market analysis including market size, growth trends, competitive landscape, and regulatory environment. This analysis provides context for the investment opportunity and validates the market dynamics.',
        aiGenerated: true,
        visualElements: [],
        questions: []
      },
      'Financial Analysis': {
        content: 'Auto-generated financial analysis including historical performance, financial projections, and valuation methodology. The analysis covers key financial metrics, assumptions, and sensitivity scenarios.',
        aiGenerated: true,
        visualElements: [],
        questions: []
      },
      'Management Team': {
        content: 'Auto-generated management team assessment covering leadership experience, track record, and organizational capabilities. This section evaluates the team\'s ability to execute the business plan and drive value creation.',
        aiGenerated: true,
        visualElements: [],
        questions: []
      },
      'Risk Assessment': {
        content: 'Auto-generated comprehensive risk analysis including market risks, operational risks, financial risks, and regulatory risks. Each risk is assessed for probability and impact, with corresponding mitigation strategies.',
        aiGenerated: true,
        visualElements: [],
        questions: []
      },
      'Investment Terms': {
        content: 'Auto-generated proposed investment terms and structure including investment amount, ownership percentage, board representation, and exit strategy considerations.',
        aiGenerated: true,
        visualElements: [],
        questions: []
      },
      'Recommendation': {
        content: 'Auto-generated investment committee recommendation with clear rationale for the proposed investment decision, expected returns, and strategic value to the portfolio.',
        aiGenerated: true,
        visualElements: [],
        questions: []
      }
    } : {},
    approvalStatus: 'draft',
    reviewers: [],
    missingData: [],
    isComplete: false
  });
  const [showPreview, setShowPreview] = useState(false);
  const [missingDataQuestions, setMissingDataQuestions] = useState<string[]>([]);
  const [showQuestionDialog, setShowQuestionDialog] = useState(false);

  const wizardSteps: WizardStep[] = [
    {
      id: 'template',
      title: 'Select Template',
      description: 'Choose a memo template that fits your investment type',
      completed: !!memoData.template,
      required: true
    },
    {
      id: 'content-review-visuals',
      title: 'Generate, Review & Visuals',
      description: 'AI-generate content, review/edit, and add visual elements',
      completed: Object.keys(memoData.sections).length > 0,
      required: true
    },
    {
      id: 'questions',
      title: 'Data Collection',
      description: 'Identify missing information with diagrams and tables',
      completed: memoData.missingData.length === 0,
      required: false
    },
    {
      id: 'edit-document',
      title: 'Edit Memo Document',
      description: 'Review and edit the complete memo document',
      completed: memoData.isComplete,
      required: true
    },
    {
      id: 'approval',
      title: 'Submit for Approval',
      description: 'Send memo for review and approval',
      completed: memoData.approvalStatus !== 'draft',
      required: true
    }
  ];

  const memoTemplates = [
    {
      id: 'private_equity',
      name: 'Private Equity Investment',
      description: 'Comprehensive template for PE investments',
      sections: ['Executive Summary', 'Investment Thesis', 'Market Analysis', 'Financial Analysis', 'Risk Assessment', 'Recommendation'],
      estimatedTime: '45 minutes'
    },
    {
      id: 'venture_capital',
      name: 'Venture Capital',
      description: 'Early-stage startup investment template',
      sections: ['Executive Summary', 'Problem & Solution', 'Market Opportunity', 'Team Assessment', 'Traction & Metrics', 'Investment Terms'],
      estimatedTime: '30 minutes'
    },
    {
      id: 'real_estate',
      name: 'Real Estate',
      description: 'Real estate investment analysis template',
      sections: ['Property Overview', 'Market Analysis', 'Financial Projections', 'Risk Factors', 'Exit Strategy'],
      estimatedTime: '35 minutes'
    }
  ];

  const visualElements = [
    { id: 'market_chart', name: 'Market Size Chart', type: 'chart', icon: BarChart3 },
    { id: 'financial_projection', name: 'Financial Projections', type: 'chart', icon: TrendingUp },
    { id: 'competitive_matrix', name: 'Competitive Analysis', type: 'infographic', icon: PieChart },
    { id: 'business_model', name: 'Business Model Canvas', type: 'infographic', icon: Activity },
    { id: 'team_org_chart', name: 'Organization Chart', type: 'diagram', icon: Activity }
  ];

  const getStepProgress = () => {
    return ((currentStep + 1) / wizardSteps.length) * 100;
  };

  const generateAIContent = async (sectionId: string) => {
    toast.success('Generating AI content with visual elements...');
    
    // Simulate AI generation with visuals
    setTimeout(() => {
      const sampleContent = `[AI Generated Content for ${sectionId}]

This section leverages AI analysis of ${opportunityName} to provide comprehensive insights.

**Key Highlights:**
• Strong market positioning with competitive advantages
• Robust financial performance and growth trajectory  
• Clear value creation opportunities identified
• Strategic alignment with portfolio objectives

The analysis includes interactive visualizations and data-driven insights to support investment decision-making.`;

      setMemoData(prev => ({
        ...prev,
        sections: {
          ...prev.sections,
          [sectionId]: {
            content: sampleContent,
            aiGenerated: true,
            visualElements: ['market_chart', 'financial_projection'],
            questions: []
          }
        }
      }));

      toast.success('AI content generated with visual elements!');
    }, 2500);
  };

  const identifyMissingData = () => {
    const potentialMissingData = [
      'Latest financial statements (Q4 2024)',
      'Management team biographies',
      'Competitive landscape analysis',
      'Customer concentration details',
      'Technology stack documentation',
      'ESG assessment scores',
      'Market size validation',
      'Exit strategy comparables'
    ];

    setMemoData(prev => ({
      ...prev,
      missingData: potentialMissingData.slice(0, 4) // Simulate some missing data
    }));

    const questions = [
      'Can you provide the latest audited financial statements for the past 3 years?',
      'What is the customer concentration breakdown (top 10 customers by revenue)?',
      'How does the technology platform compare to key competitors in terms of features and performance?',
      'What are the specific ESG initiatives and metrics currently tracked by the company?'
    ];

    setMissingDataQuestions(questions);
  };

  const handleNextStep = () => {
    if (currentStep < wizardSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const sendQuestionEmail = () => {
    toast.success('Questions sent via email to stakeholders');
    setShowQuestionDialog(false);
  };

  const saveMemo = () => {
    const updatedMemoData = {
      ...memoData,
      savedAt: new Date()
    };
    setMemoData(updatedMemoData);
    toast.success('Memo saved successfully');
  };

  const fillMissingDataManually = (dataItem: string, value: string) => {
    setMemoData(prev => ({
      ...prev,
      missingData: prev.missingData.filter(item => item !== dataItem)
    }));
    toast.success(`Added: ${dataItem}`);
  };

  const submitForApproval = () => {
    const updatedMemoData = {
      ...memoData,
      approvalStatus: 'pending' as const,
      reviewers: ['John Smith', 'Sarah Chen', 'Mike Johnson']
    };
    setMemoData(updatedMemoData);
    
    // Call the parent callback to update the memo status
    if (onMemoGenerated) {
      onMemoGenerated(updatedMemoData);
    }
    
    toast.success('Memo submitted for approval');
  };

  const renderStepContent = () => {
    const step = wizardSteps[currentStep];

    switch (step.id) {
      case 'template':
        // Skip template selection for Investment Memos since they're auto-generated
        if (isInvestmentMemo) {
          return null;
        }
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-xl font-semibold mb-2">Choose Your Memo Template</h3>
              <p className="text-muted-foreground">Select the template that best fits your investment type</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {memoTemplates.map((template) => (
                <Card 
                  key={template.id}
                  className={`cursor-pointer transition-all hover:shadow-lg ${
                    memoData.template === template.id ? 'ring-2 ring-blue-500 bg-blue-50' : ''
                  }`}
                  onClick={() => setMemoData(prev => ({ ...prev, template: template.id }))}
                >
                  <CardContent className="p-6">
                    <h4 className="font-semibold mb-2">{template.name}</h4>
                    <p className="text-sm text-muted-foreground mb-4">{template.description}</p>
                    <div className="space-y-2">
                      <div className="text-xs text-muted-foreground">
                        {template.sections.length} sections • {template.estimatedTime}
                      </div>
                      <div className="text-xs">
                        Sections: {template.sections.slice(0, 3).join(', ')}
                        {template.sections.length > 3 && ` +${template.sections.length - 3} more`}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        );

      case 'content-review-visuals':
        const selectedTemplate = memoTemplates.find(t => t.id === memoData.template);
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold mb-2">Memo Content & Visuals</h2>
              <p className="text-muted-foreground">
                Generate AI content field by field or all at once, add visuals, and edit as needed
              </p>
            </div>

            <div className="mb-6 flex justify-center space-x-4">
              <Button
                onClick={() => {
                  if (selectedTemplate) {
                    selectedTemplate.sections.forEach(section => {
                      generateAIContent(section);
                    });
                  }
                }}
                size="lg"
                className="bg-gradient-to-r from-primary to-primary/80"
              >
                <Sparkles className="w-4 h-4 mr-2" />
                Generate All Fields with AI
              </Button>
              
              <Button
                onClick={saveMemo}
                variant="outline"
                size="lg"
              >
                <Save className="w-4 h-4 mr-2" />
                Save Memo
              </Button>
            </div>

            <div className="grid gap-6">
              {selectedTemplate && selectedTemplate.sections.map((section, index) => (
                <Card key={section} className="relative">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="flex items-center gap-2">
                          {section}
                          {memoData.sections[section]?.aiGenerated && (
                            <Badge variant="secondary" className="text-xs">
                              <Sparkles className="w-3 h-3 mr-1" />
                              AI Generated
                            </Badge>
                          )}
                        </CardTitle>
                        <CardDescription className="mt-1">
                          {memoTemplates.find(t => t.id === memoData.template)?.name} section {index + 1}
                        </CardDescription>
                      </div>
                      
                      <div className="flex space-x-2">
                        <Button
                          onClick={() => generateAIContent(section)}
                          variant="outline"
                          size="sm"
                        >
                          <Sparkles className="w-4 h-4 mr-2" />
                          Generate AI
                        </Button>
                        
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="outline" size="sm">
                              <Upload className="w-4 h-4 mr-2" />
                              Add Visual
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent>
                            <DropdownMenuItem onClick={() => toast.success('Upload image functionality')}>
                              <Upload className="w-4 h-4 mr-2" />
                              Upload Image
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => toast.success('Chart generator opened')}>
                              <BarChart3 className="w-4 h-4 mr-2" />
                              Generate Chart
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => toast.success('Table creator opened')}>
                              <Table className="w-4 h-4 mr-2" />
                              Create Table
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <Textarea
                      placeholder={`Enter content for ${section}... or use AI generation`}
                      value={memoData.sections[section]?.content || ''}
                      onChange={(e) => {
                        setMemoData(prev => ({
                          ...prev,
                          sections: {
                            ...prev.sections,
                            [section]: {
                              ...prev.sections[section],
                              content: e.target.value,
                              aiGenerated: false,
                              visualElements: prev.sections[section]?.visualElements || [],
                              questions: prev.sections[section]?.questions || []
                            }
                          }
                        }));
                      }}
                      className="min-h-[120px]"
                    />
                    
                    {/* Visual Elements Preview */}
                    {memoData.sections[section]?.visualElements && memoData.sections[section].visualElements.length > 0 && (
                      <div className="border-t pt-4">
                        <h5 className="text-sm font-medium mb-2 text-muted-foreground">Visual Elements:</h5>
                        <div className="flex flex-wrap gap-2">
                          {memoData.sections[section].visualElements.map((visual, visIndex) => (
                            <Badge key={visIndex} variant="outline" className="text-xs">
                              <BarChart3 className="w-3 h-3 mr-1" />
                              {visual.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="flex justify-between items-center pt-6 border-t">
              <div className="text-sm text-muted-foreground">
                All changes are automatically saved as you type
              </div>
              
              <div className="space-x-2">
                <Button variant="outline" onClick={handlePrevStep}>
                  <ChevronLeft className="w-4 h-4 mr-2" />
                  Previous
                </Button>
                <Button onClick={handleNextStep}>
                  Next
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          </div>
        );


      case 'questions':
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-xl font-semibold mb-2">Data Collection with Diagrams & Tables</h3>
              <p className="text-muted-foreground">Fill missing information, add diagrams and tables to enhance each section</p>
            </div>

            <Tabs defaultValue="missing-data" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="missing-data">Missing Data</TabsTrigger>
                <TabsTrigger value="diagrams">Diagrams</TabsTrigger>
                <TabsTrigger value="tables">Tables</TabsTrigger>
              </TabsList>
              
              <TabsContent value="missing-data" className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <AlertTriangle className="h-5 w-5 mr-2 text-amber-500" />
                        Missing Information
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {memoData.missingData.length === 0 ? (
                          <div className="text-center py-8">
                            <CheckCircle className="h-12 w-12 mx-auto mb-4 text-green-500" />
                            <p className="text-muted-foreground">No missing data identified</p>
                            <Button onClick={identifyMissingData} variant="outline" className="mt-4">
                              <HelpCircle className="h-4 w-4 mr-2" />
                              Identify Missing Data
                            </Button>
                          </div>
                        ) : (
                          <>
                            {memoData.missingData.map((item, index) => (
                              <Card key={index} className="p-3">
                                <div className="flex items-start justify-between">
                                  <div className="flex items-center space-x-2">
                                    <AlertTriangle className="h-4 w-4 text-amber-500 mt-1" />
                                    <span className="text-sm font-medium">{item}</span>
                                  </div>
                                </div>
                                <div className="mt-3 space-y-2">
                                  <Input
                                    placeholder="Fill manually..."
                                    onKeyPress={(e) => {
                                      if (e.key === 'Enter' && e.currentTarget.value) {
                                        fillMissingDataManually(item, e.currentTarget.value);
                                        e.currentTarget.value = '';
                                      }
                                    }}
                                  />
                                  <div className="flex gap-2">
                                    <Button 
                                      size="sm" 
                                      variant="outline"
                                      onClick={() => fillMissingDataManually(item, 'Manual entry completed')}
                                    >
                                      Mark Complete
                                    </Button>
                                  </div>
                                </div>
                              </Card>
                            ))}
                            <Button 
                              onClick={() => setShowQuestionDialog(true)}
                              className="w-full mt-4"
                              variant="outline"
                            >
                              <Send className="h-4 w-4 mr-2" />
                              Send Collection Questions
                            </Button>
                          </>
                        )}
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Data Collection Status</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Completion Progress</span>
                          <span className="text-sm font-medium">
                            {Math.round(((8 - memoData.missingData.length) / 8) * 100)}%
                          </span>
                        </div>
                        <Progress value={((8 - memoData.missingData.length) / 8) * 100} className="h-2" />
                        
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span>Financial Data</span>
                            <CheckCircle className="h-4 w-4 text-green-500" />
                          </div>
                          <div className="flex justify-between">
                            <span>Market Analysis</span>
                            <CheckCircle className="h-4 w-4 text-green-500" />
                          </div>
                          <div className="flex justify-between">
                            <span>Team Information</span>
                            {memoData.missingData.some(item => item.includes('team')) ? 
                              <Clock className="h-4 w-4 text-amber-500" /> : 
                              <CheckCircle className="h-4 w-4 text-green-500" />
                            }
                          </div>
                          <div className="flex justify-between">
                            <span>Competitive Data</span>
                            {memoData.missingData.some(item => item.includes('competitive')) ? 
                              <Clock className="h-4 w-4 text-amber-500" /> : 
                              <CheckCircle className="h-4 w-4 text-green-500" />
                            }
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
              
              <TabsContent value="diagrams" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Activity className="h-5 w-5 mr-2 text-blue-500" />
                      Add Diagrams to Sections
                    </CardTitle>
                    <CardDescription>
                      Enhance your memo sections with visual diagrams and flowcharts
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {Object.keys(memoData.sections).map((section) => (
                      <Card key={section} className="p-4">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="font-medium">{section}</h4>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="outline" size="sm">
                                <Plus className="h-4 w-4 mr-2" />
                                Add Diagram
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent>
                              <DropdownMenuItem onClick={() => toast.success('Org chart added to ' + section)}>
                                <Activity className="h-4 w-4 mr-2" />
                                Organization Chart
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => toast.success('Process flow added to ' + section)}>
                                <Activity className="h-4 w-4 mr-2" />
                                Process Flow
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => toast.success('Business model canvas added to ' + section)}>
                                <Activity className="h-4 w-4 mr-2" />
                                Business Model Canvas
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => toast.success('SWOT diagram added to ' + section)}>
                                <Activity className="h-4 w-4 mr-2" />
                                SWOT Analysis
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          Visual diagrams help stakeholders understand complex relationships and processes
                        </div>
                      </Card>
                    ))}
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="tables" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Table className="h-5 w-5 mr-2 text-green-500" />
                      Add Tables to Sections
                    </CardTitle>
                    <CardDescription>
                      Include structured data tables for financial analysis and comparisons
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {Object.keys(memoData.sections).map((section) => (
                      <Card key={section} className="p-4">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="font-medium">{section}</h4>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="outline" size="sm">
                                <Plus className="h-4 w-4 mr-2" />
                                Add Table
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent>
                              <DropdownMenuItem onClick={() => toast.success('Financial metrics table added to ' + section)}>
                                <Table className="h-4 w-4 mr-2" />
                                Financial Metrics
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => toast.success('Competitor comparison added to ' + section)}>
                                <Table className="h-4 w-4 mr-2" />
                                Competitor Comparison
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => toast.success('Risk assessment matrix added to ' + section)}>
                                <Table className="h-4 w-4 mr-2" />
                                Risk Assessment Matrix
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => toast.success('Investment terms table added to ' + section)}>
                                <Table className="h-4 w-4 mr-2" />
                                Investment Terms
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          Structured tables present data clearly and enable easy comparison
                        </div>
                      </Card>
                    ))}
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        );

      case 'edit-document':
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-xl font-semibold mb-2">Edit Memo Document</h3>
              <p className="text-muted-foreground">Review and edit the complete memo document with rich text formatting</p>
            </div>

            <div className="flex justify-between items-center mb-6">
              <div className="space-x-2">
                <Button
                  onClick={() => setShowPreview(true)}
                  variant="outline"
                  size="sm"
                >
                  <Eye className="h-4 w-4 mr-2" />
                  Preview Document
                </Button>
                <Button
                  onClick={() => {
                    setMemoData(prev => ({ ...prev, isComplete: true }));
                    toast.success('Document marked as complete');
                  }}
                  variant="outline"
                  size="sm"
                >
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Mark Complete
                </Button>
              </div>
              <Badge variant={memoData.isComplete ? 'default' : 'secondary'}>
                {memoData.isComplete ? 'Complete' : 'In Progress'}
              </Badge>
            </div>

            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Document Sections</CardTitle>
                  <div className="text-sm text-muted-foreground">
                    {Object.keys(memoData.sections).length} sections
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {Object.entries(memoData.sections).map(([section, data], index) => (
                  <Card key={section} className="border-l-4 border-l-blue-500">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg">{section}</CardTitle>
                        <div className="flex items-center space-x-2">
                          {data.aiGenerated && (
                            <Badge variant="secondary" className="text-xs">
                              <Sparkles className="w-3 h-3 mr-1" />
                              AI Generated
                            </Badge>
                          )}
                          <Badge variant="outline" className="text-xs">
                            Section {index + 1}
                          </Badge>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <RichTextEditor
                        content={data.content}
                        onChange={(newContent) => {
                          setMemoData(prev => ({
                            ...prev,
                            sections: {
                              ...prev.sections,
                              [section]: {
                                ...prev.sections[section],
                                content: newContent,
                                aiGenerated: false
                              }
                            }
                          }));
                        }}
                        placeholder={`Edit content for ${section}...`}
                        fieldName={section}
                        className="min-h-[200px]"
                      />
                      
                      {/* Visual Elements and Diagrams Preview */}
                      {data.visualElements && data.visualElements.length > 0 && (
                        <div className="mt-4 p-4 bg-muted/30 rounded-lg">
                          <h5 className="text-sm font-medium mb-2 text-muted-foreground">Visual Elements:</h5>
                          <div className="flex flex-wrap gap-2">
                            {data.visualElements.map((visual, visIndex) => (
                              <Badge key={visIndex} variant="outline" className="text-xs">
                                <BarChart3 className="w-3 h-3 mr-1" />
                                {visual.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </CardContent>
            </Card>

            <div className="flex justify-between items-center pt-6 border-t">
              <div className="text-sm text-muted-foreground">
                Auto-save enabled • Rich text formatting supported
              </div>
              
              <div className="space-x-2">
                <Button variant="outline" onClick={handlePrevStep}>
                  <ChevronLeft className="w-4 h-4 mr-2" />
                  Previous
                </Button>
                <Button 
                  onClick={handleNextStep}
                  disabled={!memoData.isComplete}
                >
                  Continue to Approval
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          </div>
        );

      case 'approval':
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-xl font-semibold mb-2">Submit for Approval</h3>
              <p className="text-muted-foreground">Review final memo and submit for stakeholder approval</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Memo Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Template:</span>
                      <div className="font-medium">
                        {memoTemplates.find(t => t.id === memoData.template)?.name}
                      </div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Sections:</span>
                      <div className="font-medium">{Object.keys(memoData.sections).length}</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Visual Elements:</span>
                      <div className="font-medium">
                        {Object.values(memoData.sections).reduce((acc, section) => acc + section.visualElements.length, 0)}
                      </div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Status:</span>
                      <Badge variant={memoData.approvalStatus === 'approved' ? 'default' : 'secondary'}>
                        {memoData.approvalStatus.charAt(0).toUpperCase() + memoData.approvalStatus.slice(1)}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Approval Workflow</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <Label>Select Reviewers</Label>
                      <div className="mt-2 space-y-2">
                        {['John Smith (Partner)', 'Sarah Chen (Director)', 'Mike Johnson (IC Member)'].map((reviewer) => (
                          <div key={reviewer} className="flex items-center space-x-2">
                            <Checkbox 
                              checked={memoData.reviewers.includes(reviewer)}
                              onCheckedChange={(checked) => {
                                if (checked) {
                                  setMemoData(prev => ({
                                    ...prev,
                                    reviewers: [...prev.reviewers, reviewer]
                                  }));
                                } else {
                                  setMemoData(prev => ({
                                    ...prev,
                                    reviewers: prev.reviewers.filter(r => r !== reviewer)
                                  }));
                                }
                              }}
                            />
                            <span className="text-sm">{reviewer}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <Button 
                      onClick={submitForApproval}
                      className="w-full"
                      disabled={memoData.reviewers.length === 0}
                    >
                      <Send className="h-4 w-4 mr-2" />
                      Submit for Approval
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        );

      default:
        return <div>Step content not found</div>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Investment Memo Wizard</h2>
          <p className="text-muted-foreground">Create comprehensive investment memo for {opportunityName}</p>
          {memoData.savedAt && (
            <p className="text-xs text-muted-foreground">
              Last saved: {memoData.savedAt.toLocaleString()}
            </p>
          )}
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={saveMemo}>
            <Save className="h-4 w-4 mr-2" />
            Save Draft
          </Button>
          <Button variant="outline" onClick={onClose}>
            Close Wizard
          </Button>
        </div>
      </div>

      {/* Progress */}
      <Card>
        <CardContent className="pt-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Progress</span>
              <span className="text-sm text-muted-foreground">{currentStep + 1} of {wizardSteps.length}</span>
            </div>
            <Progress value={getStepProgress()} className="h-2" />
            
            <div className="flex justify-between">
              {wizardSteps.map((step, index) => (
                <div 
                  key={step.id} 
                  className={`text-xs text-center ${
                    index <= currentStep ? 'text-blue-600' : 'text-muted-foreground'
                  }`}
                >
                  <div className={`w-8 h-8 rounded-full mx-auto mb-2 flex items-center justify-center ${
                    index < currentStep ? 'bg-blue-600 text-white' :
                    index === currentStep ? 'bg-blue-100 text-blue-600' :
                    'bg-gray-100 text-gray-400'
                  }`}>
                    {index < currentStep ? <CheckCircle className="h-4 w-4" /> : index + 1}
                  </div>
                  <div className="font-medium">{step.title}</div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Step Content */}
      <Card>
        <CardContent className="pt-6">
          {renderStepContent()}
        </CardContent>
      </Card>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <Button 
          variant="outline" 
          onClick={handlePrevStep}
          disabled={currentStep === 0}
        >
          <ChevronLeft className="h-4 w-4 mr-2" />
          Previous
        </Button>
        
        <div className="flex items-center space-x-2">
          <Badge variant="outline">
            Step {currentStep + 1}: {wizardSteps[currentStep].title}
          </Badge>
          {wizardSteps[currentStep].completed && (
            <CheckCircle className="h-4 w-4 text-green-500" />
          )}
        </div>
        
        <Button 
          onClick={handleNextStep}
          disabled={currentStep === wizardSteps.length - 1}
        >
          Next
          <ChevronRight className="h-4 w-4 ml-2" />
        </Button>
      </div>

      {/* Questions Dialog */}
      <Dialog open={showQuestionDialog} onOpenChange={setShowQuestionDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Draft Data Collection Questions</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <p className="text-muted-foreground">
              Review and edit these AI-generated questions before sending to stakeholders.
            </p>
            
            <div className="space-y-3">
              {missingDataQuestions.map((question, index) => (
                <Card key={index}>
                  <CardContent className="p-4">
                    <Textarea
                      value={question}
                      onChange={(e) => {
                        const newQuestions = [...missingDataQuestions];
                        newQuestions[index] = e.target.value;
                        setMissingDataQuestions(newQuestions);
                      }}
                      rows={2}
                    />
                  </CardContent>
                </Card>
              ))}
            </div>
            
            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setShowQuestionDialog(false)}>
                Cancel
              </Button>
              <Button onClick={sendQuestionEmail}>
                <Send className="h-4 w-4 mr-2" />
                Send Questions
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Preview Dialog */}
      <Dialog open={showPreview} onOpenChange={setShowPreview}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Memo Preview</DialogTitle>
          </DialogHeader>
          <div className="space-y-6">
            <div className="text-center border-b pb-4">
              <h1 className="text-2xl font-bold">{memoData.title}</h1>
              <p className="text-muted-foreground">Generated on {new Date().toLocaleDateString()}</p>
            </div>
            
            {Object.entries(memoData.sections).map(([section, data]) => (
              <div key={section}>
                <h2 className="text-xl font-semibold mb-3">{section}</h2>
                <div className="prose max-w-none">
                  <div className="whitespace-pre-wrap">{data.content}</div>
                  
                  {data.visualElements.length > 0 && (
                    <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                      <h4 className="font-medium mb-2">Visual Elements</h4>
                      <div className="flex flex-wrap gap-2">
                        {data.visualElements.map(visual => {
                          const element = visualElements.find(v => v.id === visual);
                          return element ? (
                            <Badge key={visual} variant="secondary">
                              <element.icon className="h-3 w-3 mr-1" />
                              {element.name}
                            </Badge>
                          ) : null;
                        })}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};