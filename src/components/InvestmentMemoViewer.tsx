import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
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
  Zap,
  Shield,
  Check,
  TrendingUp,
  Target,
  Users,
  PieChart,
  BarChart3,
  FileCheck
} from 'lucide-react';
import { INVESTMENT_MEMO_FIELDS, INVESTMENT_MEMO_SECTIONS, InvestmentMemoFieldConfig } from '@/config/investmentMemoFields';
import { OpportunityFormData } from '@/types/opportunity';

interface InvestmentMemoViewerProps {
  initialData?: Partial<OpportunityFormData>;
  onSave: (data: any) => Promise<void>;
  onCancel: () => void;
  onCreateOpportunity?: (data: OpportunityFormData) => Promise<void>;
}

export const InvestmentMemoViewer: React.FC<InvestmentMemoViewerProps> = ({
  initialData = {},
  onSave,
  onCancel,
  onCreateOpportunity
}) => {
  const { toast } = useToast();
  const [formData, setFormData] = useState<any>(initialData);
  const [isPanelOpen, setIsPanelOpen] = useState(true);
  const [activeSection, setActiveSection] = useState<string>('edit');
  const [isProcessing, setIsProcessing] = useState(false);
  const [showAIPrompt, setShowAIPrompt] = useState(false);
  const [aiPrompt, setAiPrompt] = useState('');
  const [selectedField, setSelectedField] = useState<string | null>(null);
  const [originalFieldValue, setOriginalFieldValue] = useState<any>(null);
  const [uploadedDocuments, setUploadedDocuments] = useState<File[]>([]);
  const [questions, setQuestions] = useState<string[]>([]);
  const [newQuestion, setNewQuestion] = useState('');
  const [showQuestionPrompt, setShowQuestionPrompt] = useState(false);
  const [questionDraft, setQuestionDraft] = useState('');
  const [editingQuestionIndex, setEditingQuestionIndex] = useState<number | null>(null);
  const [editingDraft, setEditingDraft] = useState('');
  const [showEmailDialog, setShowEmailDialog] = useState(false);
  const [emailTo, setEmailTo] = useState('');
  const [emailCc, setEmailCc] = useState('');
  const [emailSubject, setEmailSubject] = useState('');
  const [emailBody, setEmailBody] = useState('');
  const [webhookUrl, setWebhookUrl] = useState('');
  const [isSendingEmail, setIsSendingEmail] = useState(false);
  const [aiEnhancementPreview, setAiEnhancementPreview] = useState('');
  const [showPreview, setShowPreview] = useState(false);

  // Auto-generate comprehensive investment memo insights
  React.useEffect(() => {
    const toList = (val: any): string[] => {
      if (!val) return [];
      if (Array.isArray(val)) return val
        .map((item) => {
          if (typeof item === 'string') return item;
          if (item && typeof item === 'object') return (item.text ?? item.value ?? '').toString();
          return String(item ?? '');
        })
        .map((s) => s.replace(/^•\s*/, '').trim())
        .filter((s) => s.length > 0);
      if (typeof val === 'string') return val
        .split('\n')
        .map((s) => s.replace(/^•\s*/, '').trim())
        .filter(Boolean);
      return [];
    };

    setFormData((prev: any) => {
      const updated: any = { ...prev };
      let changed = false;
      const get = (k: string) => prev?.[k];

      // Generate comprehensive executive summary if not present
      if (!get('executiveSummary')) {
        const opportunityName = get('opportunityName') || 'Investment Opportunity';
        const sector = get('sector') || 'Technology';
        const investmentSize = get('investmentAmount') || get('investmentSize') || '$45M';
        updated.executiveSummary = `
Executive Summary for ${opportunityName}

This investment memo presents a comprehensive analysis of ${opportunityName}, a ${sector} investment opportunity requiring ${investmentSize} in funding. 

Key Investment Highlights:
• Strong market position in growing ${sector} sector
• Experienced management team with proven track record
• Clear value creation strategy and exit pathway
• Attractive risk-adjusted return profile

Investment Recommendation: This opportunity aligns with our investment strategy and portfolio objectives. We recommend proceeding with the proposed investment subject to satisfactory completion of due diligence.
        `;
        changed = true;
      }

      // Generate key highlights if not present
      if (!get('keyHighlights')) {
        updated.keyHighlights = [
          'Market-leading position in high-growth sector',
          'Experienced management team with strong execution track record',
          'Scalable business model with recurring revenue streams',
          'Clear competitive advantages and barriers to entry',
          'Attractive financial profile with strong unit economics',
          'Multiple exit pathways providing flexibility',
          'Strategic fit with existing portfolio companies'
        ];
        changed = true;
      }

      // Generate investment thesis if not present
      if (!get('investmentThesis')) {
        const sector = get('sector') || 'technology';
        updated.investmentThesis = `
Core Investment Thesis

This investment represents a compelling opportunity to partner with a high-quality management team in the rapidly growing ${sector} sector. The company has demonstrated strong execution capabilities, built significant competitive advantages, and is well-positioned to capitalize on favorable market dynamics.

Key thesis pillars:
1. Large and growing addressable market with favorable secular trends
2. Differentiated product/service offering with strong competitive moats
3. Proven business model with attractive unit economics and scalability
4. Experienced management team with relevant sector expertise
5. Clear value creation opportunities through operational improvements and strategic initiatives
6. Multiple exit pathways providing downside protection and upside potential

The investment aligns with our portfolio strategy and provides attractive risk-adjusted returns while diversifying our sector exposure.
        `;
        changed = true;
      }

      // Generate market analysis if not present
      if (!get('marketSizeOverview')) {
        updated.marketSizeOverview = `
Market Size & Growth Analysis

The target market represents a large and rapidly expanding opportunity driven by favorable demographic trends, technological advancement, and regulatory tailwinds.

Market Dynamics:
• Total Addressable Market (TAM) estimated at $XX billion globally
• Serviceable Addressable Market (SAM) of $XX billion in target geographies
• Expected market growth rate of XX% CAGR over next 5 years
• Market consolidation creating opportunities for scale players

Growth Drivers:
• Increasing adoption of digital solutions
• Regulatory changes creating new opportunities
• Shift in consumer/enterprise behavior patterns
• Technology enablement reducing barriers to entry

The market characteristics support sustainable growth and provide multiple expansion opportunities for well-positioned players.
        `;
        changed = true;
      }

      // Generate competitive landscape if not present
      if (!get('competitiveLandscape')) {
        updated.competitiveLandscape = `
Competitive Landscape Analysis

The competitive environment is characterized by fragmented market leadership with opportunities for differentiated players to gain market share.

Competitive Positioning:
• Market consists of established incumbents and emerging disruptors
• Barriers to entry include capital requirements, regulatory compliance, and network effects
• Competitive advantages include technology platform, customer relationships, and operational scale

Key Competitors:
1. Established players with legacy systems and traditional approaches
2. Well-funded startups with innovative solutions but limited scale
3. Adjacent industry players expanding into target market

Competitive Advantages:
• Proprietary technology platform providing superior user experience
• Strong customer relationships and high switching costs
• Operational efficiency and cost structure advantages
• Management team expertise and industry relationships

The company is well-positioned to compete effectively and gain market share.
        `;
        changed = true;
      }

      return changed ? updated : prev;
    });
  }, []);

  const handleFieldChange = (fieldName: string, value: any) => {
    setFormData((prev: any) => ({
      ...prev,
      [fieldName]: value
    }));
    
    // Dispatch event for logo updates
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

  const handleDocumentUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    setUploadedDocuments(prev => [...prev, ...files]);
  };

  const removeDocument = (index: number) => {
    setUploadedDocuments(prev => prev.filter((_, i) => i !== index));
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const handleAIGenerate = async () => {
    if (!aiPrompt.trim()) return;

    setIsProcessing(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Generate sample enhanced content
      const sampleEnhancement = `Enhanced content based on: "${aiPrompt}"\n\nThis is a comprehensive AI-generated enhancement that would provide detailed analysis, data-driven insights, and professional-grade content tailored to investment memo standards. The content would be more extensive and detailed than prescreening reports, including deeper market analysis, financial modeling, risk assessment, and strategic recommendations.`;
      
      setAiEnhancementPreview(sampleEnhancement);
      setShowPreview(true);
    } catch (error) {
      toast({
        title: "AI Generation Failed",
        description: "Please try again or edit manually.",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleApplyEnhancement = () => {
    if (selectedField && aiEnhancementPreview) {
      setFormData((prev: any) => ({
        ...prev,
        [selectedField]: aiEnhancementPreview
      }));
      setShowAIPrompt(false);
      setShowPreview(false);
      setAiPrompt('');
      setAiEnhancementPreview('');
      setUploadedDocuments([]);
      toast({
        title: "Enhancement Applied",
        description: "The AI-generated content has been applied to the field.",
      });
    }
  };

  const handleSave = async () => {
    try {
      await onSave(formData);
      toast({
        title: "Investment Memo Saved",
        description: "Your changes have been saved successfully.",
      });
    } catch (error) {
      toast({
        title: "Save Failed",
        description: "Please try again.",
        variant: "destructive",
      });
    }
  };

  const renderReportPreview = () => {
    return (
      <div className="space-y-8 max-w-5xl mx-auto">
        {/* Investment Memo Header */}
        <div className="text-center space-y-4 p-8 bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-blue-950/20 dark:to-indigo-900/20 rounded-lg border">
          <div className="flex items-center justify-center gap-3 mb-4">
            <FileCheck className="h-8 w-8 text-primary" />
            <h1 className="text-3xl font-bold text-foreground">
              Investment Memo
            </h1>
          </div>
          <h2 className="text-2xl font-semibold text-foreground">
            {formData.opportunityName || 'Investment Opportunity Analysis'}
          </h2>
          <p className="text-lg text-muted-foreground">Comprehensive Investment Analysis & Recommendation</p>
          <div className="flex justify-center space-x-6 text-sm text-muted-foreground">
            <span>Prepared: {new Date().toLocaleDateString()}</span>
            <span>•</span>
            <span>Status: {formData.investmentDecision || 'Under Review'}</span>
            <span>•</span>
            <span>Investment Size: {formData.investmentAmount || formData.investmentSizeRecommended || 'TBD'}</span>
          </div>
        </div>

        {/* Render each section */}
        {Object.values(INVESTMENT_MEMO_SECTIONS).map((sectionName) => {
          const sectionFields = INVESTMENT_MEMO_FIELDS.filter(
            field => field.section === sectionName && formData[field.name]
          );
          
          if (sectionFields.length === 0) return null;
          
          const getSectionIcon = (section: string) => {
            switch (section) {
              case INVESTMENT_MEMO_SECTIONS.EXECUTIVE_SUMMARY:
                return <FileText className="h-5 w-5" />;
              case INVESTMENT_MEMO_SECTIONS.INVESTMENT_THESIS:
                return <Target className="h-5 w-5" />;
              case INVESTMENT_MEMO_SECTIONS.MARKET_ANALYSIS:
                return <TrendingUp className="h-5 w-5" />;
              case INVESTMENT_MEMO_SECTIONS.FINANCIAL_ANALYSIS:
                return <BarChart3 className="h-5 w-5" />;
              case INVESTMENT_MEMO_SECTIONS.RISK_ASSESSMENT:
                return <Shield className="h-5 w-5" />;
              case INVESTMENT_MEMO_SECTIONS.TEAM_MANAGEMENT:
                return <Users className="h-5 w-5" />;
              default:
                return <FileText className="h-5 w-5" />;
            }
          };
          
          return (
            <Card key={sectionName} className="hover:shadow-lg transition-all duration-300">
              <CardHeader className="pb-4">
                <CardTitle className="text-xl font-semibold text-foreground flex items-center gap-3 border-b border-border/50 pb-3">
                  {getSectionIcon(sectionName)}
                  {sectionName}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 gap-6">
                  {sectionFields.map(field => {
                    const value = formData[field.name];
                    if (!value) return null;
                    
                    return (
                      <div 
                        key={field.name} 
                        className={`space-y-2 ${field.fullWidth ? "col-span-full" : ""} cursor-pointer hover:bg-muted/20 p-3 rounded-lg transition-colors`}
                        onClick={() => {
                          setSelectedField(field.name);
                          setOriginalFieldValue(value);
                          setActiveSection('edit');
                          setIsPanelOpen(true);
                        }}
                      >
                        <div className="flex items-center gap-2">
                          <h4 className="font-medium text-foreground">{field.label}</h4>
                          {field.isMemoSpecific && (
                            <Badge variant="secondary" className="text-xs">Memo Only</Badge>
                          )}
                          {field.isPrescreeningField && (
                            <Badge variant="outline" className="text-xs">From Prescreening</Badge>
                          )}
                        </div>
                        <div className="text-muted-foreground">
                          {field.type === 'list' && Array.isArray(value) ? (
                            <ul className="list-disc list-inside space-y-1">
                              {value.map((item, idx) => (
                                <li key={idx} className="text-sm">{item}</li>
                              ))}
                            </ul>
                          ) : field.type === 'table' && typeof value === 'object' ? (
                            <div className="text-sm">Table data (click to edit)</div>
                          ) : field.type === 'chart' && typeof value === 'object' ? (
                            <div className="text-sm">Chart data (click to edit)</div>
                          ) : field.type === 'richtext' || field.type === 'textarea' ? (
                            <div 
                              className="prose prose-sm max-w-none"
                              dangerouslySetInnerHTML={{ 
                                __html: String(value).replace(/\n/g, '<br/>') 
                              }}
                            />
                          ) : (
                            <span className="text-sm">{String(value)}</span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    );
  };

  const renderEditPanel = () => {
    const field = selectedField ? INVESTMENT_MEMO_FIELDS.find(f => f.name === selectedField) : null;
    
    if (!field) {
      return (
        <div className="p-6 text-center text-muted-foreground">
          <Edit3 className="h-12 w-12 mx-auto mb-4 opacity-50" />
          <p>Click on any field in the memo to edit it</p>
        </div>
      );
    }

    return (
      <div className="space-y-4 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold">{field.label}</h3>
            <p className="text-sm text-muted-foreground">{field.section}</p>
          </div>
        </div>

        {field.tooltip && (
          <p className="text-xs text-muted-foreground p-3 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
            {field.tooltip}
          </p>
        )}

        <div className="space-y-4">
          {/* Field Type Indicator */}
          <div className="flex items-center space-x-2">
            <Badge variant="outline" className="text-xs">
              {field.type || 'text'}
            </Badge>
            {field.isMemoSpecific && (
              <Badge variant="secondary" className="text-xs">Investment Memo Specific</Badge>
            )}
            {field.isPrescreeningField && (
              <Badge variant="outline" className="text-xs">From Prescreening</Badge>
            )}
          </div>

          {/* Dynamic field rendering based on type */}
          {field.type === 'richtext' ? (
            <RichTextEditor
              content={formData[field.name] || ''}
              onChange={(value) => handleFieldChange(field.name, value)}
              placeholder={`Enter ${field.label.toLowerCase()}...`}
            />
          ) : field.type === 'textarea' ? (
            <Textarea
              value={formData[field.name] || ''}
              onChange={(e) => handleFieldChange(field.name, e.target.value)}
              rows={6}
              placeholder={`Enter ${field.label.toLowerCase()}...`}
            />
          ) : field.type === 'list' ? (
            <ListEditor
              value={formData[field.name] || []}
              onChange={(value) => handleFieldChange(field.name, value)}
              placeholder="Add item..."
            />
          ) : field.type === 'table' ? (
            <TableEditor
              value={formData[field.name] || { headers: [], rows: [] }}
              onChange={(value) => handleFieldChange(field.name, value)}
            />
          ) : field.type === 'chart' ? (
            <ChartEditor
              value={formData[field.name] || { type: 'bar', data: [], labels: [] }}
              onChange={(value) => handleFieldChange(field.name, value)}
            />
          ) : field.type === 'select' ? (
            <Select 
              value={formData[field.name] || ''} 
              onValueChange={(value) => handleFieldChange(field.name, value)}
            >
              <SelectTrigger>
                <SelectValue placeholder={`Select ${field.label.toLowerCase()}`} />
              </SelectTrigger>
              <SelectContent>
                {field.options?.map(option => (
                  <SelectItem key={option} value={option}>{option}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          ) : field.type === 'currency' ? (
            <Input
              type="text"
              value={formData[field.name] || ''}
              onChange={(e) => handleFieldChange(field.name, e.target.value)}
              placeholder="$0.00"
            />
          ) : field.type === 'number' ? (
            <Input
              type="number"
              value={formData[field.name] || ''}
              onChange={(e) => handleFieldChange(field.name, parseFloat(e.target.value) || '')}
              placeholder="0"
            />
          ) : (
            <Input
              type="text"
              value={formData[field.name] || ''}
              onChange={(e) => handleFieldChange(field.name, e.target.value)}
              placeholder={`Enter ${field.label.toLowerCase()}...`}
            />
          )}

          <div className="flex gap-2">
            <Button
              size="sm"
              variant="outline"
              onClick={() => {
                setShowAIPrompt(true);
              }}
              disabled={isProcessing}
            >
              <Wand2 className="h-3 w-3 mr-1" />
              AI Enhance
            </Button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="h-screen flex bg-background">
      {/* Main Content */}
      <div className={`flex-1 transition-all duration-300 ${isPanelOpen ? 'mr-96' : 'mr-0'}`}>
        <div className="h-full overflow-auto p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" onClick={onCancel}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
              <div>
                <h1 className="text-2xl font-bold">Investment Memo</h1>
                <p className="text-muted-foreground">
                  Comprehensive investment analysis and recommendation
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <Button variant="outline" onClick={handleSave}>
                <Save className="h-4 w-4 mr-2" />
                Save
              </Button>
              <Button
                variant="outline"
                onClick={() => setIsPanelOpen(!isPanelOpen)}
              >
                <Settings className="h-4 w-4 mr-2" />
                {isPanelOpen ? 'Hide Panel' : 'Show Panel'}
              </Button>
            </div>
          </div>

          {/* Report Preview */}
          {renderReportPreview()}
        </div>
      </div>

      {/* Side Panel */}
      {isPanelOpen && (
        <div className="w-96 bg-muted/30 border-l border-border h-full flex flex-col">
          {/* Panel Header */}
          <div className="p-4 border-b border-border">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">Investment Memo Editor</h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsPanelOpen(false)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Panel Content */}
          <div className="flex-1 overflow-auto">
            {renderEditPanel()}
          </div>
        </div>
      )}

      {/* AI Enhancement Dialog - Same as prescreening but with memo-specific prompts */}
      <Dialog open={showAIPrompt} onOpenChange={(open) => {
        setShowAIPrompt(open);
        if (!open) {
          setAiPrompt('');
          setUploadedDocuments([]);
          setAiEnhancementPreview('');
          setShowPreview(false);
        }
      }}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2">
              <Sparkles className="h-5 w-5" />
              <span>
                {selectedField ? `Enhance ${INVESTMENT_MEMO_FIELDS.find(f => f.name === selectedField)?.label}` : 'Enhance Investment Memo'}
              </span>
            </DialogTitle>
          </DialogHeader>
          
          <div className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="aiPrompt">Enhancement Instructions</Label>
              <Textarea
                id="aiPrompt"
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                placeholder="Describe how you'd like to enhance this section..."
                rows={4}
                className="resize-none"
              />
            </div>

            {showPreview && (
              <div className="space-y-2">
                <Label>AI Enhancement Preview:</Label>
                <div className="p-4 bg-muted rounded-lg max-h-40 overflow-y-auto">
                  <p className="text-sm whitespace-pre-wrap">{aiEnhancementPreview}</p>
                </div>
              </div>
            )}

            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setShowAIPrompt(false)}>
                Cancel
              </Button>
              {!showPreview ? (
                <Button onClick={handleAIGenerate} disabled={isProcessing}>
                  {isProcessing ? (
                    <>
                      <Sparkles className="h-4 w-4 mr-2 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Wand2 className="h-4 w-4 mr-2" />
                      Generate Enhancement
                    </>
                  )}
                </Button>
              ) : (
                <Button onClick={handleApplyEnhancement}>
                  <Check className="h-4 w-4 mr-2" />
                  Apply Enhancement
                </Button>
              )}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};