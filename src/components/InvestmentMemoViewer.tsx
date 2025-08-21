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
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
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
  Zap,
  Shield,
  Check,
  TrendingUp,
  Target,
  Users,
  PieChart,
  BarChart3,
  FileCheck,
  User,
  Clock,
  CheckCircle,
  Circle
} from 'lucide-react';
import { INVESTMENT_MEMO_FIELDS, INVESTMENT_MEMO_SECTIONS, InvestmentMemoFieldConfig } from '@/config/investmentMemoFields';
import { OpportunityFormData } from '@/types/opportunity';

interface InvestmentMemoViewerProps {
  initialData?: Partial<OpportunityFormData>;
  onSave: (data: any) => Promise<void>;
  onCancel: () => void;
  onCreateOpportunity?: (data: OpportunityFormData) => Promise<void>;
}

interface Question {
  id: string;
  text: string;
  category: string;
  priority: 'high' | 'medium' | 'low';
  answered: boolean;
}

export const InvestmentMemoViewer: React.FC<InvestmentMemoViewerProps> = ({
  initialData = {},
  onSave,
  onCancel,
  onCreateOpportunity
}) => {
  const { toast } = useToast();
  const [formData, setFormData] = useState<any>(() => ({
    // Comprehensive investment memo data
    opportunityName: 'TechCorp Solutions',
    sector: 'Technology',
    geography: 'North America',
    investmentAmount: '$45M',
    assetClass: 'Private Equity',
    
    // Executive Summary
    executiveSummary: `TechCorp Solutions represents a compelling investment opportunity in the rapidly growing enterprise software sector. The company has established itself as a market leader with a comprehensive SaaS platform serving Fortune 500 enterprises.

Key Investment Highlights:
• Market-leading position with 35% market share in core segment
• Strong financial performance with 40% EBITDA margins
• Experienced management team with proven track record
• Clear expansion opportunities in adjacent markets
• Attractive valuation at 8.5x EBITDA

Investment Recommendation: We recommend proceeding with the $45M investment at the proposed valuation, subject to satisfactory completion of due diligence.`,

    // Investment Thesis  
    investmentThesis: `Core Investment Thesis:

1. Market Leadership: TechCorp has achieved dominant market position through superior technology platform and strong customer relationships. The company's solutions are mission-critical for enterprise customers, resulting in high switching costs and customer loyalty.

2. Scalable Business Model: SaaS-based model provides predictable recurring revenue with strong unit economics. 85% of revenue is recurring with industry-leading retention rates above 95%.

3. Growth Opportunities: Multiple expansion vectors including international markets, adjacent product categories, and strategic acquisitions. Total addressable market expected to grow at 15% CAGR.

4. Strong Management: Proven leadership team with relevant industry experience and successful track record of value creation.

5. Exit Pathway: Multiple exit options including strategic sale to larger technology companies or IPO in 3-5 year timeframe.`,

    // Market Analysis
    marketSizeOverview: `Market Size & Growth Analysis:

Total Addressable Market (TAM): $25B globally
Serviceable Addressable Market (SAM): $8.5B in target regions
Serviceable Obtainable Market (SOM): $1.2B based on current capabilities

Market Growth Drivers:
• Digital transformation initiatives across enterprises
• Increasing regulatory compliance requirements
• Growing demand for data analytics and insights
• Shift from on-premise to cloud-based solutions

The market is expected to grow at 15% CAGR over the next 5 years, driven by increasing enterprise adoption of cloud technologies and data-driven decision making.`,

    competitiveLandscape: `Competitive Landscape:

Market Structure:
• Fragmented market with no single dominant player controlling >40% share
• Mix of established enterprise software companies and emerging technology startups
• Barriers to entry include significant R&D investment, customer acquisition costs, and regulatory compliance

Key Competitors:
1. Enterprise Software Inc. - 25% market share, legacy technology platform
2. CloudTech Solutions - 20% market share, strong in SMB segment  
3. DataAnalytics Corp - 15% market share, focused on analytics vertical

Competitive Advantages:
• Superior technology platform with advanced AI/ML capabilities
• Comprehensive product suite vs. point solutions
• Strong customer relationships and high Net Promoter Score (72)
• Cost leadership through operational efficiency`,

    // Financial Analysis
    financialSummary: `Financial Performance Summary:

Revenue Growth:
• 2021: $85M (+28% YoY)
• 2022: $110M (+29% YoY) 
• 2023: $145M (+32% YoY)
• 2024E: $185M (+28% YoY)

Profitability:
• Gross Margin: 82% (industry-leading)
• EBITDA Margin: 40% (best-in-class)
• Free Cash Flow Margin: 35%

Key Metrics:
• Annual Recurring Revenue: $125M (85% of total revenue)
• Customer Acquisition Cost: $8,500
• Customer Lifetime Value: $85,000
• Payback Period: 11 months
• Net Revenue Retention: 115%`,

    riskAssessment: `Risk Assessment & Mitigation:

High Risk Factors:
• Technology Disruption: Rapid evolution of AI/ML could impact competitive position
• Key Customer Concentration: Top 10 customers represent 45% of revenue
• Regulatory Changes: Evolving data privacy regulations could impact operations

Medium Risk Factors:
• Competition: Well-funded competitors entering market
• Talent Retention: High demand for technical talent in market
• Economic Sensitivity: Enterprise spending could decline in recession

Mitigation Strategies:
• Continuous R&D investment (15% of revenue)
• Customer diversification strategy to reduce concentration
• Strong compliance framework and legal oversight
• Competitive compensation and equity programs
• Focus on mission-critical use cases with high switching costs`,

    managementTeam: `Management Team Assessment:

CEO - John Smith (8 years tenure):
• Former VP of Product at major enterprise software company
• 15+ years experience in enterprise software industry  
• Successfully scaled previous company from $10M to $500M revenue
• Strong track record of product innovation and team building

CFO - Sarah Johnson (3 years tenure):
• Former Finance Director at public SaaS company
• CPA with investment banking background
• Led successful Series B fundraising and profitability initiatives

CTO - Mike Chen (10 years tenure):
• Co-founder and technical architect of core platform
• PhD in Computer Science from Stanford
• 20+ patents in data analytics and machine learning

Overall Assessment: Exceptional management team with complementary skills, relevant experience, and strong execution track record. Team is well-positioned to execute growth strategy and drive value creation.`,

    investmentStructure: `Investment Structure:

Investment Amount: $45M
Valuation: $225M pre-money, $270M post-money
Ownership: 16.7% fully diluted
Security Type: Series C Preferred Stock

Terms:
• 8% non-cumulative dividend preference
• 1x liquidation preference, non-participating
• Anti-dilution protection (weighted average narrow-based)
• Standard drag-along and tag-along rights
• Board representation: 2 of 7 seats

Use of Proceeds:
• Sales & Marketing (50%): $22.5M - Geographic expansion and customer acquisition
• Product Development (30%): $13.5M - R&D and platform enhancements  
• Working Capital (15%): $6.75M - General corporate purposes
• Strategic Acquisitions (5%): $2.25M - Opportunistic acquisitions`,

    exitStrategy: `Exit Strategy & Valuation:

Exit Timeline: 3-5 years
Target Returns: 3-5x multiple, 25-35% IRR

Strategic Exit Options:
1. Strategic Acquisition by Large Technology Company
   • Potential acquirers: Microsoft, Oracle, Salesforce, SAP
   • Valuation multiple: 12-15x revenue
   • Strategic value for platform integration

2. Financial Sponsor Exit  
   • Sale to larger private equity firm
   • Valuation multiple: 10-12x EBITDA
   • Continued growth trajectory under new ownership

3. Initial Public Offering
   • Public market comparable trading at 8-12x revenue
   • Requires scale of $200M+ annual revenue
   • Strong public market appetite for profitable SaaS companies

Base Case Projection: $300M revenue in Year 5, 10x revenue multiple = $3B valuation
Projected Exit Value: $500M (16.7% ownership)
Projected Returns: 11x multiple, 62% IRR`,

    recommendations: `Investment Committee Recommendations:

RECOMMEND TO PROCEED with $45M investment subject to:

Conditions Precedent:
1. Satisfactory completion of financial, legal, and technical due diligence
2. Management reference checks and background verification
3. Customer reference calls and market validation
4. Technology architecture review and security assessment
5. Negotiation of definitive investment agreements

Key Focus Areas for Due Diligence:
• Customer concentration and churn analysis
• Technology scalability and security framework  
• Competitive positioning and differentiation
• Management team depth and succession planning
• Financial projections validation and scenario analysis

Investment Rationale: TechCorp represents an exceptional opportunity to invest in a market-leading technology company with strong fundamentals, experienced management, and clear growth trajectory. The investment aligns with our portfolio strategy and provides attractive risk-adjusted returns.

Next Steps:
1. Execute Letter of Intent (LOI) - Target: 1 week
2. Commence due diligence process - Duration: 6-8 weeks  
3. Investment Committee final approval - Target: 10 weeks
4. Closing and funding - Target: 12 weeks`,

    ...initialData
  }));
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<'edit' | 'questions' | 'comments'>('edit');
  const [selectedField, setSelectedField] = useState<string | null>(null);
  const [originalFieldValue, setOriginalFieldValue] = useState<any>(null);
  const [isAICopilotOpen, setIsAICopilotOpen] = useState(false);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [comments, setComments] = useState<Record<string, Comment[]>>({});
  const [selectedCommentSection, setSelectedCommentSection] = useState<string | null>(null);

  
  // Initialize with sample comment
  React.useEffect(() => {
    setComments({
      'Executive Summary': [
        {
          id: '1',
          text: 'Investment memo comment',
          author: 'Current User',
          timestamp: new Date('2025-08-21T21:24:00'),
          resolved: false,
          sectionName: 'Executive Summary',
          fieldName: 'executiveSummary'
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
        description: "Investment memo saved successfully",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to save investment memo",
        variant: "destructive",
      });
    }
  };

  const renderReportPreview = () => {
    return (
      <div className="space-y-8 max-w-6xl mx-auto">
        {/* Investment Memo Header */}
        <div className="text-center space-y-4 p-8 bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-blue-950/20 dark:to-indigo-900/20 rounded-lg border">
          <div className="flex items-center justify-center gap-3 mb-4">
            <FileCheck className="h-8 w-8 text-primary" />
            <h1 className="text-3xl font-bold text-foreground">
              Investment Memo
            </h1>
          </div>
          <h2 className="text-2xl font-semibold text-foreground">
            {formData.opportunityName || 'TechCorp Solutions'}
          </h2>
          <p className="text-lg text-muted-foreground">Comprehensive Investment Analysis & Recommendation</p>
          <div className="flex justify-center space-x-6 text-sm text-muted-foreground">
            <span>Prepared: {new Date().toLocaleDateString()}</span>
            <span>•</span>
            <span>Status: {formData.investmentDecision || 'Under Review'}</span>
            <span>•</span>
            <span>Investment Size: {formData.investmentAmount || formData.investmentSizeRecommended || '$45M'}</span>
          </div>
        </div>

        {/* Render each section with full content */}
        {renderMemoSections()}
      </div>
    );
  };

  const renderMemoSections = () => {
    const sections = [
      {
        title: 'Executive Summary',
        icon: <FileText className="h-5 w-5" />,
        fields: [
          { key: 'executiveSummary', label: 'Executive Summary', type: 'richtext' },
          { key: 'investmentDecision', label: 'Investment Decision', type: 'text' },
          { key: 'investmentAmount', label: 'Investment Amount', type: 'text' }
        ]
      },
      {
        title: 'Investment Thesis & Strategy',
        icon: <Target className="h-5 w-5" />,
        fields: [
          { key: 'investmentThesis', label: 'Core Investment Thesis', type: 'richtext' }
        ]
      },
      {
        title: 'Market Analysis',
        icon: <TrendingUp className="h-5 w-5" />,
        fields: [
          { key: 'marketSizeOverview', label: 'Market Size & Growth Analysis', type: 'richtext' },
          { key: 'competitiveLandscape', label: 'Competitive Landscape', type: 'richtext' }
        ]
      },
      {
        title: 'Financial Analysis',
        icon: <BarChart3 className="h-5 w-5" />,
        fields: [
          { key: 'financialSummary', label: 'Financial Performance Summary', type: 'richtext' }
        ]
      },
      {
        title: 'Risk Assessment',
        icon: <Shield className="h-5 w-5" />,
        fields: [
          { key: 'riskAssessment', label: 'Risk Assessment & Mitigation', type: 'richtext' }
        ]
      },
      {
        title: 'Management Team',
        icon: <Users className="h-5 w-5" />,
        fields: [
          { key: 'managementTeam', label: 'Management Team Assessment', type: 'richtext' }
        ]
      },
      {
        title: 'Investment Structure',
        icon: <PieChart className="h-5 w-5" />,
        fields: [
          { key: 'investmentStructure', label: 'Investment Structure & Terms', type: 'richtext' }
        ]
      },
      {
        title: 'Exit Strategy',
        icon: <Target className="h-5 w-5" />,
        fields: [
          { key: 'exitStrategy', label: 'Exit Strategy & Valuation', type: 'richtext' }
        ]
      },
      {
        title: 'Recommendations',
        icon: <CheckCircle className="h-5 w-5" />,
        fields: [
          { key: 'recommendations', label: 'Investment Committee Recommendations', type: 'richtext' }
        ]
      }
    ];

    return (
      <div className="space-y-8">
        {sections.map((section, index) => (
          <Card key={index} className="hover:shadow-lg transition-all duration-300">
            <CardHeader className="pb-4">
              <CardTitle className="text-xl font-semibold text-foreground flex items-center gap-3 border-b border-border/50 pb-3">
                {section.icon}
                {section.title}
                {getUnresolvedCommentCount(section.title) > 0 && (
                  <Badge variant="destructive" className="ml-auto">
                    {getUnresolvedCommentCount(section.title)} comments
                  </Badge>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {section.fields.map((field) => {
                const value = formData[field.key];
                if (!value) return null;
                
                return (
                  <div 
                    key={field.key} 
                    className="space-y-2 cursor-pointer hover:bg-muted/20 p-4 rounded-lg transition-colors border border-transparent hover:border-border/50"
                    onClick={() => {
                      setSelectedField(field.key);
                      setOriginalFieldValue(value);
                      setActiveSection('edit');
                      setIsPanelOpen(true);
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium text-foreground flex items-center gap-2">
                        <Edit3 className="h-3 w-3 opacity-50" />
                        {field.label}
                      </h4>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedCommentSection(section.title);
                          setSelectedField(field.key);
                          setActiveSection('comments');
                          setIsPanelOpen(true);
                        }}
                      >
                        <MessageSquare className="h-3 w-3" />
                        {getCommentCount(section.title) > 0 && (
                          <span className="ml-1 text-xs">{getCommentCount(section.title)}</span>
                        )}
                      </Button>
                    </div>
                    <div className="text-muted-foreground">
                      {field.type === 'richtext' ? (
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
            </CardContent>
          </Card>
        ))}
      </div>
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

    const field = INVESTMENT_MEMO_FIELDS.find(f => f.name === selectedField);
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