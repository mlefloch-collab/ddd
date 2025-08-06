import React, { useState, useEffect, useRef } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  X,
  FileText,
  Edit,
  Users,
  Send,
  Save,
  Target,
  TrendingUp,
  DollarSign,
  Shield,
  Briefcase,
  BarChart3,
  AlertTriangle,
  CheckCircle2,
  Bot,
  Wand2,
  Building2,
  Lightbulb,
  Award,
  PieChart,
  LineChart,
  Eye,
  Database,
  ChevronLeft,
  ChevronRight,
  Plus,
  Table,
  BarChart,
  Zap,
  FileCheck,
  Clock,
  HelpCircle
} from 'lucide-react';
import { toast } from 'sonner';
import { Canvas as FabricCanvas, Rect, Circle, Textbox } from 'fabric';
import { MemoSectionRefiner } from '@/components/ui/memo-section-refiner';
import { VisualCreator } from '@/components/ui/visual-creator';
import { MemoPreview } from '@/components/ui/memo-preview';

interface InvestmentMemoWizardProps {
  isOpen: boolean;
  onClose: () => void;
  opportunityId: string;
  opportunityName: string;
}

interface MemoData {
  keyInvestmentTerms: string;
  investmentOverview: string;
  assetManager: string;
  marketCompetition: string;
  foundersManagement: string;
  uspDifferentiator: string;
  productMarketFit: string;
  swotAnalysis: string;
  keyMerits: string;
  keyRisks: string;
  financials: string;
  businessPlan: string;
  valuation: string;
  metrics: string;
  investmentDecision: string;
  sources: Record<string, string>;
  missingData?: string[];
}

