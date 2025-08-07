import React, { useState, useEffect, useRef } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { X, FileText, Edit, Users, Send, Save, Target, TrendingUp, DollarSign, Shield, Briefcase, BarChart3, AlertTriangle, CheckCircle2, Bot, Wand2, Building2, Lightbulb, Award, PieChart, LineChart, Eye, Database, ChevronLeft, ChevronRight, Plus, Table, BarChart, Zap, FileCheck, Clock, HelpCircle, Calendar, Download } from 'lucide-react';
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
  investmentOverview: string;
  keyInvestmentTerms: string;
  assetManager: string;
  marketCompetition: string;
  uspDifferentiator: string;
  productMarketFit: string;
  metrics: string;
  financials: string;
  valuation: string;
  businessPlan: string;
  swotAnalysis: string;
  keyMerits: string;
  keyRisks: string;
  investmentDecision: string;
  foundersManagement: string;
  sources: Record<string, string>;
  missingData?: string[];
}
export function InvestmentMemoWizard({
  isOpen,
  onClose,
  opportunityId,
  opportunityName
}: InvestmentMemoWizardProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedReviewers, setSelectedReviewers] = useState<string[]>([]);
  const [selectedICMembers, setSelectedICMembers] = useState<string[]>([]);
  const [reviewComments, setReviewComments] = useState('');
  const [icComments, setICComments] = useState('');
  const [isCollecting, setIsCollecting] = useState(false);
  const [createdVisuals, setCreatedVisuals] = useState<any[]>([]);
  const [newMissingData, setNewMissingData] = useState('');
  
  // Calendar scheduling state
  const [meetingDate, setMeetingDate] = useState('');
  const [meetingTime, setMeetingTime] = useState('');
  const [meetingDuration, setMeetingDuration] = useState('60');
  const [meetingLocation, setMeetingLocation] = useState('');
  const [meetingAgenda, setMeetingAgenda] = useState('Investment Committee Review - Nordic Digital Health Solutions');
  const [selectedAttendees, setSelectedAttendees] = useState<string[]>([]);
  
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [fabricCanvas, setFabricCanvas] = useState<FabricCanvas | null>(null);
  const steps = [{
    id: 'content',
    title: 'Review & Edit',
    icon: <Edit className="h-4 w-4" />
  }, {
    id: 'visual',
    title: 'Visual Creation',
    icon: <Eye className="h-4 w-4" />
  }, {
    id: 'data',
    title: 'Data Collection',
    icon: <Database className="h-4 w-4" />
  }, {
    id: 'view',
    title: 'View & Final Edits',
    icon: <FileText className="h-4 w-4" />
  }, {
    id: 'approval',
    title: 'Submit for Approval',
    icon: <Send className="h-4 w-4" />
  }, {
    id: 'ic',
    title: 'Submit to IC',
    icon: <Users className="h-4 w-4" />
  }, {
    id: 'schedule',
    title: 'Schedule IC',
    icon: <Calendar className="h-4 w-4" />
  }];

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

  // Canvas initialization is now handled by VisualCreator component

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
      toast.error('Please select at least one deal team member');
      return;
    }
    toast.success(`Investment memo submitted for deal team review to ${selectedReviewers.join(', ')}`);
    console.log('Submitted for review:', {
      memo: memoData,
      reviewers: selectedReviewers,
      comments: reviewComments
    });
    // Move to next step instead of closing
    setCurrentStep(5); // Move to IC step
  };
  const handleSubmitToIC = () => {
    if (selectedICMembers.length === 0) {
      toast.error('Please select at least one IC member');
      return;
    }
    
    // Add sample IC submission note if none provided
    const finalICComments = icComments || 'Investment memo approved by deal team. Ready for Investment Committee review and decision. Management team available for Q&A session if needed.';
    
    toast.success(`Investment memo submitted to IC members: ${selectedICMembers.join(', ')}`);
    console.log('Submitted to IC:', {
      memo: memoData,
      icMembers: selectedICMembers,
      comments: finalICComments,
      submissionTime: new Date().toISOString(),
      dealTeamApproval: mockReviewNotes.dealTeam
    });
    // Move to next step instead of closing
    setCurrentStep(6); // Move to Schedule IC step
  };

  const generateCalendarInvite = () => {
    if (!meetingDate || !meetingTime || selectedAttendees.length === 0) {
      toast.error('Please fill in meeting date, time, and select attendees');
      return;
    }

    // Create ICS calendar content
    const startDateTime = new Date(`${meetingDate}T${meetingTime}`);
    const endDateTime = new Date(startDateTime.getTime() + parseInt(meetingDuration) * 60000);
    
    const formatDateForICS = (date: Date) => {
      return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    };

    const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Investment Management//IC Meeting//EN
BEGIN:VEVENT
UID:${Date.now()}@investmentmemo.com
DTSTAMP:${formatDateForICS(new Date())}
DTSTART:${formatDateForICS(startDateTime)}
DTEND:${formatDateForICS(endDateTime)}
SUMMARY:${meetingAgenda}
DESCRIPTION:Investment Committee Meeting for ${opportunityName}\\n\\nAttendees: ${selectedAttendees.join(', ')}\\n\\nDocuments attached:\\n- Investment Memo\\n- Financial Model\\n- Due Diligence Report\\n\\nLocation: ${meetingLocation || 'TBD'}
LOCATION:${meetingLocation || ''}
STATUS:CONFIRMED
SEQUENCE:0
BEGIN:VALARM
TRIGGER:-PT15M
DESCRIPTION:Reminder
ACTION:DISPLAY
END:VALARM
END:VEVENT
END:VCALENDAR`;

    // Create and download ICS file
    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `IC-Meeting-${opportunityName.replace(/\s+/g, '-')}.ics`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    toast.success('Calendar invite generated and downloaded! Import to your calendar application.');
  };

  // Initialize attendees with selected IC members
  useEffect(() => {
    if (selectedICMembers.length > 0 && selectedAttendees.length === 0) {
      setSelectedAttendees([...selectedICMembers]);
    }
  }, [selectedICMembers, selectedAttendees.length]);
  
  // Enhanced mock team data with roles and expertise
  const mockDealTeam = [
    'Sarah Johnson - Deal Team Lead (Healthcare)',
    'Michael Chen - Senior Associate (Technology)',
    'Emma Wilson - Principal (Growth Equity)', 
    'James Rodriguez - Analyst (Financial Modeling)',
    'Lisa Chang - Associate (Due Diligence)',
    'David Kim - VP (Sector Specialist)'
  ];
  
  const mockICMembers = [
    'Robert Anderson - Managing Partner',
    'Jennifer Liu - Investment Committee Chair',
    'Thomas Mueller - Senior Partner (Healthcare)',
    'Maria Gonzalez - Partner (Technology)',
    'Alexander Petrov - Partner (Growth)',
    'Catherine Wright - External Advisor (Former CEO)'
  ];

  // Mock review notes and feedback
  const mockReviewNotes = {
    dealTeam: [
      {
        reviewer: 'Sarah Johnson - Deal Team Lead',
        timestamp: '2024-01-15 14:30',
        notes: 'Strong investment thesis. Market analysis is comprehensive. Recommend strengthening the competitive landscape section with more detail on emerging competitors.',
        approval: 'approved'
      },
      {
        reviewer: 'Michael Chen - Senior Associate', 
        timestamp: '2024-01-15 16:45',
        notes: 'Technology due diligence complete. Platform architecture is robust. Minor concern about scalability for European expansion - suggest follow-up with CTO.',
        approval: 'approved_with_conditions'
      },
      {
        reviewer: 'Emma Wilson - Principal',
        timestamp: '2024-01-16 09:15', 
        notes: 'Financial projections appear conservative and achievable. Customer concentration risk well documented. Support proceeding to IC with current terms.',
        approval: 'approved'
      }
    ],
    ic: [
      {
        member: 'Robert Anderson - Managing Partner',
        preliminaryNotes: 'Healthcare sector expertise strong. Nordic market knowledge valuable for portfolio. Request detailed competitive analysis before final decision.',
        concerns: ['Market size limitations', 'Currency exposure']
      },
      {
        member: 'Jennifer Liu - Investment Committee Chair',
        preliminaryNotes: 'Management team impressive. Business model proven. ESG considerations well addressed in memo.',
        concerns: ['Regulatory compliance costs', 'Exit strategy timeline']
      }
    ]
  };

  const renderField = (title: string, field: keyof Omit<MemoData, 'sources' | 'missingData'>, icon: React.ReactNode, placeholder: string) => (
    <Card className="mb-6">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center text-lg">
          {icon}
          <span className="ml-2">{title}</span>
          <Badge variant="secondary" className="ml-auto text-xs">
            Auto-generated
          </Badge>
        </CardTitle>
        {memoData.sources[field] && <p className="text-sm text-muted-foreground">
            <strong>Sources:</strong> {memoData.sources[field]}
          </p>}
      </CardHeader>
      <CardContent>
        <MemoSectionRefiner content={memoData[field]} onContentChange={newContent => handleFieldChange(field, newContent)} sectionName={title} />
      </CardContent>
    </Card>
  );
  const handleDataCollection = async () => {
    setIsCollecting(true);
    toast.success('Starting AI-powered data collection...');

    // Simulate AI data collection process similar to MemoWizard
    setTimeout(() => {
      const missingDataItems = ['Updated customer retention metrics for Q4 2024', 'Detailed competitive pricing analysis', 'Management team background verification', 'Latest regulatory compliance status', 'Partnership agreement details with Telenor Health'];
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
    const newMissingData = ['Customer acquisition cost breakdown by channel', 'Team equity distribution details', 'Intellectual property portfolio status', 'Key customer contract terms and renewal dates'];
    setMemoData(prev => ({
      ...prev,
      missingData: [...(prev.missingData || []), ...newMissingData]
    }));
  };
  const addMissingDataManually = () => {
    if (!newMissingData.trim()) return;
    setMemoData(prev => ({
      ...prev,
      missingData: [...(prev.missingData || []), newMissingData.trim()]
    }));
    setNewMissingData('');
    toast.success('Missing data item added');
  };
  const onVisualCreated = (visual: any) => {
    setCreatedVisuals(prev => [...prev, visual]);
  };

  // Visual creation is now handled by VisualCreator component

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
  const progressPercentage = (currentStep + 1) / steps.length * 100;
  return <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[95vh] flex flex-col">
        <DialogHeader className="flex-shrink-0">
          <div className="flex items-center justify-between">
            <DialogTitle className="text-xl flex items-center">
              <FileText className="h-6 w-6 mr-2 text-blue-600" />
              IC Investment Memo - {opportunityName}
            </DialogTitle>
            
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
                {steps.map((step, index) => <div key={step.id} className={`flex items-center space-x-2 px-3 py-1 rounded-full text-xs ${index === currentStep ? 'bg-blue-100 text-blue-700' : index < currentStep ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                    {step.icon}
                    <span>{step.title}</span>
                  </div>)}
              </div>
              
              <div className="flex space-x-2">
                <Button variant="outline" size="sm" onClick={prevStep} disabled={currentStep === 0}>
                  <ChevronLeft className="h-4 w-4 mr-1" />
                  Previous
                </Button>
                <Button size="sm" onClick={nextStep} disabled={currentStep === steps.length - 1}>
                  Next
                  <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              </div>
            </div>
          </div>
        </DialogHeader>

        <div className="flex-1 min-h-0">
          {currentStep === 0 && <ScrollArea className="h-full w-full [&>[data-radix-scroll-area-viewport]]:max-h-[60vh]">
              <div className="p-6 space-y-6">
                 {renderField('Investment Overview', 'investmentOverview', <Target className="h-5 w-5 text-purple-600" />, 'Provide overview of the investment opportunity...')}

                 {renderField('Key Investment Terms', 'keyInvestmentTerms', <Briefcase className="h-5 w-5 text-blue-600" />, 'Define investment amount, structure, and key terms...')}

                  {renderField('Asset Manager', 'assetManager', <Building2 className="h-5 w-5 text-green-600" />, 'Describe the asset manager and investment team...')}

                  {renderField('Founder & Team', 'foundersManagement', <Users className="h-5 w-5 text-indigo-600" />, 'Assess leadership team and governance structure...')}

                  {renderField('Market & Competition', 'marketCompetition', <BarChart3 className="h-5 w-5 text-orange-600" />, 'Analyze market dynamics and competitive landscape...')}

                  {renderField('USP/Differentiator', 'uspDifferentiator', <Lightbulb className="h-5 w-5 text-yellow-600" />, 'Identify unique value proposition and competitive advantages...')}

                  {renderField('Product Market Fit', 'productMarketFit', <Award className="h-5 w-5 text-pink-600" />, 'Evaluate product-market fit and customer validation...')}

                  {renderField('Metrics', 'metrics', <LineChart className="h-5 w-5 text-teal-600" />, 'Present key performance indicators and metrics...')}

                  {renderField('Financials', 'financials', <DollarSign className="h-5 w-5 text-emerald-600" />, 'Review financial performance and projections...')}

                  {renderField('Valuation', 'valuation', <PieChart className="h-5 w-5 text-red-600" />, 'Provide valuation analysis and benchmarking...')}

                  {renderField('Business Plan & Use of Proceeds', 'businessPlan', <TrendingUp className="h-5 w-5 text-blue-500" />, 'Outline business strategy and capital allocation...')}

                  {renderField('SWOT Analysis', 'swotAnalysis', <Zap className="h-5 w-5 text-blue-600" />, 'Analyze strengths, weaknesses, opportunities, and threats...')}

                  {renderField('Key Merits', 'keyMerits', <CheckCircle2 className="h-5 w-5 text-green-600" />, 'Highlight key investment merits and competitive advantages...')}

                  {renderField('Key Risks', 'keyRisks', <AlertTriangle className="h-5 w-5 text-red-600" />, 'Identify and assess key investment risks...')}

                  {renderField('Investment Decision', 'investmentDecision', <CheckCircle2 className="h-5 w-5 text-green-600" />, 'Provide final investment recommendation...')}
              </div>
            </ScrollArea>}

          {currentStep === 1 && <ScrollArea className="h-full w-full [&>[data-radix-scroll-area-viewport]]:max-h-[60vh]">
              <div className="p-6">
                <VisualCreator canvasRef={canvasRef} fabricCanvas={fabricCanvas} setFabricCanvas={setFabricCanvas} onVisualCreated={onVisualCreated} />
              </div>
            </ScrollArea>}

          {currentStep === 2 && <ScrollArea className="h-full w-full [&>[data-radix-scroll-area-viewport]]:max-h-[60vh]">
              <div className="p-6 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Database className="h-5 w-5 mr-2" />
                    Data Collection & DDQ Generation
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Identify missing information and generate DDQ for management team
                  </p>
                </CardHeader>
                <CardContent>
                  <Tabs defaultValue="missing-data" className="w-full">
                    <TabsList className="grid w-full grid-cols-2">
                      <TabsTrigger value="missing-data">Missing Data Analysis</TabsTrigger>
                      <TabsTrigger value="ddq">DDQ Generation</TabsTrigger>
                    </TabsList>
                    
                    <TabsContent value="missing-data" className="space-y-6">
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <Card>
                          <CardHeader>
                            <CardTitle className="flex items-center text-base">
                              <Bot className="h-5 w-5 mr-2 text-blue-500" />
                              AI Identified Missing Information
                            </CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-3">
                              {!memoData.missingData || memoData.missingData.length === 0 ? <div className="text-center py-8">
                                  <CheckCircle2 className="h-12 w-12 mx-auto mb-4 text-green-500" />
                                  <p className="text-muted-foreground">No missing data identified</p>
                                  <Button onClick={identifyMissingData} variant="outline" className="mt-4">
                                    <Bot className="h-4 w-4 mr-2" />
                                    AI Analyze Missing Data
                                  </Button>
                                </div> : <>
                                  {memoData.missingData.map((item, index) => <Card key={index} className="p-3 bg-amber-50 border-amber-200">
                                      <div className="flex items-start justify-between">
                                        <div className="flex items-center space-x-2">
                                          <AlertTriangle className="h-4 w-4 text-amber-500 mt-1" />
                                          <span className="text-sm font-medium">{item}</span>
                                        </div>
                                        <Button size="sm" variant="ghost" onClick={() => setMemoData(prev => ({
                                    ...prev,
                                    missingData: prev.missingData?.filter(data => data !== item) || []
                                  }))} className="text-green-600 hover:bg-green-50">
                                          <CheckCircle2 className="h-3 w-3" />
                                        </Button>
                                      </div>
                                    </Card>)}
                                  <Button onClick={identifyMissingData} variant="outline" className="w-full mt-4">
                                    <Bot className="h-4 w-4 mr-2" />
                                    Re-analyze with AI
                                  </Button>
                                </>}
                            </div>
                          </CardContent>
                        </Card>

                        <Card>
                          <CardHeader>
                            <CardTitle className="flex items-center text-base">
                              <Plus className="h-5 w-5 mr-2 text-blue-500" />
                              Analyst Input
                            </CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-4">
                              <div>
                                <Label>Add Missing Information</Label>
                                <div className="flex space-x-2">
                                  <Input value={newMissingData} onChange={e => setNewMissingData(e.target.value)} placeholder="Enter missing data requirement..." onKeyPress={e => {
                                  if (e.key === 'Enter') {
                                    addMissingDataManually();
                                  }
                                }} />
                                  <Button onClick={addMissingDataManually} disabled={!newMissingData.trim()}>
                                    <Plus className="h-4 w-4" />
                                  </Button>
                                </div>
                              </div>
                              
                              <div className="p-4 bg-blue-50 rounded-lg">
                                <h4 className="font-medium text-sm mb-2">Collection Progress</h4>
                                <div className="space-y-2 text-sm">
                                  <div className="flex justify-between">
                                    <span>Total Items Identified</span>
                                    <span className="font-medium">{memoData.missingData?.length || 0}</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span>Ready for DDQ</span>
                                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                                  </div>
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    </TabsContent>

                    <TabsContent value="ddq" className="space-y-6">
                      <Card>
                        <CardHeader>
                          <CardTitle className="flex items-center">
                            <FileCheck className="h-5 w-5 mr-2" />
                            Generate Due Diligence Questionnaire
                          </CardTitle>
                          <p className="text-sm text-muted-foreground">
                            Create comprehensive DDQ based on identified missing information
                          </p>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="p-4 bg-gray-50 rounded-lg">
                            <h4 className="font-medium mb-2">DDQ Will Include:</h4>
                            <ul className="space-y-1 text-sm">
                              <li>• Financial metrics and projections</li>
                              <li>• Customer concentration and retention data</li>
                              <li>• Management team backgrounds</li>
                              <li>• Competitive positioning details</li>
                              <li>• Technology and IP portfolio</li>
                              <li>• Regulatory compliance status</li>
                            </ul>
                          </div>

                          <Separator />

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Button className="bg-blue-600 hover:bg-blue-700">
                              <FileCheck className="h-4 w-4 mr-2" />
                              Generate Complete DDQ
                            </Button>
                            <Button variant="outline">
                              <Send className="h-4 w-4 mr-2" />
                              Send to Management
                            </Button>
                          </div>

                          <div className="mt-4 p-4 border rounded-lg">
                            <div className="flex items-center justify-between mb-2">
                              <span className="font-medium text-sm">Generated DDQ Package</span>
                              <Badge variant="outline" className="text-xs">Ready</Badge>
                            </div>
                            <p className="text-xs text-muted-foreground mb-3">
                              Comprehensive questionnaire with 45 questions covering financial, operational, and strategic areas
                            </p>
                            <Button size="sm" variant="outline" className="w-full">
                              <Plus className="h-3 w-3 mr-1" />
                              Add to Supporting Documents
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>
              </div>
            </ScrollArea>}


          {currentStep === 3 && <ScrollArea className="h-full w-full [&>[data-radix-scroll-area-viewport]]:max-h-[70vh]">
              <div className="p-6">
                <MemoPreview memoData={memoData} />
              </div>
            </ScrollArea>}

          {currentStep === 4 && <ScrollArea className="h-full w-full [&>[data-radix-scroll-area-viewport]]:max-h-[60vh]">
              <div className="p-6 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Send className="h-5 w-5 mr-2" />
                    Submit for Deal Team Review
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Submit the investment memo to deal team members for review and feedback
                  </p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label>Select Deal Team Members</Label>
                    <div className="space-y-2 mt-2">
                      {mockDealTeam.map((reviewer, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <Checkbox
                            id={`reviewer-${index}`}
                            checked={selectedReviewers.includes(reviewer)}
                            onCheckedChange={(checked) => {
                              if (checked) {
                                setSelectedReviewers(prev => [...prev, reviewer]);
                              } else {
                                setSelectedReviewers(prev => prev.filter(r => r !== reviewer));
                              }
                            }}
                          />
                          <Label htmlFor={`reviewer-${index}`} className="text-sm cursor-pointer">
                            {reviewer}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="comments">Review Notes (Optional)</Label>
                    <Textarea id="comments" value={reviewComments} onChange={e => setReviewComments(e.target.value)} placeholder="Add any specific notes for the deal team..." className="min-h-[100px]" />
                  </div>

                  <Separator />

                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="font-medium text-sm mb-2">Deal Team Review Checklist</h4>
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
                        Deal team members selected for review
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
                      Submit for Review
                    </Button>
                  </div>
                </CardContent>
              </Card>
              </div>
            </ScrollArea>}

          {currentStep === 5 && <ScrollArea className="h-full w-full [&>[data-radix-scroll-area-viewport]]:max-h-[60vh]">
              <div className="p-6 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Users className="h-5 w-5 mr-2" />
                    Submit to Investment Committee
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Final submission to the investment committee for investment decision
                  </p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label>Select IC Members</Label>
                    <div className="space-y-2 mt-2">
                      {mockICMembers.map((member, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <Checkbox
                            id={`ic-member-${index}`}
                            checked={selectedICMembers.includes(member)}
                            onCheckedChange={(checked) => {
                              if (checked) {
                                setSelectedICMembers(prev => [...prev, member]);
                              } else {
                                setSelectedICMembers(prev => prev.filter(m => m !== member));
                              }
                            }}
                          />
                          <Label htmlFor={`ic-member-${index}`} className="text-sm cursor-pointer">
                            {member}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="ic-comments">IC Submission Notes (Optional)</Label>
                    <Textarea id="ic-comments" value={icComments} onChange={e => setICComments(e.target.value)} placeholder="Add any specific notes for the investment committee..." className="min-h-[100px]" />
                  </div>

                  <Separator />

                  <div className="bg-green-50 p-4 rounded-lg">
                    <h4 className="font-medium text-sm mb-2">IC Submission Checklist</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center">
                        <CheckCircle2 className="h-4 w-4 text-green-600 mr-2" />
                        Deal team review completed
                      </div>
                      <div className="flex items-center">
                        <CheckCircle2 className="h-4 w-4 text-green-600 mr-2" />
                        All feedback incorporated
                      </div>
                      <div className="flex items-center">
                        <CheckCircle2 className="h-4 w-4 text-green-600 mr-2" />
                        Financial model updated
                      </div>
                      <div className="flex items-center">
                        <CheckCircle2 className="h-4 w-4 text-green-600 mr-2" />
                        IC presentation prepared
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end space-x-3">
                    <Button variant="outline" onClick={() => setCurrentStep(4)}>
                      <ChevronLeft className="h-4 w-4 mr-2" />
                      Back to Review
                    </Button>
                    <Button onClick={handleSubmitToIC}>
                      <Users className="h-4 w-4 mr-2" />
                      Submit to IC
                    </Button>
                  </div>
                </CardContent>
              </Card>
              </div>
            </ScrollArea>}

          {currentStep === 6 && <ScrollArea className="h-full w-full [&>[data-radix-scroll-area-viewport]]:max-h-[60vh]">
              <div className="p-6 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Calendar className="h-5 w-5 mr-2" />
                    Schedule Investment Committee Meeting
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Schedule the IC meeting and generate calendar invites with all supporting documents
                  </p>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="meeting-date">Meeting Date</Label>
                      <Input
                        id="meeting-date"
                        type="date"
                        value={meetingDate}
                        onChange={(e) => setMeetingDate(e.target.value)}
                        min={new Date().toISOString().split('T')[0]}
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="meeting-time">Meeting Time</Label>
                      <Input
                        id="meeting-time"
                        type="time"
                        value={meetingTime}
                        onChange={(e) => setMeetingTime(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="duration">Duration (minutes)</Label>
                      <Select value={meetingDuration} onValueChange={setMeetingDuration}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select duration..." />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="30">30 minutes</SelectItem>
                          <SelectItem value="60">1 hour</SelectItem>
                          <SelectItem value="90">1.5 hours</SelectItem>
                          <SelectItem value="120">2 hours</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="location">Location (Optional)</Label>
                      <Input
                        id="location"
                        value={meetingLocation}
                        onChange={(e) => setMeetingLocation(e.target.value)}
                        placeholder="Conference room, Zoom link, etc."
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="agenda">Meeting Agenda</Label>
                    <Textarea
                      id="agenda"
                      value={meetingAgenda}
                      onChange={(e) => setMeetingAgenda(e.target.value)}
                      placeholder="Describe the meeting agenda..."
                      className="min-h-[80px]"
                    />
                  </div>

                  <Separator />

                  <div>
                    <Label>Select Meeting Attendees</Label>
                    <div className="space-y-2 mt-2">
                      {[...mockICMembers, ...mockDealTeam].map((person, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <Checkbox
                            id={`attendee-${index}`}
                            checked={selectedAttendees.includes(person)}
                            onCheckedChange={(checked) => {
                              if (checked) {
                                setSelectedAttendees(prev => [...prev, person]);
                              } else {
                                setSelectedAttendees(prev => prev.filter(a => a !== person));
                              }
                            }}
                          />
                          <Label htmlFor={`attendee-${index}`} className="text-sm cursor-pointer">
                            {person}
                            {mockICMembers.includes(person) && (
                              <Badge variant="secondary" className="ml-2 text-xs">IC Member</Badge>
                            )}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Separator />

                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="font-medium text-sm mb-2">Documents to be Attached</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                      <div className="flex items-center">
                        <CheckCircle2 className="h-4 w-4 text-green-600 mr-2" />
                        Investment Memo (PDF)
                      </div>
                      <div className="flex items-center">
                        <CheckCircle2 className="h-4 w-4 text-green-600 mr-2" />
                        Financial Model (Excel)
                      </div>
                      <div className="flex items-center">
                        <CheckCircle2 className="h-4 w-4 text-green-600 mr-2" />
                        Due Diligence Report
                      </div>
                      <div className="flex items-center">
                        <CheckCircle2 className="h-4 w-4 text-green-600 mr-2" />
                        Term Sheet
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end space-x-3">
                    <Button variant="outline" onClick={() => setCurrentStep(5)}>
                      <ChevronLeft className="h-4 w-4 mr-2" />
                      Back to IC Submission
                    </Button>
                    <Button onClick={generateCalendarInvite}>
                      <Download className="h-4 w-4 mr-2" />
                      Generate Calendar Invite
                    </Button>
                    <Button onClick={onClose} className="bg-green-600 hover:bg-green-700">
                      <CheckCircle2 className="h-4 w-4 mr-2" />
                      Complete Process
                    </Button>
                  </div>
                </CardContent>
              </Card>
              </div>
            </ScrollArea>}
        </div>
      </DialogContent>
    </Dialog>;
}