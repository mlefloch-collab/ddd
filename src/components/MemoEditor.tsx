import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  FileText,
  Download,
  Share2,
  Wand2,
  Save,
  Eye,
  Edit,
  Copy,
  Send,
  Sparkles
} from 'lucide-react';
import { toast } from 'sonner';

interface MemoSection {
  id: string;
  title: string;
  content: string;
  aiPrompt?: string;
}

interface MemoTemplate {
  id: string;
  name: string;
  description: string;
  sections: MemoSection[];
}

interface MemoEditorProps {
  opportunityId: string;
  opportunityName: string;
  onClose: () => void;
}

export const MemoEditor: React.FC<MemoEditorProps> = ({ 
  opportunityId, 
  opportunityName, 
  onClose 
}) => {
  const [selectedTemplate, setSelectedTemplate] = useState<string>('');
  const [memoTitle, setMemoTitle] = useState(`Investment Memo - ${opportunityName}`);
  const [memoSections, setMemoSections] = useState<MemoSection[]>([]);
  const [currentView, setCurrentView] = useState<'edit' | 'preview'>('edit');
  const [showShareDialog, setShowShareDialog] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [aiPrompt, setAiPrompt] = useState('');

  const memoTemplates: MemoTemplate[] = [
    {
      id: 'standard_pe',
      name: 'Standard Private Equity',
      description: 'Comprehensive PE investment memo template',
      sections: [
        {
          id: 'executive_summary',
          title: 'Executive Summary',
          content: '',
          aiPrompt: 'Generate an executive summary for this private equity investment opportunity'
        },
        {
          id: 'investment_thesis',
          title: 'Investment Thesis',
          content: '',
          aiPrompt: 'Create a compelling investment thesis outlining the key value drivers'
        },
        {
          id: 'market_analysis',
          title: 'Market Analysis',
          content: '',
          aiPrompt: 'Analyze the market opportunity, size, growth, and competitive landscape'
        },
        {
          id: 'company_overview',
          title: 'Company Overview',
          content: '',
          aiPrompt: 'Provide a detailed company overview including business model and operations'
        },
        {
          id: 'financial_analysis',
          title: 'Financial Analysis',
          content: '',
          aiPrompt: 'Analyze the financial metrics, projections, and valuation'
        },
        {
          id: 'risk_assessment',
          title: 'Risk Assessment',
          content: '',
          aiPrompt: 'Identify and assess key risks and mitigation strategies'
        },
        {
          id: 'recommendation',
          title: 'Investment Recommendation',
          content: '',
          aiPrompt: 'Provide clear investment recommendation with rationale'
        }
      ]
    },
    {
      id: 'venture_capital',
      name: 'Venture Capital',
      description: 'VC-focused memo for early-stage investments',
      sections: [
        {
          id: 'executive_summary',
          title: 'Executive Summary',
          content: '',
          aiPrompt: 'Generate an executive summary for this venture capital investment'
        },
        {
          id: 'problem_solution',
          title: 'Problem & Solution',
          content: '',
          aiPrompt: 'Describe the problem being solved and the innovative solution'
        },
        {
          id: 'market_opportunity',
          title: 'Market Opportunity',
          content: '',
          aiPrompt: 'Analyze the total addressable market and growth potential'
        },
        {
          id: 'team_assessment',
          title: 'Team Assessment',
          content: '',
          aiPrompt: 'Evaluate the founding team and key personnel'
        },
        {
          id: 'traction_metrics',
          title: 'Traction & Metrics',
          content: '',
          aiPrompt: 'Review customer traction, revenue growth, and key metrics'
        },
        {
          id: 'competitive_advantage',
          title: 'Competitive Advantage',
          content: '',
          aiPrompt: 'Analyze competitive positioning and defensibility'
        },
        {
          id: 'investment_terms',
          title: 'Investment Terms',
          content: '',
          aiPrompt: 'Outline proposed investment terms and structure'
        }
      ]
    }
  ];

  const handleTemplateSelect = (templateId: string) => {
    const template = memoTemplates.find(t => t.id === templateId);
    if (template) {
      setSelectedTemplate(templateId);
      setMemoSections(template.sections);
      setActiveSection(template.sections[0]?.id || '');
    }
  };

  const updateSectionContent = (sectionId: string, content: string) => {
    setMemoSections(prev => 
      prev.map(section => 
        section.id === sectionId 
          ? { ...section, content }
          : section
      )
    );
  };

  const generateAIContent = async (sectionId: string) => {
    const section = memoSections.find(s => s.id === sectionId);
    if (!section) return;

    toast.success('Generating AI content...');
    
    // Simulate AI generation
    setTimeout(() => {
      const aiContent = `[AI Generated Content for ${section.title}]\n\nThis section has been generated using AI assistance based on the opportunity data for ${opportunityName}. The content takes into account the investment thesis, financial metrics, and strategic considerations.\n\nKey highlights:\n• Strategic alignment with portfolio\n• Strong market positioning\n• Compelling value proposition\n• Clear growth trajectory\n\nPlease review and customize as needed.`;
      
      updateSectionContent(sectionId, aiContent);
      toast.success('AI content generated successfully!');
    }, 2000);
  };

  const handleShare = (method: string) => {
    toast.success(`Memo shared via ${method}`);
    setShowShareDialog(false);
  };

  const handleSave = () => {
    toast.success('Memo saved successfully!');
  };

  const handleExport = () => {
    toast.success('Memo exported as PDF');
  };

  const activeTemplateData = memoTemplates.find(t => t.id === selectedTemplate);
  const activeSection_data = memoSections.find(s => s.id === activeSection);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Investment Memo Generator</h2>
          <p className="text-muted-foreground">Create and customize investment memo for {opportunityName}</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={() => setCurrentView(currentView === 'edit' ? 'preview' : 'edit')}>
            {currentView === 'edit' ? <Eye className="h-4 w-4 mr-2" /> : <Edit className="h-4 w-4 mr-2" />}
            {currentView === 'edit' ? 'Preview' : 'Edit'}
          </Button>
          <Button variant="outline" onClick={handleSave}>
            <Save className="h-4 w-4 mr-2" />
            Save Draft
          </Button>
          <Button variant="outline" onClick={handleExport}>
            <Download className="h-4 w-4 mr-2" />
            Export PDF
          </Button>
          <Button onClick={() => setShowShareDialog(true)}>
            <Share2 className="h-4 w-4 mr-2" />
            Share
          </Button>
        </div>
      </div>

      {/* Template Selection */}
      {!selectedTemplate && (
        <Card>
          <CardHeader>
            <CardTitle>Select Memo Template</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {memoTemplates.map((template) => (
                <Card 
                  key={template.id} 
                  className="cursor-pointer hover:shadow-lg transition-shadow border-2 hover:border-blue-200"
                  onClick={() => handleTemplateSelect(template.id)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-semibold">{template.name}</h3>
                      <Badge variant="outline">{template.sections.length} sections</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">{template.description}</p>
                    <div className="text-xs text-muted-foreground">
                      Sections: {template.sections.map(s => s.title).join(', ')}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Memo Editor */}
      {selectedTemplate && (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar - Section Navigation */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Memo Sections</CardTitle>
                <Button 
                  size="sm" 
                  variant="outline" 
                  onClick={() => {
                    setSelectedTemplate('');
                    setMemoSections([]);
                  }}
                >
                  Change Template
                </Button>
              </CardHeader>
              <CardContent className="p-3">
                <div className="space-y-2">
                  {memoSections.map((section, index) => (
                    <Button
                      key={section.id}
                      variant={activeSection === section.id ? "default" : "ghost"}
                      className="w-full justify-start text-left h-auto p-3"
                      onClick={() => setActiveSection(section.id)}
                    >
                      <div>
                        <div className="font-medium text-sm">{index + 1}. {section.title}</div>
                        <div className="text-xs text-muted-foreground">
                          {section.content ? `${section.content.length} chars` : 'Empty'}
                        </div>
                      </div>
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Editor */}
          <div className="lg:col-span-3">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <Input
                      value={memoTitle}
                      onChange={(e) => setMemoTitle(e.target.value)}
                      className="text-lg font-semibold border-none p-0 h-auto"
                      placeholder="Memo Title"
                    />
                  </div>
                  <Badge variant="outline">
                    {activeTemplateData?.name}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                {currentView === 'edit' ? (
                  <div className="space-y-4">
                    {activeSection_data && (
                      <>
                        <div className="flex items-center justify-between">
                          <h3 className="text-lg font-semibold">{activeSection_data.title}</h3>
                          <Button
                            size="sm"
                            onClick={() => generateAIContent(activeSection)}
                            className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600"
                          >
                            <Sparkles className="h-4 w-4 mr-2" />
                            AI Generate
                          </Button>
                        </div>
                        <Textarea
                          value={activeSection_data.content}
                          onChange={(e) => updateSectionContent(activeSection, e.target.value)}
                          placeholder={`Write your ${activeSection_data.title.toLowerCase()} here...`}
                          className="min-h-[400px]"
                        />
                        {activeSection_data.aiPrompt && (
                          <div className="p-3 bg-blue-50 rounded-lg border">
                            <div className="flex items-center gap-2 mb-2">
                              <Wand2 className="h-4 w-4 text-blue-600" />
                              <span className="text-sm font-medium text-blue-800">AI Suggestion</span>
                            </div>
                            <p className="text-sm text-blue-700">{activeSection_data.aiPrompt}</p>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div className="text-center border-b pb-4">
                      <h1 className="text-2xl font-bold">{memoTitle}</h1>
                      <p className="text-muted-foreground">Generated on {new Date().toLocaleDateString()}</p>
                    </div>
                    {memoSections.map((section) => (
                      <div key={section.id}>
                        <h2 className="text-xl font-semibold mb-3">{section.title}</h2>
                        <div className="prose max-w-none">
                          {section.content ? (
                            <div className="whitespace-pre-wrap">{section.content}</div>
                          ) : (
                            <div className="text-muted-foreground italic">No content added yet</div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {/* Share Dialog */}
      <Dialog open={showShareDialog} onOpenChange={setShowShareDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Share Investment Memo</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Button
                variant="outline"
                className="h-20 flex-col"
                onClick={() => handleShare('Email')}
              >
                <Send className="h-6 w-6 mb-2" />
                Email
              </Button>
              <Button
                variant="outline"
                className="h-20 flex-col"
                onClick={() => handleShare('Link')}
              >
                <Copy className="h-6 w-6 mb-2" />
                Copy Link
              </Button>
            </div>
            <div>
              <Label>Share with specific people:</Label>
              <Input placeholder="Enter email addresses..." className="mt-2" />
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setShowShareDialog(false)}>
                Cancel
              </Button>
              <Button onClick={() => handleShare('Custom')}>
                Share
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};