export function InvestmentMemoWizard({ isOpen, onClose, opportunityId, opportunityName }: InvestmentMemoWizardProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedReviewers, setSelectedReviewers] = useState<string[]>([]);
  const [reviewComments, setReviewComments] = useState('');
  const [selectedSection, setSelectedSection] = useState('');
  const [isCollecting, setIsCollecting] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [fabricCanvas, setFabricCanvas] = useState<FabricCanvas | null>(null);
  
  const steps = [
    { id: 'content', title: 'Review & Edit', icon: <Edit className="h-4 w-4" /> },
    { id: 'visual', title: 'Visual Creation', icon: <Eye className="h-4 w-4" /> },
    { id: 'data', title: 'Data Collection', icon: <Database className="h-4 w-4" /> },
    { id: 'view', title: 'View & Final Edits', icon: <FileText className="h-4 w-4" /> },
    { id: 'approval', title: 'Submit for Approval', icon: <Send className="h-4 w-4" /> }
  ];
  
  // Auto-generated memo data with sources (following sniff test pattern)
  const [memoData, setMemoData] = useState<MemoData>({
    keyInvestmentTerms: `Investment Amount: €25M for 35% equity stake (€71M pre-money valuation). Structure: Series B Preferred Shares with 1x non-participating liquidation preference. Board composition: 2 of 5 seats, standard protective provisions, anti-dilution protection. Investment horizon: 5-7 years targeting strategic exit or IPO. Expected IRR: 25-30% based on comparable transactions and growth projections.`,
    
    assetManager: `Nordic Capital Partners is the lead investor, a €2.5B healthcare-focused fund with 15+ years of sector expertise. Investment team led by Partner Sarah Lindqvist (former McKinsey healthcare practice) and Principal Erik Andersen (ex-Johnson & Johnson Digital). Strong track record with 8 healthcare technology exits averaging 3.2x returns. Co-investors include existing investor Northzone and strategic partner Telenor Health. Management team retains 45% ownership post-investment with expanded option pool.`,
    
    investmentOverview: `Nordic Digital Health Solutions operates a B2B SaaS platform for healthcare workflow optimization across the Nordic region. The company has achieved 65% market share in its core markets with €45M ARR growing at 35% annually. Business model based on annual subscriptions with 95% customer retention rate. Expansion strategy focuses on Central European markets and AI-enhanced product capabilities. Strong unit economics with improving EBITDA margins from 15% to 25% over two years.`,
    
    marketCompetition: `European digital health market valued at €15B+ with projected 12-15% CAGR through 2030. Nordic Digital Health competes in the workflow optimization segment (25% of total market). Key competitors include Epic Systems (enterprise focus), emerging SaaS providers, and regional players. Competitive advantages: regional market knowledge, regulatory compliance expertise, deep healthcare provider relationships, and specialized Nordic language support. Market drivers include regulatory digitization mandates and post-pandemic acceleration.`,
    
    foundersManagement: `CEO Anna Lindberg (15+ years digital health, 2 previous exits), CTO Erik Hansen (45-person engineering team, strong retention), CFO Lars Nielsen (former Big 4, healthcare IPO experience). Board includes industry veterans from Philips Healthcare and regional healthcare systems. Management team holds significant equity stakes ensuring alignment. Strong governance with independent board members and established advisory board including former health ministry officials.`,
    
    uspDifferentiator: `Unique value proposition: Only platform offering full Nordic language support with local regulatory compliance built-in. Proprietary workflow engine reduces administrative burden by 40% based on customer studies. Deep integration with Nordic healthcare systems and government databases. White-label partnerships with major healthcare providers creating switching costs. AI-powered analytics providing population health insights unavailable from competitors.`,
    
    productMarketFit: `Strong product-market fit evidenced by 95% customer retention, 130% net revenue retention, and 65% market share in core Nordic markets. Customer base includes 85% of major healthcare providers in target regions. Average customer relationship duration of 4.2 years with expanding use cases. NPS score of 72 indicating strong customer satisfaction. Organic growth through word-of-mouth referrals represents 40% of new customer acquisition.`,
    
    swotAnalysis: `STRENGTHS: Market-leading position (65% market share), strong customer retention (95%), proprietary technology with regulatory compliance, experienced management team with proven exits. WEAKNESSES: Limited geographic presence, dependency on Nordic markets, currency exposure to NOK/SEK. OPPORTUNITIES: European expansion (€15B+ market), AI integration, strategic partnerships, consolidation potential. THREATS: Big Tech entry, regulatory changes, competitive pricing pressure, economic downturn impact on healthcare spending.`,
    
    keyMerits: `1. MARKET LEADERSHIP: Dominant 65% market share in Nordic healthcare workflow optimization with sustainable competitive advantages. 2. STRONG FINANCIALS: €45M ARR growing 35% annually with improving EBITDA margins from 15% to 25%. 3. PROVEN TEAM: Management with 2 previous successful exits and deep healthcare domain expertise. 4. EXPANSION READY: Clear path to €15B+ European market with localized product strategy. 5. DEFENSIVE MOATS: Regulatory compliance, language localization, and deep system integrations create high switching costs.`,
    
    keyRisks: `1. CUSTOMER CONCENTRATION: Top 3 clients represent 45% of revenue creating vulnerability to churn. 2. GEOGRAPHIC DEPENDENCY: Heavy reliance on Nordic markets limits diversification. 3. COMPETITIVE PRESSURE: Big Tech companies entering healthcare technology with greater resources. 4. REGULATORY RISK: Changes in healthcare data privacy regulations could require significant compliance investments. 5. CURRENCY EXPOSURE: NOK/SEK fluctuations affecting financial performance and valuation multiples.`,
    
    financials: `€45M ARR with 35% YoY growth, improving to 25% EBITDA margins. Revenue composition: 70% recurring subscriptions, 20% professional services, 10% data analytics. Gross margins of 85% with strong unit economics. Customer acquisition cost of €15K with lifetime value of €180K (12:1 ratio). Negative net working capital due to annual billing. Cash flow positive with €8M cash generation annually. Financial projections show path to €100M ARR within 3 years.`,
    
    businessPlan: `Use of proceeds: Market expansion (40% - €10M), Product development including AI capabilities (35% - €8.75M), Team scaling primarily engineering and sales (20% - €5M), Working capital (5% - €1.25M). Expansion strategy targets Germany, Netherlands, and Austria with localized product variants. Product roadmap includes predictive analytics, mobile applications, and API ecosystem. Hiring plan adds 50 employees over 18 months focused on engineering and international sales.`,
    
    valuation: `€71M pre-money valuation based on 8x ARR multiple, aligned with comparable SaaS transactions in healthcare technology. Valuation benchmarks: Public comparables trading at 6-12x ARR, recent private transactions at 7-10x ARR for similar growth profiles. Premium justified by market position, growth rate, and expansion opportunity. Discount applied for market size and liquidity considerations. Multiple exit scenarios support valuation including strategic acquisition by larger healthcare technology companies or potential IPO path.`,
    
    metrics: `Key Performance Indicators: ARR €45M (35% growth), Customer count 180 (25% growth), ARPU €250K (8% growth), Churn rate 5% annually, Gross revenue retention 95%, Net revenue retention 130%, CAC €15K, LTV €180K, LTV/CAC ratio 12:1, Gross margin 85%, EBITDA margin 25%, Cash conversion 95%. Market metrics: 65% market share in Nordic region, 15% penetration in target expansion markets.`,
    
    investmentDecision: `RECOMMEND INVESTMENT - Strong risk-adjusted return opportunity with clear value creation path. Investment thesis supported by market position, financial performance, and expansion potential. Management team demonstrates execution capability with proven track record. Market dynamics favor continued growth with regulatory tailwinds. Risk factors manageable with appropriate mitigation strategies. Expected returns align with fund objectives. Recommend proceeding with term sheet and comprehensive due diligence process.`,
    
    sources: {
      keyInvestmentTerms: 'Term Sheet Template.docx, Valuation Analysis.xlsx, Legal Documents.pdf',
      assetManager: 'Fund Overview.pdf, Team Bios.pdf, Portfolio Performance.xlsx',
      investmentOverview: 'Company Overview.pptx, Business Model Analysis.pdf, Financial Statements.pdf',
      marketCompetition: 'Market Research Report.pdf, Competitive Analysis.xlsx, Industry Reports.pdf',
      foundersManagement: 'Management Bios.pdf, Reference Call Notes.docx, Board Materials.pdf',
      uspDifferentiator: 'Product Demo.mp4, Customer Case Studies.pdf, Feature Comparison.xlsx',
      productMarketFit: 'Customer Survey Results.pdf, Retention Analysis.xlsx, NPS Reports.pdf',
      swotAnalysis: 'SWOT Analysis.xlsx, Strategic Assessment.pdf, Market Position.docx',
      keyMerits: 'Investment Highlights.pdf, Competitive Advantages.docx, Success Factors.xlsx',
      keyRisks: 'Risk Assessment Matrix.xlsx, Legal Due Diligence Report.pdf, Market Risks.pdf',
      financials: 'Financial Statements Q1-Q3 2024.pdf, Financial Model.xlsx, Audit Reports.pdf',
      businessPlan: 'Business Plan 2025-2027.pdf, Use of Proceeds.docx, Hiring Plan.xlsx',
      valuation: 'Valuation Analysis.xlsx, Comparable Transactions.pdf, Public Comps.xlsx',
      metrics: 'KPI Dashboard.xlsx, Performance Reports.pdf, Cohort Analysis.xlsx',
      investmentDecision: 'All source documents, Investment Committee Guidelines.pdf, Risk Assessment.pdf'
    }
  });

  // Initialize Fabric.js canvas
  useEffect(() => {
    if (!canvasRef.current || currentStep !== 1) return;

    const canvas = new FabricCanvas(canvasRef.current, {
      width: 600,
      height: 400,
      backgroundColor: '#ffffff',
    });

    setFabricCanvas(canvas);

    return () => {
      canvas.dispose();
    };
  }, [currentStep]);

  const handleFieldChange = (field: keyof Omit<MemoData, 'sources'>, value: string) => {
    setMemoData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleAIRefinement = (field: keyof Omit<MemoData, 'sources'>) => {
    toast.success(`AI assistant is refining the ${field.replace(/([A-Z])/g, ' $1').toLowerCase()}...`);
    // AI refinement logic would go here
  };

  const handleSubmitForReview = () => {
    if (selectedReviewers.length === 0) {
      toast.error('Please select at least one reviewer');
      return;
    }
    
    toast.success(`Investment memo submitted for review to ${selectedReviewers.join(', ')}`);
    console.log('Submitted for review:', {
      memo: memoData,
      reviewers: selectedReviewers,
      comments: reviewComments
    });
    onClose();
  };

  const mockReviewers = [
    'Sarah Johnson - Investment Partner',
    'Michael Chen - Senior Associate', 
    'Emma Wilson - Investment Director',
    'David Kumar - Managing Partner'
  ];

  const renderField = (
    title: string,
    field: keyof Omit<MemoData, 'sources' | 'missingData'>,
    icon: React.ReactNode,
    placeholder: string
  ) => (
    <Card className="mb-6">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center text-lg">
          {icon}
          <span className="ml-2">{title}</span>
          <Badge variant="secondary" className="ml-auto text-xs">
            Auto-generated
          </Badge>
        </CardTitle>
        {memoData.sources[field] && (
          <p className="text-sm text-muted-foreground">
            <strong>Sources:</strong> {memoData.sources[field]}
          </p>
        )}
      </CardHeader>
      <CardContent>
        <MemoSectionRefiner
          content={memoData[field]}
          onContentChange={(newContent) => handleFieldChange(field, newContent)}
          sectionName={title}
        />
      </CardContent>
    </Card>
  );

  const handleDataCollection = async () => {
    setIsCollecting(true);
    toast.success('Starting AI-powered data collection...');
    
    // Simulate AI data collection process similar to MemoWizard
    setTimeout(() => {
      const missingDataItems = [
        'Updated customer retention metrics for Q4 2024',
        'Detailed competitive pricing analysis',
        'Management team background verification',
        'Latest regulatory compliance status',
        'Partnership agreement details with Telenor Health'
      ];
      
      setMemoData(prev => ({
        ...prev,
        missingData: missingDataItems
      }));
      
      setIsCollecting(false);
      toast.success('Data collection analysis complete! Review missing information identified.');
    }, 3000);
  };

  const identifyMissingData = () => {
    toast.success('AI is analyzing memo sections for missing data...');
    const newMissingData = [
      'Customer acquisition cost breakdown by channel',
      'Team equity distribution details',
      'Intellectual property portfolio status',
      'Key customer contract terms and renewal dates'
    ];
    
    setMemoData(prev => ({
      ...prev,
      missingData: [...(prev.missingData || []), ...newMissingData]
    }));
  };

  const fillMissingDataManually = (item: string, value: string) => {
    setMemoData(prev => ({
      ...prev,
      missingData: (prev.missingData || []).filter(data => data !== item)
    }));
    toast.success('Missing data item marked as complete');
  };

  const handleCreateTable = () => {
    if (!fabricCanvas || !selectedSection) return;
    
    const table = new Textbox(`${selectedSection} Data Table\n\nMetric | Value | Growth\n---------|--------|--------\nARR | €45M | 35%\nCustomers | 180 | 25%`, {
      left: 50,
      top: 50,
      width: 300,
      fontSize: 12,
      fontFamily: 'monospace',
      fill: '#000000',
      backgroundColor: '#f8f9fa'
    });
    
    fabricCanvas.add(table);
    toast.success(`Table added for ${selectedSection}`);
  };

  const handleCreateChart = () => {
    if (!fabricCanvas || !selectedSection) return;
    
    // Create a simple bar chart representation
    const chartBg = new Rect({
      left: 50,
      top: 50,
      width: 300,
      height: 200,
      fill: '#f8f9fa',
      stroke: '#e9ecef',
      strokeWidth: 1
    });
    
    const bar1 = new Rect({
      left: 80,
      top: 150,
      width: 40,
      height: 80,
      fill: '#3b82f6'
    });
    
    const bar2 = new Rect({
      left: 140,
      top: 120,
      width: 40,
      height: 110,
      fill: '#10b981'
    });
    
    const bar3 = new Rect({
      left: 200,
      top: 100,
      width: 40,
      height: 130,
      fill: '#8b5cf6'
    });
    
    const title = new Textbox(`${selectedSection} Chart`, {
      left: 50,
      top: 20,
      width: 300,
      fontSize: 14,
      fontWeight: 'bold',
      textAlign: 'center',
      fill: '#374151'
    });
    
    fabricCanvas.add(chartBg, bar1, bar2, bar3, title);
    toast.success(`Chart added for ${selectedSection}`);
  };

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const progressPercentage = ((currentStep + 1) / steps.length) * 100;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-5xl max-h-[90vh] flex flex-col">
        <DialogHeader className="flex-shrink-0">
          <div className="flex items-center justify-between">
            <DialogTitle className="text-xl flex items-center">
              <FileText className="h-6 w-6 mr-2 text-blue-600" />
              IC Investment Memo - {opportunityName}
            </DialogTitle>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>
          
          <div className="space-y-4 pt-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-muted-foreground">
                Step {currentStep + 1} of {steps.length}: {steps[currentStep].title}
              </span>
              <span className="text-sm text-muted-foreground">{Math.round(progressPercentage)}% Complete</span>
            </div>
            
            <Progress value={progressPercentage} className="w-full" />
            
            <div className="flex items-center justify-between">
              <div className="flex space-x-4">
                {steps.map((step, index) => (
                  <div
                    key={step.id}
                    className={`flex items-center space-x-2 px-3 py-1 rounded-full text-xs ${
                      index === currentStep
                        ? 'bg-blue-100 text-blue-700'
                        : index < currentStep
                        ? 'bg-green-100 text-green-700'
                        : 'bg-gray-100 text-gray-500'
                    }`}
                  >
                    {step.icon}
                    <span>{step.title}</span>
                  </div>
                ))}
              </div>
              
              <div className="flex space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={prevStep}
                  disabled={currentStep === 0}
                >
                  <ChevronLeft className="h-4 w-4 mr-1" />
                  Previous
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={nextStep}
                  disabled={currentStep === steps.length - 1}
                >
                  Next
                  <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              </div>
            </div>
          </div>
        </DialogHeader>

        <div className="flex-1 min-h-0">
          {currentStep === 0 && (
            <ScrollArea className="h-full w-full [&>[data-radix-scroll-area-viewport]]:max-h-[60vh]">
              <div className="p-6 space-y-6">
                {renderField(
                  'Key Investment Terms',
                  'keyInvestmentTerms',
                  <Briefcase className="h-5 w-5 text-blue-600" />,
                  'Define investment amount, structure, and key terms...'
                )}

                {renderField(
                  'Asset Manager',
                  'assetManager',
                  <Building2 className="h-5 w-5 text-green-600" />,
                  'Describe the asset manager and investment team...'
                )}

                {renderField(
                  'Investment Overview',
                  'investmentOverview',
                  <Target className="h-5 w-5 text-purple-600" />,
                  'Provide overview of the investment opportunity...'
                )}

                {renderField(
                  'Market & Competition',
                  'marketCompetition',
                  <BarChart3 className="h-5 w-5 text-orange-600" />,
                  'Analyze market dynamics and competitive landscape...'
                )}

                {renderField(
                  'Founders & Management & Board',
                  'foundersManagement',
                  <Users className="h-5 w-5 text-indigo-600" />,
                  'Assess leadership team and governance structure...'
                )}

                {renderField(
                  'USP/Differentiator',
                  'uspDifferentiator',
                  <Lightbulb className="h-5 w-5 text-yellow-600" />,
                  'Identify unique value proposition and competitive advantages...'
                )}

                {renderField(
                  'Product Market Fit',
                  'productMarketFit',
                  <Award className="h-5 w-5 text-pink-600" />,
                  'Evaluate product-market fit and customer validation...'
                )}

                {renderField(
                  'SWOT Analysis',
                  'swotAnalysis',
                  <Zap className="h-5 w-5 text-blue-600" />,
                  'Analyze strengths, weaknesses, opportunities, and threats...'
                )}

                {renderField(
                  'Key Merits',
                  'keyMerits',
                  <CheckCircle2 className="h-5 w-5 text-green-600" />,
                  'Highlight key investment merits and competitive advantages...'
                )}

                {renderField(
                  'Key Risks',
                  'keyRisks',
                  <AlertTriangle className="h-5 w-5 text-red-600" />,
                  'Identify and assess key investment risks...'
                )}

                {renderField(
                  'Financials',
                  'financials',
                  <DollarSign className="h-5 w-5 text-emerald-600" />,
                  'Review financial performance and projections...'
                )}

                {renderField(
                  'Business Plan & Use of Proceeds',
                  'businessPlan',
                  <TrendingUp className="h-5 w-5 text-blue-500" />,
                  'Outline business strategy and capital allocation...'
                )}

                {renderField(
                  'Valuation',
                  'valuation',
                  <PieChart className="h-5 w-5 text-red-600" />,
                  'Provide valuation analysis and benchmarking...'
                )}

                {renderField(
                  'Metrics',
                  'metrics',
                  <LineChart className="h-5 w-5 text-teal-600" />,
                  'Present key performance indicators and metrics...'
                )}

                {renderField(
                  'Investment Decision',
                  'investmentDecision',
                  <CheckCircle2 className="h-5 w-5 text-green-600" />,
                  'Provide final investment recommendation...'
                )}
              </div>
            </ScrollArea>
          )}

          {currentStep === 1 && (
            <VisualCreator 
              canvasRef={canvasRef}
              fabricCanvas={fabricCanvas}
              setFabricCanvas={setFabricCanvas}
            />
          )}

          {currentStep === 2 && (
            <div className="p-6 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Database className="h-5 w-5 mr-2" />
                    Data Collection & Missing Information
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Identify missing data, send DDQ, and validate sources following the Generate Memo flow
                  </p>
                </CardHeader>
                <CardContent>
                  <Tabs defaultValue="missing-data" className="w-full">
                    <TabsList className="grid w-full grid-cols-3">
                      <TabsTrigger value="missing-data">Missing Data</TabsTrigger>
                      <TabsTrigger value="ddq">DDQ</TabsTrigger>
                      <TabsTrigger value="sources">Data Sources</TabsTrigger>
                    </TabsList>
                    
                    <TabsContent value="missing-data" className="space-y-6">
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <Card>
                          <CardHeader>
                            <CardTitle className="flex items-center text-base">
                              <AlertTriangle className="h-5 w-5 mr-2 text-amber-500" />
                              Missing Information
                            </CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-3">
                              {!memoData.missingData || memoData.missingData.length === 0 ? (
                                <div className="text-center py-8">
                                  <CheckCircle2 className="h-12 w-12 mx-auto mb-4 text-green-500" />
                                  <p className="text-muted-foreground">No missing data identified</p>
                                  <Button onClick={identifyMissingData} variant="outline" className="mt-4">
                                    <Bot className="h-4 w-4 mr-2" />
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
                                        <Button 
                                          size="sm" 
                                          variant="outline"
                                          onClick={() => fillMissingDataManually(item, 'Manual entry completed')}
                                          className="w-full"
                                        >
                                          Mark Complete
                                        </Button>
                                      </div>
                                    </Card>
                                  ))}
                                </>
                              )}
                            </div>
                          </CardContent>
                        </Card>

                        <Card>
                          <CardHeader>
                            <CardTitle>Data Collection Progress</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-4">
                              <div className="flex items-center justify-between">
                                <span className="text-sm">Completion Progress</span>
                                <span className="text-sm font-medium">
                                  {Math.round(((15 - (memoData.missingData?.length || 0)) / 15) * 100)}%
                                </span>
                              </div>
                              <Progress value={((15 - (memoData.missingData?.length || 0)) / 15) * 100} className="h-2" />
                              
                              <div className="space-y-2 text-sm">
                                <div className="flex justify-between">
                                  <span>Financial Data</span>
                                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                                </div>
                                <div className="flex justify-between">
                                  <span>Market Analysis</span>
                                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                                </div>
                                <div className="flex justify-between">
                                  <span>Team Information</span>
                                  {memoData.missingData?.some(item => item.includes('team')) ? 
                                    <AlertTriangle className="h-4 w-4 text-amber-500" /> : 
                                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                                  }
                                </div>
                                <div className="flex justify-between">
                                  <span>Competitive Data</span>
                                  {memoData.missingData?.some(item => item.includes('competitive')) ? 
                                    <AlertTriangle className="h-4 w-4 text-amber-500" /> : 
                                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                                  }
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                      
                      <div className="flex justify-center">
                        <Button
                          onClick={handleDataCollection}
                          disabled={isCollecting}
                          className="bg-blue-600 hover:bg-blue-700"
                        >
                          {isCollecting ? (
                            <>
                              <Bot className="h-4 w-4 mr-2 animate-spin" />
                              Analyzing Memo...
                            </>
                          ) : (
                            <>
                              <Database className="h-4 w-4 mr-2" />
                              Start AI Data Analysis
                            </>
                          )}
                        </Button>
                      </div>
                    </TabsContent>

                    <TabsContent value="ddq" className="space-y-6">
                      <Card>
                        <CardHeader>
                          <CardTitle className="flex items-center">
                            <FileCheck className="h-5 w-5 mr-2" />
                            Due Diligence Questionnaire (DDQ)
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="p-4 border rounded-lg">
                              <div className="flex items-center space-x-2 mb-2">
                                <FileCheck className="h-4 w-4 text-blue-500" />
                                <span className="font-medium text-sm">Financial DDQ</span>
                                <Badge variant="outline" className="text-xs">25 questions</Badge>
                              </div>
                              <p className="text-xs text-muted-foreground mb-3">
                                Comprehensive financial metrics, cash flow, and accounting practices
                              </p>
                              <Button size="sm" variant="outline" className="w-full">
                                <Send className="h-3 w-3 mr-1" />
                                Send to CFO
                              </Button>
                            </div>
                            
                            <div className="p-4 border rounded-lg">
                              <div className="flex items-center space-x-2 mb-2">
                                <FileCheck className="h-4 w-4 text-green-500" />
                                <span className="font-medium text-sm">Operational DDQ</span>
                                <Badge variant="outline" className="text-xs">18 questions</Badge>
                              </div>
                              <p className="text-xs text-muted-foreground mb-3">
                                Business operations, processes, and operational metrics
                              </p>
                              <Button size="sm" variant="outline" className="w-full">
                                <Send className="h-3 w-3 mr-1" />
                                Send to COO
                              </Button>
                            </div>

                            <div className="p-4 border rounded-lg">
                              <div className="flex items-center space-x-2 mb-2">
                                <FileCheck className="h-4 w-4 text-purple-500" />
                                <span className="font-medium text-sm">Legal DDQ</span>
                                <Badge variant="outline" className="text-xs">12 questions</Badge>
                              </div>
                              <p className="text-xs text-muted-foreground mb-3">
                                Legal structure, compliance, and regulatory matters
                              </p>
                              <Button size="sm" variant="outline" className="w-full">
                                <Send className="h-3 w-3 mr-1" />
                                Send to Legal
                              </Button>
                            </div>

                            <div className="p-4 border rounded-lg">
                              <div className="flex items-center space-x-2 mb-2">
                                <FileCheck className="h-4 w-4 text-orange-500" />
                                <span className="font-medium text-sm">Technical DDQ</span>
                                <Badge variant="outline" className="text-xs">15 questions</Badge>
                              </div>
                              <p className="text-xs text-muted-foreground mb-3">
                                Technology stack, security, and technical capabilities
                              </p>
                              <Button size="sm" variant="outline" className="w-full">
                                <Send className="h-3 w-3 mr-1" />
                                Send to CTO
                              </Button>
                            </div>
                          </div>

                          <Separator />

                          <div className="flex justify-center">
                            <Button className="bg-green-600 hover:bg-green-700">
                              <Send className="h-4 w-4 mr-2" />
                              Send Complete DDQ Package
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    </TabsContent>

                    <TabsContent value="sources" className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {Object.entries(memoData.sources).map(([field, sources]) => (
                          <Card key={field} className="p-4">
                            <div className="flex items-center justify-between mb-2">
                              <h4 className="font-medium text-sm capitalize">
                                {field.replace(/([A-Z])/g, ' $1').toLowerCase()}
                              </h4>
                              <Badge variant="secondary" className="text-xs">
                                {sources.split(',').length} sources
                              </Badge>
                            </div>
                            <p className="text-xs text-muted-foreground mb-3">{sources}</p>
                            <Button
                              variant="outline"
                              size="sm"
                              className="w-full text-blue-600 border-blue-200 hover:bg-blue-50"
                            >
                              <Bot className="h-3 w-3 mr-1" />
                              Refresh
                            </Button>
                          </Card>
                        ))}
                      </div>
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>
            </div>
          )}


          {currentStep === 3 && (
            <div className="p-6">
              <MemoPreview memoData={memoData} />
            </div>
          )}

          {currentStep === 4 && (
            <div className="p-6 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Send className="h-5 w-5 mr-2" />
                    Submit for Investment Committee Review
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Final review and submission to the investment committee for approval
                  </p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="reviewers">Select IC Members</Label>
                    <Select value={selectedReviewers[0] || ''} onValueChange={(value) => setSelectedReviewers(value ? [value] : [])}>
                      <SelectTrigger>
                        <SelectValue placeholder="Choose investment committee members..." />
                      </SelectTrigger>
                      <SelectContent>
                        {mockReviewers.map((reviewer) => (
                          <SelectItem key={reviewer} value={reviewer}>
                            {reviewer}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="comments">Submission Notes (Optional)</Label>
                    <Textarea
                      id="comments"
                      value={reviewComments}
                      onChange={(e) => setReviewComments(e.target.value)}
                      placeholder="Add any specific notes for the investment committee..."
                      className="min-h-[100px]"
                    />
                  </div>

                  <Separator />

                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="font-medium text-sm mb-2">Submission Checklist</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center">
                        <CheckCircle2 className="h-4 w-4 text-green-600 mr-2" />
                        All sections completed and reviewed
                      </div>
                      <div className="flex items-center">
                        <CheckCircle2 className="h-4 w-4 text-green-600 mr-2" />
                        Visual elements created and attached
                      </div>
                      <div className="flex items-center">
                        <CheckCircle2 className="h-4 w-4 text-green-600 mr-2" />
                        Data sources validated and refreshed
                      </div>
                      <div className="flex items-center">
                        <CheckCircle2 className="h-4 w-4 text-green-600 mr-2" />
                        Investment committee members selected
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end space-x-3">
                    <Button variant="outline" onClick={onClose}>
                      <Save className="h-4 w-4 mr-2" />
                      Save Draft
                    </Button>
                    <Button onClick={handleSubmitForReview}>
                      <Send className="h-4 w-4 mr-2" />
                      Submit to IC
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}